import React, { useState } from "react";
import { Download, ChartNoAxesCombined } from "lucide-react";
import { ms, num, saveCSV } from "./data";
import { scenarios } from "./sort";

export default function Bench({ rows, stat, desc }) {
  const [mode, setMode] = useState("Acak");
  const [log, setLog] = useState(false);
  const points = rows.filter((r) => r.mode === mode);
  const methods = ["rekursif", "iteratif"];
  const max = Math.max(
    0.01,
    ...points.flatMap((r) => methods.map((m) => r[m].time)),
  );
  const transform = (x) => (log ? Math.log10(1 + x) : x);
  const y = (t) => 219 - (190 * transform(t)) / transform(max);
  const x = (i) => 70 + (i * 536) / Math.max(1, points.length - 1);
  const colors = ["#007953", "#7656d6"];
  function download() {
    saveCSV(
      "benchmark-kicksort",
      rows.map((r) => ({
        statistik: stat,
        arah: desc ? "turun" : "naik",
        n: r.size,
        skenario: r.mode,
        rekursif_ms: r.rekursif.time,
        iteratif_ms: r.iteratif.time,
        perbandingan_per_metode: r.rekursif.comparisons,
        swap_per_metode: r.rekursif.swaps,
      })),
    );
  }
  return (
    <section className="card bench">
      <div className="heading">
        <ChartNoAxesCombined />
        Analisis efisiensi
        {rows.length > 0 && (
          <button
            className="icon"
            title="Unduh semua hasil CSV"
            onClick={download}
          >
            <Download size={18} />
            CSV
          </button>
        )}
      </div>
      {!rows.length ? (
        <div className="empty">
          <ChartNoAxesCombined size={42} />
          <h3>Bandingkan dua metode</h3>
          <p>
            Pilih ukuran maksimum, lalu jalankan benchmark. Grafik dan tabel
            akan membandingkan waktu pada data acak, hampir terurut, dan
            terurut.
          </p>
        </div>
      ) : (
        <>
          <div className="pad">
            <div className="segments">
              {scenarios.map((m) => (
                <button
                  key={m}
                  aria-pressed={mode === m}
                  onClick={() => setMode(m)}
                >
                  {m}
                </button>
              ))}
            </div>
            <div className="legend">
              <span>● Rekursif</span>
              <span>● Iteratif</span>
              <label>
                <input
                  type="checkbox"
                  checked={log}
                  onChange={(e) => setLog(e.target.checked)}
                />{" "}
                Skala log (1 + ms)
              </label>
            </div>
            <div className="scroll">
              <svg
                viewBox="0 0 640 258"
                role="img"
                aria-label="Median waktu per jumlah pemain"
                style={{ minWidth: 460, width: "100%" }}
              >
                {[0, 1, 2, 3, 4].map((i) => (
                  <g key={i}>
                    <path
                      d={"M70 " + (219 - 47.5 * i) + "H610"}
                      stroke="#dde7e1"
                    />
                    <text x="61" y={223 - 47.5 * i} textAnchor="end">
                      {i
                        ? ms(
                            log
                              ? 10 ** ((transform(max) * i) / 4) - 1
                              : (max * i) / 4,
                          )
                        : 0}
                    </text>
                  </g>
                ))}
                {points.map((r, i) => (
                  <text key={i} x={x(i)} y="244" textAnchor="middle">
                    {num(r.size)}
                  </text>
                ))}
                {methods.map((m, k) => (
                  <g key={m}>
                    <polyline
                      fill="none"
                      stroke={colors[k]}
                      strokeWidth="2.5"
                      strokeDasharray={k ? "6 4" : undefined}
                      points={points
                        .map((r, i) => x(i) + "," + y(r[m].time))
                        .join(" ")}
                    />
                    {points.map((r, i) => (
                      <circle
                        key={i}
                        cx={x(i)}
                        cy={y(r[m].time)}
                        r={k ? 3 : 5}
                        fill={colors[k]}
                      >
                        <title>
                          {m} · {num(r.size)} pemain · {ms(r[m].time)} ms
                        </title>
                      </circle>
                    ))}
                  </g>
                ))}
              </svg>
            </div>
            <small>
              Sumbu X menunjukkan jumlah pemain. Sumbu Y menunjukkan median
              waktu (ms).
            </small>
          </div>
          <div className="scroll">
            <table>
              <thead>
                <tr>
                  {[
                    "Pemain",
                    "Rekursif (ms)",
                    "Iteratif (ms)",
                    "Perbandingan",
                    "Swap",
                  ].map((t) => (
                    <th key={t}>{t}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {points.map((r) => (
                  <tr key={r.size}>
                    <td>{num(r.size)}</td>
                    <td>{ms(r.rekursif.time)}</td>
                    <td>{ms(r.iteratif.time)}</td>
                    <td>{num(r.rekursif.comparisons)}</td>
                    <td>{num(r.rekursif.swaps)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="pad">
            <b>Ringkasan pada {num(points.at(-1).size)} pemain</b>
            <p>
              {summary(points.at(-1))} Jumlah perbandingan dan swap ditampilkan
              per metode karena keduanya memakai partisi yang sama. Waktu dapat
              berubah saat diuji ulang.
            </p>
          </div>
        </>
      )}
    </section>
  );
}
function summary(r) {
  const a = r.rekursif.time,
    b = r.iteratif.time;
  return a === b
    ? "Waktu kedua metode sama pada resolusi timer ini."
    : (a < b ? "Rekursif" : "Iteratif") +
        " lebih cepat " +
        ms(Math.abs(a - b)) +
        " ms pada pengujian ini.";
}
