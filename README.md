# KickSort · Tugas Besar AKA 72

Aplikasi frontend untuk mengurutkan statistik pemain FIFA 23 serta membandingkan Quick Sort rekursif dengan Quick Sort iteratif menggunakan stack eksplisit. React, Vite, JavaScript, CSS, SVG, Papa Parse dan Lucide. Data diproses di browser tanpa backend atau akun pengguna.

![Tampilan aplikasi](docs/pengurutan.png)

## Mulai di VS Code

1. Ekstrak ZIP. Buka folder KickSort yang berisi package.json dengan **File → Open Folder**.
2. Gunakan Node.js 24 dengan npm. Di terminal VS Code, cek versi lewat `node -v`.
3. Instal paket dengan koneksi internet, lalu mulai server lokal.

```sh
npm ci
npm run dev
```

Buka alamat Local yang tercetak di terminal. Gunakan Ctrl+C untuk menghentikan server. Jika PowerShell memblokir npm.ps1, pilih terminal Command Prompt atau gunakan npm.cmd sebagai pengganti npm. Aplikasi perlu dijalankan melalui server Vite agar file dataset dan Web Worker dapat dimuat.

| Perintah | Fungsi |
| --- | --- |
| npm test | Menjalankan pengujian algoritma dan CSV |
| npm run build | Membuat hasil produksi di dist |
| npm run preview | Menguji hasil build di server lokal |

## Demo singkat

1. Di **Pengurutan**, gunakan Overall, 1.000 pemain, Menurun, Acak dan Keduanya. Klik **Jalankan Quick Sort**. Bandingkan sebelum dan sesudah, cek waktu, perbandingan dan swap. Pencarian hanya menyaring tampilan. Tombol CSV mengekspor seluruh sampel pada tahap yang aktif.
2. Ubah kondisi ke Terurut. Jalankan lagi. Periksa bahwa kedua metode menghasilkan 499.500 perbandingan dan nol swap indeks berbeda.
3. Di **Benchmark**, pilih maksimum 4.000 pemain lalu jalankan. Baca grafik tiap skenario dan unduh rekap CSV. Skala log memakai log10(1 + waktu dalam ms) agar nol tetap terlihat. Sumbu X memakai kategori ukuran sampel dengan jarak visual yang sama.
4. Buka **Teori** untuk menjelaskan pengaruh pivot terakhir. Kesamaan jumlah perbandingan tidak menjamin waktu yang identik.
5. Untuk percobaan sendiri, unggah atau tarik CSV ke kartu Dataset. Klik Reset untuk memulihkan data FIFA.

![Benchmark aplikasi](docs/benchmark.png)

## Data dan format

Sumber [BryanB · FIFA Player Stats Database](https://www.kaggle.com/datasets/bryanb/fifa-player-stats-database), berkas FIFA23_official_data.csv. Ekstrak lokal public/fifa23.csv berisi 17.660 baris. Hanya tujuh kolom dipertahankan. Penanda tahun dua digit di awal nama dihapus dan klub nan dikosongkan. Periksa ketentuan sumber sebelum memublikasikan ulang data. Rating berasal dari gim FIFA.

CSV UTF-8 maksimal 25 MB, 2–50.000 baris. Name dan Overall wajib. Age dan Potential opsional, jika ada wajib bilangan bulat 0–100 seperti Overall. ID, Club dan Nationality juga opsional. Contoh minimal berikut bisa disimpan sebagai contoh.csv.

```csv
Name,Overall
Pemain A,82
Pemain B,91
Pemain C,85
```

## Metode eksperimen

- src/sort.js berisi partisi Lomuto manual, fungsi rekursif dan iteratif. Algoritma mengurutkan indeks pemain dengan pivot terakhir. Operator >= untuk menurun dan <= untuk menaik. Nilai sama masuk ke kiri. Pertukaran dua posisi berbeda dihitung satu swap.
- Ambil n baris pertama supaya sampel yang sama digunakan pada ketiga kondisi. Acak menggunakan Fisher–Yates dengan seed 72. Terurut mengikuti arah yang dipilih. Hampir terurut menukar pasangan posisi berbeda sebanyak maksimum dari 1 dan floor(n/100). Pasangan bisa berulang dan rating bisa sama. Pengurutan bawaan hanya menyiapkan input eksperimen di luar timer, menghitung median, dan menjadi acuan pengujian.
- src/worker.js menjalankan pengurutan di Web Worker. Mode pengurutan mengukur satu eksekusi. Benchmark menghitung median tiga eksekusi per metode untuk setiap kondisi dan ukuran, dengan urutan eksekusi bergantian. Tombol batal menghentikan worker. Semakin besar n, semakin lama skenario terurut.
- performance.now() mengukur algoritma beserta penghitung operasinya. Penyalinan, persiapan data, validasi dan rendering dikecualikan. Setiap hasil dicek urutannya dan keutuhan indeks pemain. Pada waktu sangat kecil, resolusi timer browser bisa menghasilkan angka nol. Bandingkan pada perangkat dan browser yang sama. Satu sampel per ukuran tidak mewakili semua distribusi.
- Pembagian seimbang dan rata-rata klasik untuk permutasi acak berkunci unik memberi Θ(n log n). Pivot ekstrem berulang menghasilkan T(n) = T(n−1) + Θ(n), yaitu Θ(n²). Duplikasi rating tinggi juga bisa memperburuk kinerja. Kedua versi mendahulukan sisi pendek sehingga stack O(log n), selain salinan dan validasi O(n).
- React di src/main.jsx mengatur navigasi dan konfigurasi. Players.jsx menyajikan tabel, Bench.jsx menampilkan grafik dan Info.jsx berisi panduan dan teori. tests/quick.test.js berisi pengujian otomatis.

## GitHub dan Vercel

Buat repositori GitHub kosong. Dari terminal di folder KickSort, jalankan perintah berikut setelah mengganti USER dan REPO dengan nama akun dan repositori sendiri.

```sh
git init
git add .
git commit -m "Implementasi Quick Sort FIFA 23 rekursif dan iteratif"
git branch -M main
git remote add origin https://github.com/USER/REPO.git
git push -u origin main
```

Pastikan package.json berada di root repositori dan public/fifa23.csv ikut tersedia sesuai izin sumber. Untuk Vercel, impor repositori sebagai proyek Vite dengan build command npm run build dan output directory dist. Pastikan dosen punya akses ke repositori. Gunakan URL repositori untuk pengumpulan source code.
