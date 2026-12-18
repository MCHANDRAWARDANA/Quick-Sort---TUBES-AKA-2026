import React, { useState, useEffect, useMemo, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDownWideNarrow,
  ChartNoAxesCombined,
  BookOpen,
  CircleHelp,
  Database,
  SlidersHorizontal,
  Upload,
  Play,
  X,
  RotateCcw,
  FileSpreadsheet,
  ArrowDown,
  ArrowUp,
  ChevronDown,
} from "lucide-react";
import "@fontsource-variable/plus-jakarta-sans";
import "./style.css";
import { parseCSV, labels, num } from "./data";
import { prepare, scenarios } from "./sort";
import Pitch from "./Pitch";
import Bench from "./Bench";
import Players from "./Players";
import { Guide, Theory } from "./Info";

const tabs = ["Pengurutan", "Benchmark", "Teori"];
const icons = [ArrowDownWideNarrow, ChartNoAxesCombined, BookOpen];
function Select({ title, value, values, change }) {
  return (
    <label className="field">
      {title}
      <span>
        <select value={value} onChange={(e) => change(e.target.value)}>
          {values.map(([v, t]) => (
            <option key={v} value={v}>
              {t}
            </option>
          ))}
        </select>
        <ChevronDown size={16} />
      </span>
    </label>
  );
}
function App() {
  const [tab, setTab] = useState(0);
  const [data, setData] = useState([]),
    [file, setFile] = useState("");
  const [loading, setLoading] = useState(true),
    [error, setError] = useState("");
  const [stat, setStat] = useState("overall"),
    [desc, setDesc] = useState(true);
  const [n, setN] = useState(1000),
    [mode, setMode] = useState("Acak"),
    [method, setMethod] = useState("keduanya");
  const [results, setResults] = useState([]),
    [rows, setRows] = useState([]);
  const [progress, setProgress] = useState(null);
  const worker = useRef(),
    dialog = useRef(),
    upload = useRef(),
    output = useRef();
  const busy = progress !== null;
  const scores = useMemo(() => data.map((r) => r[stat]), [data, stat]);
  const input = useMemo(
    () => prepare(scores, Math.min(n, data.length), mode, desc),
    [scores, n, mode, desc],
  );
  function clear() {
    setResults([]);
    setRows([]);
    setError("");
  }
  async function load(f) {
    if (busy) return;
    setLoading(true);
    setError("");
    try {
      if (f && (!/\.csv$/i.test(f.name) || f.size > 25 * 1024 * 1024))
        throw Error("Gunakan CSV maksimal 25 MB.");
      const text = f
        ? await f.text()
        : await fetch("/fifa23.csv").then((r) => r.text());
      const players = parseCSV(text);
      clear();
      setStat("overall");
      setData(players);
      setFile(f?.name || "");
      setN(Math.min(1000, players.length));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    load();
    return () => worker.current?.terminate();
  }, []);
  function cancel() {
    worker.current?.terminate();
    setProgress(null);
  }
  function run() {
    setError("");
    if (tab) setRows([]);
    else setResults([]);
    setProgress(0);
    try {
      const w = new Worker(new URL("./worker.js", import.meta.url), {
        type: "module",
      });
      worker.current = w;
      w.onmessage = ({ data: r }) => {
        if (r.progress !== undefined) {
          setProgress(r.progress);
          return;
        }
        cancel();
        if (r.error) setError(r.error);
        else {
          if (r.rows) setRows(r.rows);
          if (r.results) setResults(r.results);
          if (window.innerWidth < 850)
            output.current.scrollIntoView({ behavior: "smooth" });
        }
      };
      w.onerror = () => {
        cancel();
        setError("Pengujian gagal. Coba ukuran lebih kecil.");
      };
      w.postMessage({
        scores,
        n,
        scenario: mode,
        descending: desc,
        method,
        benchmark: tab === 1,
      });
    } catch (e) {
      cancel();
      setError(e.message);
    }
  }
  const sizes = [100, 250, 500, 1000, 2000, 4000, 8000, 10000]
    .filter((v) => v < data.length)
    .concat(data.length);
  const change = (setter) => (v) => {
    clear();
    setter(v);
  };
  return (
    <>
      <header>
        <div className="wrap top">
          <div className="brand">
            <img src="/logo.svg" alt="" />
            Kick<span>Sort</span>
          </div>
          <nav>
            {tabs.map((name, i) => {
              const Icon = icons[i];
              return (
                <button
                  key={name}
                  disabled={busy}
                  aria-current={i === tab ? "page" : undefined}
                  onClick={() => setTab(i)}
                >
                  <Icon size={17} />
                  {name}
                </button>
              );
            })}
          </nav>
          <button className="guide" onClick={() => dialog.current.showModal()}>
            <CircleHelp size={17} />
            Panduan
          </button>
        </div>
      </header>
      <main className="wrap">
        <div className="hero">
          <Pitch />
          <div className="intro">
            <div className="kicker">
              <span /> ANALISIS KOMPLEKSITAS ALGORITMA
            </div>
            <h1>
              {["Quick Sort", "Benchmark", "Teori"][tab]}{" "}
              <em>{["FIFA 23", "Quick Sort", "Quick Sort"][tab]}</em>
            </h1>
            <p>
              {
                [
                  "Urutkan statistik pemain dan bandingkan kinerja dua metode Quick Sort, rekursif dan iteratif.",
                  "Uji kedua metode dengan ukuran dan kondisi data yang berbeda.",
                  "Pelajari partisi, strategi stack, dan kompleksitas waktu.",
                ][tab]
              }
            </p>
          </div>
        </div>
        {tab === 2 ? (
          <Theory />
        ) : (
          <div className="layout">
            <aside>
              <section
                className="card dataset"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  if (!loading && e.dataTransfer.files.length)
                    load(e.dataTransfer.files[0]);
                }}
              >
                <div className="heading">
                  <Database />
                  Dataset
                  {file && (
                    <button
                      className="icon"
                      title="Pulihkan FIFA 23"
                      disabled={busy || loading}
                      onClick={() => load()}
                    >
                      <RotateCcw size={15} />
                      Reset
                    </button>
                  )}
                </div>
                <div className="source">
                  <div className="sheet">
                    <FileSpreadsheet size={21} />
                  </div>
                  <div>
                    <b>{loading ? "Memuat…" : file || "FIFA 23"}</b>
                    <small>{num(data.length)} pemain</small>
                  </div>
                  <i />
                </div>
                <input
                  ref={upload}
                  type="file"
                  hidden
                  accept=".csv"
                  onChange={(e) => {
                    if (e.target.files[0]) load(e.target.files[0]);
                    e.target.value = "";
                  }}
                />
                <button
                  disabled={loading || busy}
                  className="upload"
                  onClick={() => upload.current.click()}
                >
                  <Upload size={16} />
                  Unggah CSV
                </button>
              </section>
              <section className="card config">
                <div className="heading">
                  <SlidersHorizontal />
                  {tab ? "Atur benchmark" : "Atur pengurutan"}
                </div>
                <fieldset disabled={busy || loading || !data.length}>
                  <div className="pair">
                    <Select
                      title="Statistik"
                      value={stat}
                      values={Object.entries(labels).filter(
                        ([k]) => data[0]?.[k] != null,
                      )}
                      change={change(setStat)}
                    />
                    <Select
                      title={tab ? "Maks. pemain" : "Jumlah pemain"}
                      value={n}
                      values={sizes.map((v) => [v, num(v)])}
                      change={(v) => change(setN)(+v)}
                    />
                  </div>
                  <div className="field">
                    Urutan
                    <div className="segments">
                      {["Menurun", "Menaik"].map((v, i) => (
                        <button
                          key={v}
                          aria-pressed={desc === !i}
                          onClick={() => change(setDesc)(!i)}
                        >
                          {i ? <ArrowUp size={15} /> : <ArrowDown size={15} />}
                          {v}
                        </button>
                      ))}
                    </div>
                  </div>
                  {!tab ? (
                    <>
                      <Select
                        title="Kondisi awal"
                        value={mode}
                        values={scenarios.map((v) => [v, v])}
                        change={change(setMode)}
                      />
                      <Select
                        title="Metode"
                        value={method}
                        values={[
                          ["keduanya", "Keduanya"],
                          ["rekursif", "Rekursif"],
                          ["iteratif", "Iteratif"],
                        ]}
                        change={change(setMethod)}
                      />
                    </>
                  ) : (
                    <p>
                      Dua metode · Tiga kondisi · Tiga ulangan per kombinasi.
                      Pengujian ukuran besar bisa memakan waktu.
                    </p>
                  )}
                </fieldset>
                {error && (
                  <p className="error" role="alert">
                    {error}
                  </p>
                )}
                {busy ? (
                  <button className="run" onClick={cancel}>
                    <X size={17} />
                    Batalkan {tab ? progress + "%" : ""}
                  </button>
                ) : (
                  <button
                    className="run"
                    disabled={loading || !data.length}
                    onClick={run}
                  >
                    <Play fill="currentColor" size={15} />
                    Jalankan {tab ? "benchmark" : "Quick Sort"}
                  </button>
                )}
              </section>
            </aside>
            <div ref={output} className="out">
              {tab ? (
                <Bench rows={rows} stat={stat} desc={desc} />
              ) : (
                <Players
                  key={[file, stat, n, desc, mode, method, results.length].join(
                    "-",
                  )}
                  data={data}
                  input={input}
                  results={results}
                  stat={stat}
                />
              )}
            </div>
          </div>
        )}
        <footer>
          KickSort · AKA 72{" "}
          <a href="/fifa23.csv" download>
            Unduh dataset FIFA 23
          </a>
        </footer>
      </main>
      <dialog ref={dialog} aria-label="Panduan">
        <button
          className="close"
          aria-label="Tutup"
          onClick={() => dialog.current.close()}
        >
          <X size={20} />
        </button>
        <Guide />
      </dialog>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
