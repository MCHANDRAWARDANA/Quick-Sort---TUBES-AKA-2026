import { quickSort, prepare, scenarios } from "./sort.js";

self.onmessage = ({ data }) => {
  try {
    const { scores, n, scenario, descending, method, benchmark } = data;
    const both = ["rekursif", "iteratif"];
    if (!benchmark) {
      const input = prepare(scores, n, scenario, descending);
      const results = (method === "keduanya" ? both : [method]).map((m) =>
        quickSort(input, scores, descending, m),
      );
      self.postMessage({ results });
      return;
    }
    const sizes = [100, 250, 500, 1000, 2000, 4000, 8000]
      .filter((x) => x < n)
      .concat(n);
    const rows = [];
    for (const size of sizes) {
      for (const mode of scenarios) {
        const input = prepare(scores, size, mode, descending);
        const trials = { rekursif: [], iteratif: [] };
        for (let i = 0; i < 3; i++) {
          for (const m of i === 1 ? [...both].reverse() : both) {
            const { time, comparisons, swaps } = quickSort(
              input,
              scores,
              descending,
              m,
            );
            trials[m].push({ time, comparisons, swaps });
          }
        }
        const median = (m) => trials[m].sort((a, b) => a.time - b.time)[1];
        rows.push({
          size,
          mode,
          rekursif: median("rekursif"),
          iteratif: median("iteratif"),
        });
        self.postMessage({
          progress: Math.round((100 * rows.length) / (sizes.length * 3)),
        });
      }
    }
    self.postMessage({ rows });
  } catch (e) {
    self.postMessage({ error: e.message });
  }
};
