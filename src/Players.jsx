import React, { useState } from "react";
import {
  Users,
  Search,
  Download,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";
import { ms, num, labels, saveCSV } from "./data";
export default function Players({ data, input, results, stat }) {
  const [before, setBefore] = useState(false);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const sorted = results.length > 0 && !before;
  const ids = sorted ? results[0].order : input;
  const matched = ids
    .map((id, i) => ({ ...data[id], rank: i + 1 }))
    .filter((r) => r.name.toLowerCase().includes(query.trim().toLowerCase()));
  const pages = Math.ceil(matched.length / 10);
  const start = page * 10;
  const keys = ["overall", "potential", "age"].filter(
    (k) => data[0]?.[k] != null,
  );
  function download() {
    saveCSV(
      "kicksort-" + stat,
      ids.map((id) => {
        const r = data[id];
        return {
          ID: r.id,
          Name: r.name,
          Club: r.club,
          Nationality: r.nationality,
          Age: r.age,
          Overall: r.overall,
          Potential: r.potential,
        };
      }),
    );
  }
  return (
    <div className="right">
      {results.length > 0 && (
        <div className="metrics">
          {results.map((r) => (
            <div className="card pad" key={r.method}>
              <b className="cap">{r.method}</b>
              <small>
                <CheckCircle2 size={14} /> Terverifikasi
              </small>
              <strong>{ms(r.time)} ms</strong>
              <small>
                {num(r.comparisons)} perbandingan · {num(r.swaps)} swap
              </small>
            </div>
          ))}
        </div>
      )}
      <section className="card players">
        <div className="heading">
          <Users />
          Data pemain <span className="count">{num(ids.length)}</span>
          <button
            className="icon"
            title="Unduh tabel lengkap"
            onClick={download}
            disabled={!data.length}
          >
            <Download size={16} />
            CSV
          </button>
        </div>
        <div className="tools">
          {results.length ? (
            <div className="segments">
              {["Sebelum", "Sesudah"].map((m, i) => (
                <button
                  key={m}
                  aria-pressed={sorted === !!i}
                  onClick={() => {
                    setBefore(!i);
                    setPage(0);
                  }}
                >
                  {m}
                </button>
              ))}
            </div>
          ) : (
            <span className="tag">
              <i />
              Sebelum diurutkan
            </span>
          )}
          <label className="search">
            <Search size={17} />
            <input
              type="search"
              placeholder="Cari pemain..."
              aria-label="Cari pemain"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(0);
              }}
            />
          </label>
        </div>
        <div className="scroll">
          <table>
            <thead>
              <tr>
                <th>No.</th>
                <th>Pemain</th>
                <th>Klub</th>
                {keys.map((k) => (
                  <th key={k} className={k === stat ? "active" : ""}>
                    {labels[k]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {matched.slice(start, start + 10).map((r) => (
                <tr key={r.rank}>
                  <td>{r.rank}</td>
                  <td>
                    <div className="person">
                      <span className={"avatar a" + (r.name.charCodeAt(0) % 5)}>
                        {r.name
                          .trim()
                          .split(/\s+/)
                          .slice(0, 2)
                          .map((s) => s[0])
                          .join("")
                          .toUpperCase()}
                      </span>
                      <div>
                        <b>{r.name}</b>
                        <small>{r.nationality || "—"}</small>
                      </div>
                    </div>
                  </td>
                  <td>{r.club || "—"}</td>
                  {keys.map((k) => (
                    <td key={k}>
                      <span className={stat === k ? "score" : ""}>{r[k]}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!matched.length && (
          <p className="pad">
            {data.length
              ? "Pemain tidak ditemukan dalam sampel ini."
              : "Belum ada data."}
          </p>
        )}
        <div className="pagination">
          <small>
            {matched.length ? start + 1 : 0}–
            {num(Math.min(start + 10, matched.length))} dari{" "}
            {num(matched.length)} pemain
          </small>
          <button
            disabled={!page}
            aria-label="Halaman sebelumnya"
            onClick={() => setPage(page - 1)}
          >
            <ChevronLeft size={16} />
          </button>
          {page + 1} / {pages || 1}
          <button
            disabled={page + 1 >= pages}
            aria-label="Halaman berikutnya"
            onClick={() => setPage(page + 1)}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
}
