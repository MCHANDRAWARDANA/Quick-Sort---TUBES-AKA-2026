// Setiap elemen berupa indeks pemain. Skor tersimpan terpisah agar data asli tetap utuh.
export function quickSort(input, scores, descending, method) {
  const a = input.slice();
  let comparisons = 0,
    swaps = 0;
  function swap(i, j) {
    if (i === j) return;
    const tmp = a[i];
    a[i] = a[j];
    a[j] = tmp;
    swaps++;
  }

  function partition(lo, hi) {
    const pivot = scores[a[hi]];
    let i = lo;
    for (let j = lo; j < hi; j++) {
      comparisons++;
      const value = scores[a[j]];
      if (descending ? value >= pivot : value <= pivot) swap(i++, j);
    }
    swap(i, hi);
    return i;
  }

  // Hanya sisi pendek yang memakai frame baru. Sisi panjang dilanjutkan di frame ini.
  function recursive(lo, hi) {
    while (lo < hi) {
      const p = partition(lo, hi);
      if (p - lo < hi - p) {
        recursive(lo, p - 1);
        lo = p + 1;
      } else {
        recursive(p + 1, hi);
        hi = p - 1;
      }
    }
  }

  function iterative() {
    const stack = [[0, a.length - 1]];
    while (stack.length) {
      const [lo, hi] = stack.pop();
      if (lo >= hi) continue;
      const p = partition(lo, hi);
      const left = [lo, p - 1],
        right = [p + 1, hi];
      // LIFO. Sisi yang lebih kecil dikerjakan lebih dulu.
      if (p - lo < hi - p) stack.push(right, left);
      else stack.push(left, right);
    }
  }

  const start = performance.now();
  if (method === "rekursif") recursive(0, a.length - 1);
  else if (method === "iteratif") iterative();
  else throw Error("Metode tidak dikenal");
  const time = performance.now() - start;
  const remaining = new Set(input);
  a.forEach((id, i) => {
    if (
      !remaining.delete(id) ||
      (i &&
        (descending
          ? scores[a[i - 1]] < scores[id]
          : scores[a[i - 1]] > scores[id]))
    )
      throw Error("Validasi hasil gagal");
  });
  if (remaining.size) throw Error("Jumlah pemain berubah");
  return { order: a, time, swaps, comparisons, method };
}

export const scenarios = ["Acak", "Hampir terurut", "Terurut"];
export function prepare(scores, n, scenario, descending) {
  let seed = 72;
  function random(limit) {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return Math.floor((seed / 4294967296) * limit);
  }
  const ids = Array.from({ length: n }, (_, i) => i);
  if (scenario === "Acak") {
    for (let i = n - 1; i > 0; i--) {
      const j = random(i + 1);
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
  } else {
    // Hanya menyiapkan skenario di luar timer, bukan algoritma yang diuji.
    ids.sort((i, j) => (scores[i] - scores[j]) * (descending ? -1 : 1));
    if (scenario === "Hampir terurut" && n > 1) {
      for (let k = 0; k < Math.max(1, Math.floor(n / 100)); k++) {
        const i = random(n),
          j = (i + 1 + random(n - 1)) % n;
        [ids[i], ids[j]] = [ids[j], ids[i]];
      }
    }
  }
  return ids;
}
