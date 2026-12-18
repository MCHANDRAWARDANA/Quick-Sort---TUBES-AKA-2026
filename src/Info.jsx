import React from "react";
import { BookOpen } from "lucide-react";
export function Theory() {
  return (
    <section className="card theory">
      <div className="heading">
        <BookOpen />
        Cara kerja Quick Sort
      </div>
      <div className="pad">
        <h3>01 · Partisi Lomuto</h3>
        <p>
          Ambil nilai terakhir sebagai pivot. Untuk urutan menurun, pindahkan
          nilai yang lebih besar atau sama ke kiri. Letakkan pivot di batas
          kedua bagian. Ulangi pada setiap sisi sampai panjangnya paling banyak
          satu.
        </p>
        <div className="example">
          82, 91, 85 → 91, <strong>85</strong>, 82
        </div>
        <p>
          Pivot 85 sudah di posisi akhir setelah satu partisi. Rating yang sama
          bisa berubah urutan relatifnya karena Quick Sort ini tidak stabil.
        </p>
        <h3>02 · Dua cara mengelola subarray</h3>
        <p>
          <b>Rekursif</b> memanggil fungsi kembali untuk sisi lebih pendek dan
          memakai perulangan untuk sisi lebih panjang. <b>Iteratif</b> menyimpan
          rentang indeks pada stack eksplisit. Sisi panjang masuk lebih dulu
          agar sisi pendek diproses lebih dulu.
        </p>
        <h3>03 · Kompleksitas kedua metode</h3>
        <div className="scroll">
          <table>
            <thead>
              <tr>
                <th>Terbaik</th>
                <th>Rata-rata*</th>
                <th>Terburuk</th>
                <th>Ruang stack</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Θ(n log n)</td>
                <td>Θ(n log n)</td>
                <td>Θ(n²)</td>
                <td>O(log n)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          *Rata-rata klasik mengasumsikan permutasi acak dengan nilai berbeda.
          Banyak nilai Overall sama dapat membuat pembagian tidak seimbang.
          Batas ruang stack berlaku untuk implementasi yang mendahulukan sisi
          pendek, di luar salinan data O(n).
        </p>
        <h3>04 · Mengapa data terurut bisa lebih lambat?</h3>
        <p>
          Dengan pivot terakhir, input terurut menghasilkan sisi berukuran n−1
          dan 0. Total perbandingan mencapai n(n−1)/2. Untuk 1.000 pemain
          berarti 499.500 perbandingan. Semua nilai sama juga menghasilkan pola
          ini.
        </p>
        <h3>05 · Membaca hasil eksperimen</h3>
        <p>
          Setiap perbandingan menghitung satu pemeriksaan terhadap pivot. Swap
          hanya dihitung untuk pertukaran dua indeks berbeda. Waktu mencakup
          algoritma dan penghitung, tanpa persiapan input, validasi, dan
          tampilan. Timer browser dapat membulatkan proses singkat menjadi nol.
        </p>
        <a
          href="https://www.kaggle.com/datasets/bryanb/fifa-player-stats-database"
          target="_blank"
          rel="noreferrer"
        >
          Sumber dataset FIFA 23 · BryanB, Kaggle ↗
        </a>
      </div>
    </section>
  );
}
export function Guide() {
  return (
    <>
      <h2>Panduan singkat</h2>
      <p>
        <b>1. Pilih data.</b> Dataset FIFA 23 sudah tersedia. Untuk file
        sendiri, unggah CSV dengan kolom Name dan Overall. Kolom Age, Potential,
        Nationality, dan Club bersifat opsional.
      </p>
      <p>
        <b>2. Atur pengurutan.</b> Tentukan jumlah pemain, statistik, arah,
        kondisi awal, dan metode. Tabel awal menampilkan sampel sesuai kondisi
        yang dipilih.
      </p>
      <p>
        <b>3. Jalankan Quick Sort.</b> Bandingkan tabel sebelum dan sesudah.
        Gunakan pencarian untuk menemukan pemain dalam sampel atau unduh hasil
        lengkap.
      </p>
      <p>
        <b>4. Buka Benchmark.</b> Uji dua metode pada tiga kondisi input. Klik
        tab kondisi untuk membaca grafik dan tabel. Buka Teori untuk memahami
        hasilnya.
      </p>
    </>
  );
}
