# Instruksi Agent: Redesain Proyek UTS (Anti "AI Slop")

## Konteks
Ini tugas UTS saya. Saya mau **redesain sebagian**, bukan membuat ulang: hanya bagian yang terlihat generik atau seperti buatan AI. Isi, fitur, dan alur yang sudah jalan harus tetap sama.

Target stack: **HTML5 semantik, CSS modern, JavaScript vanilla**, dengan animasi memakai **Motion** (versi JavaScript, tanpa React).

## Tahap 1: Audit dulu, jangan ubah kode
1. Baca seluruh proyek. Catat stack sekarang, daftar halaman, dan fitur yang berfungsi.
2. Cek apakah ada file soal atau ketentuan UTS. Kalau framework atau library dibatasi, ikuti ketentuan itu.
3. Buat daftar bagian yang generik, contohnya:
   - gradien ungu-biru tanpa alasan
   - deretan kartu seragam dengan ikon, judul, dan satu kalimat
   - emoji sebagai ikon
   - semua section fade-up, semua kartu membesar saat hover
   - teks klise seperti "Solusi terbaik untuk Anda" atau data dummy yang tidak relevan
4. Tampilkan daftar itu beserta rencana perbaikan, lalu **tunggu persetujuan saya**.

## Tahap 2: Tentukan arah desain
- Turunkan desain dari topik proyek, bukan dari template.
- Tetapkan 4-6 warna (CSS variables), maksimal 2 font, dan skala spasi yang konsisten.
- Pilih satu elemen yang menonjol. Bagian lain dibuat tenang.

## Tahap 3: Pakai referensi library

| Sumber | Dipakai untuk | Cara pakai di HTML biasa |
|---|---|---|
| [HorizonX](https://horizonx.so/) | komponen, shader, tekstur | Ada ekspor HTML, butuh membership |
| [Grainient](https://grainient.supply/) | latar gradien bertekstur | File gambar, pasang lewat CSS. Cek lisensi tiap aset |
| [Arc UI](https://uiarc.dev/) | pola tombol, input, gerak yang halus | Komponen React. Tiru perilakunya dengan HTML/CSS/JS |
| [uberdesigner](https://uberdesigner.ai/) | referensi layout | Proyek Vite + React. Jadikan acuan, tulis ulang |
| [Bencho](https://bencho.dev/) | micro-interaction (hover, press, drag) | Komponen React. Tiru interaksinya, bukan salin mentah |

Aturan:
- Ambil **maksimal 1-2 elemen per sumber**, dan hanya kalau berguna. Tidak wajib memakai semuanya.
- Jangan menebak isi atau kode komponen. Kalau tidak bisa diakses (login atau berbayar), minta saya menempelkan kodenya.
- Jangan pakai aset atau kode Pro tanpa akses resmi.
- Catat setiap aset dan referensi di `CREDITS.md`.

## Tahap 4: Animasi

```html
<script type="module">
  import { animate, inView, stagger } from "https://cdn.jsdelivr.net/npm/motion@12.23.12/+esm";

  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    animate(".hero [data-intro]",
      { opacity: [0, 1], y: [16, 0] },
      { delay: stagger(0.08), duration: 0.5 });
  }
</script>
```

- Satu animasi pembuka yang jadi ciri khas, selebihnya hanya merespons aksi pengguna.
- Utamakan `transform` dan `opacity`. Hover dan transisi sederhana cukup pakai CSS.
- Konten harus tetap terlihat kalau JavaScript atau CDN gagal dimuat.

## Tahap 5: Kerjakan
- Buat branch atau salinan folder sebelum mengubah apa pun.
- Ubah satu bagian per langkah, lalu jelaskan perubahannya dengan bahasa sederhana supaya saya bisa menjelaskannya saat ujian.
- Jangan mengubah backend, database, atau logika tanpa izin.

## Selesai kalau
- [ ] Semua fitur lama masih berfungsi
- [ ] Rapi di lebar 360px, 768px, dan 1440px
- [ ] Bisa dipakai dengan keyboard, fokus terlihat, kontras teks cukup
- [ ] Tidak ada error di console
- [ ] `CREDITS.md` lengkap
