# Study Space Finder — Front-End (Sesi 1: Fundamental)

Aplikasi web *mobile-first* sederhana untuk membantu mahasiswa menemukan tempat belajar yang nyaman sesuai kebutuhan (suasana, kapasitas, biaya, dan ketersediaan fasilitas).

Pada **Sesi 1 (Fundamental)** ini, aplikasi fokus pada fondasi tampilan *mobile-first* dan rendering dinamis seluruh daftar tempat belajar tanpa *build tools* maupun *backend*.

---

## Fitur Sesi 1 (Fundamental)

- **Tampilan Mobile-First:** Kontainer aplikasi dirancang dengan lebar maksimal `480px` yang terpusat rapi saat dibuka di desktop dan menyesuaikan penuh (`100%`) di layar ponsel.
- **Header Aplikasi & Penghitung Lokasi:** Menampilkan judul **Study Space Finder**, subjudul singkat, serta *badge* jumlah lokasi yang sedang ditampilkan (`#total-spaces`).
- **Daftar Kartu Tempat Belajar Dinamis:** Menampilkan 10 data tempat belajar secara vertikal dalam bentuk kartu Bootstrap yang memuat:
  - Nama tempat & kategori tipe (*Perpustakaan*, *Kafe*, *Ruang terbuka*, *Coworking*, *Ruang kampus*).
  - Biaya masuk (*Gratis* atau format Rupiah Indonesia seperti `Rp 25.000`).
  - Tingkat suasana (*Suasana Tenang*, *Suasana Sedang*, *Suasana Ramai*).
  - Kapasitas maksimal orang & mode belajar (*Bisa Kelompok* / *Belajar Mandiri*).
  - Status fasilitas (*Wi-Fi Tersedia* / *Tanpa Wi-Fi* dan *Ada Stopkontak* / *Tanpa Stopkontak*).
- **Zero-Build & Tanpa CORS Error:** Langsung berjalan menggunakan protokol `file://` cukup dengan membuka file `index.html`.

---

## Struktur File (`01 FrontEnd/`)

| File | Deskripsi |
| :--- | :--- |
| `index.html` | Kerangka utama HTML5 semantik yang memuat Bootstrap 5.3, Bootstrap Icons, Google Fonts, `style.css`, `data.js`, dan `app.js`. |
| `style.css` | Pengaturan gaya *mobile-first* (`.app-shell`), *sticky header*, warna *badge* kategori, kartu tempat belajar, dan status fasilitas. |
| `data.js` | Modul dataset statis yang mendefinisikan konstanta array `studySpaces` berisi 10 objek tempat belajar dari `03_dataset.json`. |
| `app.js` | Logika Vanilla JavaScript modular (`formatCost`, `formatNoise`, `getTypeBadgeClass`, `createSpaceCard`, `renderSpaces`) untuk merender kartu ke DOM. |
| `03_dataset.json` | File dataset JSON mentah sebagai referensi data proyek. |

---

## Cara Menjalankan Aplikasi

Tidak diperlukan instalasi `npm`, *bundler*, atau server lokal:

1. Buka folder `01 FrontEnd/` di File Explorer.
2. Klik dua kali file **`index.html`** (atau klik kanan -> *Open with* -> Chrome / Edge / Firefox).
3. Aplikasi akan langsung menampilkan 10 kartu tempat belajar beserta informasi lengkapnya.
4. *(Opsional)* Untuk menguji tampilan ponsel di desktop, buka **DevTools** (`F12`) lalu aktifkan **Toggle Device Toolbar** (`Ctrl + Shift + M`).
