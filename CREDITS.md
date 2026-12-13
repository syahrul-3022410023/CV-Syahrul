# Credits & Referensi Desain — CV & Portfolio Syahrul Romadhon (UTS)

Dokumen ini mencatat seluruh pustaka, tipografi, aset visual, dan referensi pola interaksi yang digunakan dalam redesain proyek UTS ini.

## 1. Pustaka & Tipografi
- **Motion (Vanilla JS ESM)** — `https://cdn.jsdelivr.net/npm/motion@12.23.12/+esm`
  - Lisensi: MIT License (Matt Perry / Motion Division)
  - Pemakaian: Mengatur koreografi pembuka (*signature opening animation*) pada navbar dan elemen Hero (`animate`, `stagger`), serta animasi masuk (`inView`) dan respons pegas taktil pada tombol aksi di Footer, dengan dukungan penuh `prefers-reduced-motion` dan *progressive enhancement* (konten tetap tampil 100% jika CDN gagal dimuat).
- **Plus Jakarta Sans** — Google Fonts (Tokotype, OFL)
  - Pemakaian: Tipografi heading & display editorial (`--font-display`).
- **Inter** — Google Fonts (Rasmus Andersson, OFL)
  - Pemakaian: Tipografi teks utama, navigasi, tabel CV, dan angka `tabular-nums` (`--font-body`).

## 2. Referensi Pola Desain & Interaksi
*(Ditulis ulang sepenuhnya menggunakan HTML5 semantik, CSS modern, dan Vanilla JS — tanpa menyalin kode mentah maupun memakai aset berbayar/Pro)*

- **Framer Navigation Pattern** (`https://framer.com/`)
  - Diadaptasi untuk floating glass dock navbar dengan *dual sliding pill indicator* (`.nav-hover-pill` dan `.nav-active-pill`) berfisika pegas (`cubic-bezier(0.34, 1.28, 0.64, 1)`), sheet modal preview/cetak CV, dan *monumental footer wordmark*.
- **uberdesigner** (`https://uberdesigner.ai/`) — *Referensi tata letak footer studio*
  - Diadaptasi untuk struktur kartu *studio footer* (`rounded-28px`): bar status ketersediaan + jam lokal WIB, grid bio & dua kolom tautan, serta tipografi wordmark besar di dasar kartu.
- **Grainient** (`https://grainient.supply/`) — *Inspirasi tekstur latar*
  - Diadaptasi menggunakan filter SVG `feTurbulence` ringan buatan sendiri (`.hero-grain` dan `.footer-grain`) untuk memberi tekstur editorial tenang tanpa file gambar berbayar.
- **Arc UI** (`https://uiarc.dev/`) — *Inspirasi pola tombol & form*
  - Diadaptasi pada efek tekan taktil (`:active { transform: scale(0.97) }`), cincin fokus keyboard `:focus-visible`, dan pesan konfirmasi pengiriman inline (`role="status"`) pada form kontak.
- **Bencho** (`https://bencho.dev/`) — *Inspirasi micro-interaction daftar*
  - Diadaptasi pada interaksi baris *Work Experience*, *Education*, *Skills*, dan *Achievements*: indikator garis aksen vertikal tipis (`scaleY`) di sisi kiri dan pergeseran halus judul saat di-hover.

## 3. Aset Gambar
- **Foto Profil Utama (`SyahrulBaru.png`)**: Dokumentasi pribadi milik **Syahrul Romadhon**.
- **Gambar Ilustrasi Dokumentasi Portfolio**: Unsplash License (bebas digunakan untuk proyek non-komersial/edukasi, dimuat melalui `images.unsplash.com` dengan fallback CSS netral bila luring/offline):
  - UI/UX Design: `photo-1561070791-2526d30994b5`, `photo-1586717791821-3f44a563fa4c`, `photo-1551650975-87deedd944c3`
  - Web Development: `photo-1547658719-da2b51169166`, `photo-1555099962-4199c345e5dd`
  - Graphic Design: `photo-1626785774573-4b799315345d`, `photo-1572044162444-ad60f128bdea`, `photo-1558655146-9f40138edfeb`
  - Fotografi & Videografi: `photo-1516035069371-29a1b244cc32`, `photo-1492691527719-9d1e07e534b4`, `photo-1542038784456-1ea8e935640e`, `photo-1604514628550-37477afdf4e3`
  - Social Media: `photo-1611162617474-5b21e879e113`, `photo-1562577309-4932fdd64cd1`
