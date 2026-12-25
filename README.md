# BelajarPas — AI Learning Style Quiz Platform

Platform kuis interaktif berbasis web untuk membantu siswa SMA/SMK dan mahasiswa mengenali kecenderungan gaya belajar (**Visual**, **Auditori**, atau **Kinestetik**) melalui 8 pertanyaan sederhana tentang kebiasaan belajar.

---

## 1. Deskripsi Aplikasi

**BelajarPas** dirancang sebagai web app modern bergaya SaaS yang berjalan sepenuhnya di sisi klien (*client-side*) tanpa backend, tanpa database, dan tanpa autentikasi. Pengguna menjawab 8 pertanyaan secara bertahap, mengisi nama dan email sementara untuk membuka hasil, lalu mendapatkan kategori dominan, distribusi skor, penjelasan karakteristik, serta tips belajar yang relevan.

---

## 2. Teknologi yang Digunakan

- **React 18** (JSX)
- **Vite 6** (build tool & dev server)
- **React Router DOM 6** (routing client-side)
- **CSS3** (custom properties, Grid/Flexbox, responsive mobile-first)
- **Lucide React** (ikon)
- **SessionStorage** (penyimpanan sementara jawaban, posisi soal, identitas, hasil, UTM, dan deduplikasi event)

---

## 3. Struktur Folder

```text
BelajarYuk/
├── public/
│   └── images/
│       ├── logo-belajarpas.png
│       ├── logo-mark.png
│       ├── hero-student.png
│       ├── style-visual.png
│       ├── style-auditory.svg
│       └── style-kinesthetic.png
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── ProgressBar.jsx
│   │   └── PilihanJawaban.jsx
│   ├── pages/
│   │   ├── Beranda.jsx
│   │   ├── Kuis.jsx
│   │   ├── Identitas.jsx
│   │   └── Hasil.jsx
│   ├── data/
│   │   └── pertanyaan.js
│   ├── utils/
│   │   ├── perhitungan.js
│   │   ├── session.js
│   │   └── tracking.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

---

## 4. Fitur yang Berhasil Dibuat

1. **Landing Page (`/`)**: Navbar responsif, Hero section dengan ilustrasi pelajar, Problem section (4 kartu), Benefits section (4 kartu), Learning Style section (Visual, Auditori, Kinestetik), How It Works (3 langkah), CTA banner, dan Footer.
2. **Halaman Kuis (`/kuis`)**: 8 pertanyaan orisinal satu per satu, progress bar & indikator nomor, kartu pilihan jawaban selectable, validasi wajib pilih sebelum lanjut, tombol Kembali yang menjaga jawaban sebelumnya, serta animasi perpindahan soal.
3. **Formulir Identitas (`/identitas`)**: Validasi nama lengkap wajib diisi & format email valid, route guard jika kuis belum selesai, serta catatan privasi bahwa data hanya disimpan sementara di browser.
4. **Halaman Hasil (`/hasil`)**: Route guard jika alur belum lengkap, sapaan dengan nama pengguna, kategori dominan (mendukung hasil tunggal, seri dua kategori, maupun seimbang tiga kategori), ilustrasi sesuai kategori, distribusi skor + persentase, karakteristik & tips belajar, disclaimer, tombol Ulangi Kuis (reset sesi), dan Kembali ke Beranda.

---

## 5. Penjelasan Sistem Penilaian (`src/utils/perhitungan.js`)

- Setiap pertanyaan memiliki 3 pilihan jawaban yang masing-masing mewakili satu kategori (`visual`, `auditori`, `kinestetik`).
- Setiap pilihan yang dipilih pengguna menambah **+1 poin** ke kategori terkait.
- Persentase dihitung dengan rumus:
  ```
  Persentase = (Skor kategori / 8) × 100%
  ```
- Jika ada **dua kategori** dengan skor tertinggi sama, keduanya ditampilkan sebagai kecenderungan dominan (`tipeHasil: 'seri'`).
- Jika **ketiga kategori** memiliki skor sama, hasil ditampilkan sebagai seimbang (`tipeHasil: 'seimbang'`).
- Perhitungan bersifat **deterministik** (tidak pernah acak) dan disimpan di `sessionStorage` agar tidak berubah saat halaman di-refresh selama sesi aktif.

---

## 6. Penjelasan Meta Pixel dan UTM (`src/utils/tracking.js`)

### Meta Pixel (Siap Konfigurasi)
- **Tidak menggunakan Pixel ID palsu.** Konfigurasi dibaca dari environment variable `VITE_META_PIXEL_ID` (kosong secara default).
- **Privasi:** Nama dan alamat email pengguna disaring dan **tidak pernah dikirim** ke Meta Pixel.
- **Deduplikasi:** Setiap event dicatat di `sessionStorage` (`belajarpas_tracked_events`) agar render ulang React / StrictMode tidak mengirim event ganda.
- **Lokasi Event:**
  - `PageView` — `src/pages/Beranda.jsx` (saat landing page dibuka)
  - `ViewContent` — `src/pages/Beranda.jsx` (saat konten utama tampil)
  - `Lead` — `src/pages/Identitas.jsx` (saat formulir nama & email berhasil divalidasi)
  - `CompleteRegistration` — `src/pages/Hasil.jsx` (saat halaman hasil berhasil ditampilkan)

### UTM Tracking
- `captureUTM()` dipanggil di `src/App.jsx` untuk membaca parameter URL:
  - `utm_source`
  - `utm_medium`
  - `utm_campaign`
- Disimpan sementara di `sessionStorage` (`belajarpas_utm`) dan otomatis dilampirkan pada payload event non-pribadi selama sesi berlangsung.

---

## 7. Cara Menjalankan Aplikasi Secara Lokal

```bash
npm install
npm run dev
```

*(Di Windows PowerShell bila execution policy membatasi `.ps1`, gunakan `npm.cmd install` dan `npm.cmd run dev`.)*

Buka alamat yang ditampilkan Vite di browser (default: `http://localhost:5173`).

