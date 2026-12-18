import Papa from "papaparse";
export const labels = {
  overall: "Overall",
  potential: "Potential",
  age: "Usia",
};
export const num = (n) => n.toLocaleString("id-ID");
export const ms = (n) =>
  n === 0 ? "< 0,001" : n.toLocaleString("id-ID", { maximumFractionDigits: 3 });
export function parseCSV(text) {
  const { data, errors, meta } = Papa.parse(text, {
    header: true,
    skipEmptyLines: "greedy",
    transformHeader: (s) => s.trim().toLowerCase(),
  });
  if (errors.length)
    throw Error("Format CSV bermasalah. Periksa pemisah dan jumlah kolom.");
  if (!meta.fields.includes("name") || !meta.fields.includes("overall"))
    throw Error("CSV wajib punya kolom Name dan Overall.");
  if (data.length < 2 || data.length > 50000)
    throw Error("Gunakan CSV berisi 2 sampai 50.000 pemain.");
  for (const [i, row] of data.entries()) {
    if (!row.name.trim()) throw Error("Nama kosong pada data ke-" + (i + 1));
    for (const k of Object.keys(labels)) {
      if (!meta.fields.includes(k)) continue;
      if (!/^\d{1,3}$/.test(row[k].trim()) || +row[k] > 100)
        throw Error(
          "Nilai " + labels[k] + " tidak valid pada data ke-" + (i + 1),
        );
      row[k] = +row[k];
    }
  }
  return data;
}
export function saveCSV(name, rows) {
  const url = URL.createObjectURL(
    new Blob(["\uFEFF", Papa.unparse(rows, { escapeFormulae: true })], {
      type: "text/csv;charset=utf-8",
    }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = name + ".csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 3000);
}
