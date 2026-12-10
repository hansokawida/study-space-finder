# Study Space Finder - Front-End (Mobile-First)

Aplikasi web *mobile-first* untuk membantu mahasiswa menemukan tempat belajar yang nyaman berdasarkan nama lokasi, kategori tempat, tingkat kebisingan, ketersediaan Wi-Fi, stopkontak, serta biaya masuk.

Aplikasi dibangun menggunakan **HTML5, Bootstrap 5.3 (CDN), CSS kustom, dan Vanilla JavaScript** tanpa *build tools* maupun *backend*, sehingga dapat langsung dijalankan melalui protokol `file://` di browser.

---

## Fitur Utama

### 1. Fundamental (Sesi 1)
- **Tampilan Mobile-First:** Kontainer aplikasi `.app-shell` menyesuaikan penuh (`100%`) pada layar ponsel (`360px`–`480px`) dan tampil terpusat rapi selebar `480px` dengan bayangan halus saat dibuka di layar desktop.
- **Sticky Header & Penghitung Dinamis:** Menampilkan judul **Study Space Finder**, subjudul, serta badge jumlah hasil pencarian secara dinamis (*"Menampilkan X dari 10 tempat"*).
- **Daftar Kartu Tempat Belajar:** Menampilkan 10 lokasi belajar secara vertikal lengkap dengan badge kategori, biaya (*Gratis* atau format Rupiah Indonesia), suasana, kapasitas maksimal, mode belajar, dan indikator fasilitas.

### 2. Extended (Sesi 2)
- **Pencarian Real-Time (`#search-input`):** Menyaring daftar berdasarkan nama tempat secara *case-insensitive* saat pengguna mengetik, dilengkapi tombol hapus cepat (`#clear-search`).
- **Filter Multi-Kriteria:**
  - **Kategori (`#filter-type`):** *Semua Kategori*, `Perpustakaan`, `Kafe`, `Ruang terbuka`, `Coworking`, dan `Ruang kampus`.
  - **Suasana (`#filter-noise`):** *Semua Suasana*, *Tenang*, *Sedang*, dan *Ramai*.
  - **Filter Cepat (Chips):** *Wajib Wi-Fi* (`#filter-wifi`), *Wajib Stopkontak* (`#filter-outlet`), dan *Gratis* (`#filter-free`).
  - **Reset Filter (`#reset-filters`):** Mengembalikan seluruh input pencarian dan filter ke kondisi awal dalam satu klik.
- **Empty State Informatif:** Ketika kombinasi pencarian atau filter menghasilkan `0` tempat, aplikasi menampilkan pesan ramah berbahasa Indonesia beserta tombol **"Reset Pencarian & Filter"**.
- **Modal Detail Tempat (`#spaceDetailModal`):** Menekan tombol **"Lihat Detail"** pada kartu mana pun membuka Bootstrap Modal *mobile-friendly* yang menampilkan informasi lengkap lokasi (nama, kategori, suasana, kapasitas orang, status Wi-Fi, status stopkontak, mode belajar, dan biaya) dengan tombol **"Tutup"**.

---

## Struktur File (`01 FrontEnd/`)

| File | Deskripsi |
| :--- | :--- |
| `index.html` | Struktur HTML5 semantik memuat Bootstrap 5.3 CSS & JS Bundle, Bootstrap Icons, Google Fonts, panel pencarian/filter, wadah `#space-list`, dan modal `#spaceDetailModal`. |
| `style.css` | Pengaturan gaya *mobile-first*, responsivitas layar `375px`–`480px` & desktop centering, styling filter chips, empty state, dan modal detail. |
| `data.js` | Modul dataset statis yang mendefinisikan konstanta array `studySpaces` berisi 10 objek tempat belajar dari `03_dataset.json`. |
| `app.js` | Logika Vanilla JavaScript modular (`formatCost`, `formatNoise`, `getTypeBadgeClass`, `createSpaceCard`, `createEmptyState`, `renderSpaces`, `applyFilters`, `resetFilters`, `openSpaceDetail`, `setupEventListeners`). |
| `03_dataset.json` | File dataset JSON mentah sebagai referensi data proyek. |

---

## Cara Menjalankan & Menguji Aplikasi

Tidak diperlukan instalasi `npm`, *bundler*, atau server lokal:

1. Buka folder `01 FrontEnd/` di File Explorer.
2. Klik dua kali file **`index.html`** (atau klik kanan -> *Open with* -> Chrome / Edge / Firefox).
3. Coba seluruh fitur interaktif secara langsung:
   - Ketik nama tempat pada kolom **"Cari nama tempat belajar..."** (misal: `coffee` atau `hub`).
   - Kombinasikan dropdown **Kategori**, **Suasana**, dan chip **Wajib Wi-Fi** / **Wajib Stopkontak** / **Gratis**.
   - Masukkan kata kunci acak untuk menguji tampilan **Empty State** dan tombol **"Reset Pencarian & Filter"**.
   - Klik **"Lihat Detail"** pada kartu untuk membuka modal informasi lengkap lalu tutup dengan tombol **"Tutup"**.
4. Untuk menguji responsivitas layar HP (`375px`–`480px`) di desktop, tekan `F12` lalu aktifkan **Toggle Device Toolbar** (`Ctrl + Shift + M`).

---

## Peran Penggunaan AI

Dalam pengerjaan proyek ini, AI hanya digunakan pada tahap eksplorasi visual antarmuka, yaitu:
- **Inspirasi gaya desain tampilan (*UI Style*):** Meminta referensi konsep desain aplikasi *mobile-first* yang bersih dan minimalis untuk tampilan kartu, *hero card*, serta modal detail.
- **Pemilihan palet warna (*Color Palette*):** Meminta rekomendasi kombinasi warna bernuansa biru pastel (`#DCEEFF`), biru cerah (`#2B8CEE`), dan warna permukaan netral (`#F6F7F9`, `#FFFFFF`, `#181A1C`) agar kontras dan nyaman dilihat.