---

## 8. Cara Melakukan Build

```bash
npm run build
```

Hasil build produksi akan tersimpan di folder `dist/`. Untuk meninjau hasil build secara lokal:

```bash
npm run preview
```

---

## 9. Cara Melakukan Deployment ke Vercel

1. Push proyek ini ke repository GitHub/GitLab/Bitbucket.
2. Buka [Vercel](https://vercel.com) → **Add New Project** → pilih repository **BelajarPas**.
3. Pastikan pengaturan build:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. File `vercel.json` sudah disertakan agar routing React Router (`/kuis`, `/identitas`, `/hasil`) tetap berfungsi ketika halaman di-refresh.
5. (Opsional) Jika ID Meta Pixel asli sudah tersedia, tambahkan Environment Variable `VITE_META_PIXEL_ID` di pengaturan proyek Vercel lalu redeploy.

---

## 10. Daftar Pengujian yang Dilakukan

- **Unit check `src/utils/perhitungan.js` (Node.js):**
  - Verifikasi tepat 8 pertanyaan dengan 1 pilihan Visual, 1 Auditori, dan 1 Kinestetik per soal.
  - Verifikasi hasil dominan tunggal (Visual = 5 / 62.5%, Auditori = 2 / 25%, Kinestetik = 1 / 12.5%).
  - Verifikasi hasil seri dua kategori (Visual = 3 / 37.5%, Auditori = 3 / 37.5%, Kinestetik = 2 / 25%).
  - Verifikasi deteksi jawaban belum lengkap (`cekSemuaTerjawab`).
- **Build produksi (`npm run build`):** Berhasil tanpa error.
- **Pengujian end-to-end di browser (`http://localhost:5173`):**
  - Landing page termuat normal dengan parameter UTM (`utm_source`, `utm_medium`, `utm_campaign`).
  - Keempat ilustrasi (`hero-student.png`, `style-visual.png`, `style-auditory.svg`, `style-kinesthetic.png`) tampil tajam tanpa broken image (HTTP 200).
  - Route guard aktif: akses langsung ke `/hasil` tanpa menyelesaikan kuis dialihkan otomatis ke `/kuis`.
  - Validasi kuis mencegah lanjut tanpa memilih jawaban, tombol Kembali menjaga jawaban sebelumnya, dan tepat 8 pertanyaan mengarah ke `/identitas`.
  - Validasi formulir identitas menampilkan pesan kesalahan untuk nama kosong, email kosong, dan format email tidak valid.
  - Perhitungan skor, distribusi persentase (total 8 jawaban / 100%), tips belajar, dan disclaimer tampil sesuai jawaban.
  - Refresh halaman `/hasil` mempertahankan hasil yang sama selama sesi aktif.
  - Tombol **Ulangi Kuis** mereset sesi dan mengembalikan pengguna ke pertanyaan 1 dalam kondisi kosong.
  - Tidak ada error pada browser console maupun request jaringan gagal (diuji pada desktop `1280×800` dan tablet `735×605`).
