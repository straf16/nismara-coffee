# NISMARA Coffee

Prototipe website demo e-commerce kopi botol artisan untuk merek **NISMARA Coffee** dengan tema visual *Botanical Serenity & Artisanal Craft*. Proyek ini dibangun sebagai situs statis (Static Site Generation) menggunakan Astro, Tailwind CSS, dan TypeScript tanpa backend maupun database eksternal.

## Tech Stack

- **Framework**: Astro 5
- **Styling**: Tailwind CSS 3 (`@astrojs/tailwind`)
- **Bahasa**: TypeScript (`astro/tsconfigs/strict`)
- **Tipografi Lokal**: `@fontsource/cormorant-garamond` (heading & wordmark) dan `@fontsource/plus-jakarta-sans` (teks isi)

## Prasyarat

- Node.js versi 18 atau lebih baru (diuji pada Node.js v22)
- npm versi 9 atau lebih baru

## Cara Menjalankan

1. Pasang seluruh dependensi proyek:

```bash
npm install
```

2. Jalankan server pengembangan lokal:

```bash
npm run dev
```

Buka alamat lokal yang ditampilkan di terminal (umumnya `http://localhost:4321`).

3. Cek tipe TypeScript dan bangun hasil produksi statis ke folder `dist/`:

```bash
npm run build
```

4. Pratinjau hasil build produksi secara lokal:

```bash
npm run preview
```

## Daftar Halaman & Fitur

1. **Home (`/`)**
   - Hero split editorial dengan foto kopi botol, judul utama, dan tombol menuju katalog serta halaman profil merek.
   - Ringkasan 3 pilar keunggulan seduhan NISMARA (100% biji kopi pilihan, tanpa pengawet buatan, segar setiap hari).
   - Etalase 3 varian terlaris dengan tombol modal detail komposisi dan tambah ke keranjang.
   - Panel filosofi dan tagline resmi NISMARA di atas warna latar Deep Forest (`#546652`).
2. **About Us (`/about`)**
   - Penjelasan makna nama NISMARA dan tujuan pembuatan website.
   - Tampilan logo berwarna dan monokrom putih beserta penjelasan filosofi bunga teratai, warna Hijau Sage (`#8DA089`), dan aksen Emas (`#D8B76E`).
   - Tagline, visi, dan daftar misi perusahaan.
3. **Product (`/products`)**
   - Katalog lengkap 6 varian kopi botol (`250 ml` dan `1000 ml`) beserta harga, kategori, dan tasting notes.
   - Filter kategori client-side (`Semua Produk`, `Signature Milk Coffee`, `Black & Cold Brew`, `Bundling Hampers`) serta pencarian teks berdasarkan nama, asal biji, atau tasting notes.
   - Modal detail produk dengan informasi asal biji, komposisi lengkap, saran penyimpanan, pengaturan jumlah botol, dan tombol tambah ke keranjang.
4. **Contact Us (`/contact`)**
   - Alamat roastery, jam operasional, email, nomor WhatsApp lengkap dengan tombol salin nomor, dan tautan media sosial.
   - Formulir kirim pesan demo dengan validasi kolom dan konfirmasi pengiriman lokal tanpa mengirim data ke server.
   - Peta area Kebayoran Baru, Jakarta Selatan beserta tautan langsung ke Google Maps.
5. **Keranjang Demo Global**
   - Tersedia di bilah navigasi seluruh halaman dan tersimpan sementara di `localStorage` browser (`nismara-demo-cart-v1`).
   - Mendukung tambah/kurangi jumlah, hapus item, kosongkan keranjang, dan simulasi ringkasan pesanan.

## Struktur Proyek

```text
nismara-coffee/
├── docs/
│   ├── AGENT.md                  # Panduan eksekusi bertahap
│   └── PRD.md                    # Spesifikasi desain, konten, dan struktur halaman
├── public/
│   └── images/
│       ├── hero-coffee.jpg       # Foto banner utama
│       ├── logo-color.png        # Logo berwarna transparan
│       ├── logo-color-full.jpg   # Logo berwarna penuh berlatar kertas hangat
│       ├── logo-mark.png         # Ikon bunga teratai transparan (navbar & favicon)
│       ├── logo-mono-white.png   # Logo monokrom putih untuk latar Deep Forest
│       └── products/             # 6 foto varian kopi botol
├── src/
│   ├── components/
│   │   ├── CartDrawer.astro      # Panel geser keranjang belanja demo
│   │   ├── Footer.astro          # Footer Deep Forest dengan logo putih & kontak
│   │   ├── Navbar.astro          # Navigasi desktop, tombol keranjang, & menu mobile
│   │   ├── ProductCard.astro     # Kartu produk (varian flagship & standar)
│   │   ├── ProductModal.astro    # Dialog detail komposisi & saran penyimpanan
│   │   └── SectionHeader.astro   # Komponen judul seksi bernomor
│   ├── data/
│   │   └── mockData.ts           # Pusat data merek, produk, navigasi, dan kontak
│   ├── layouts/
│   │   └── BaseLayout.astro      # Kerangka HTML, font lokal, dan script storefront
│   ├── pages/
│   │   ├── index.astro           # Halaman Home
│   │   ├── about.astro           # Halaman About Us
│   │   ├── products.astro        # Halaman Product
│   │   └── contact.astro         # Halaman Contact Us
│   ├── scripts/
│   │   └── storefront.ts         # Logika keranjang, modal produk, toast, dan reveal
│   └── styles/
│       └── global.css            # Gaya dasar, kontras fokus, dan tombol
├── astro.config.mjs
├── package.json
├── tailwind.config.mjs
└── tsconfig.json
```

## Mengubah Konten & Sistem Desain

- **Konten merek, daftar produk, dan kontak**: ubah langsung di `src/data/mockData.ts`. Seluruh halaman dan modal mengambil data dari file ini.
- **Palet warna dan font**: terdaftar di `tailwind.config.mjs` (token `sage`, `forest`, `gold`, `alabaster`, `charcoal`, `stonehair`).
- **Aset gambar**: ganti file di `public/images/` atau `public/images/products/` dengan nama file yang sama, atau perbarui path gambar di `src/data/mockData.ts`.

## Catatan Mode Demo

Website ini bersifat statis untuk keperluan demonstrasi. Seluruh alamat, nomor telepon, simulasi keranjang, dan formulir pesan berjalan sepenuhnya di sisi klien tanpa integrasi pembayaran maupun pengiriman data ke server.
