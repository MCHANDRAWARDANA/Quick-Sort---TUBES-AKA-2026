import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { quickSort, prepare, scenarios } from "../src/sort.js";
import { parseCSV } from "../src/data.js";
const data = parseCSV(readFileSync("public/fifa23.csv", "utf8"));
test("Dataset FIFA 23 lengkap", () => assert.equal(data.length, 17660));
for (const key of ["overall", "age", "potential"]) {
  for (const mode of scenarios)
    for (const desc of [true, false]) {
      test([key, mode, desc ? "turun" : "naik"].join(" "), () => {
        const scores = data.map((r) => r[key]);
        const input = prepare(scores, 500, mode, desc);
        const copy = input.slice();
        const a = quickSort(input, scores, desc, "rekursif");
        const b = quickSort(input, scores, desc, "iteratif");
        assert.deepEqual(a.order, b.order);
        assert.deepEqual(input, copy);
        assert.equal(a.comparisons, b.comparisons);
        assert.equal(a.swaps, b.swaps);
        if (mode === "Terurut") assert.equal(a.comparisons, (500 * 499) / 2);
        assert.deepEqual(
          a.order.map((i) => scores[i]),
          scores.slice(0, 500).sort((a, b) => (desc ? b - a : a - b)),
        );
      });
    }
}
test("Input kosong, tunggal, duplikat dan terurut besar", () => {
  for (const scores of [
    [],
    [0],
    [2, 2, 1],
    Array(2000).fill(90),
    data.map((r) => r.overall),
  ]) {
    const input = prepare(scores, scores.length, "Terurut", true);
    for (const m of ["rekursif", "iteratif"])
      assert.deepEqual(quickSort(input, scores, true, m).order, input);
  }
});
test("CSV dengan koma di nama dan dua kolom", () =>
  assert.equal(parseCSV('Name,Overall\n"A, B",90\nC,87')[0].name, "A, B"));
test("CSV rusak ditolak", () => {
  for (const s of [
    "Name,Score\nA,90\nB,80",
    "Name,Overall\nA,X\nB,90",
    "Name,Overall\nA,99",
  ])
    assert.throws(() => parseCSV(s));
});
