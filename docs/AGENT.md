Baca dan ikuti seluruh spesifikasi yang ada di dalam `@PRD.md` untuk membangun website demo e-commerce kopi botol **NISMARA**.

Lakukan eksekusi secara bertahap dengan mengikuti aturan berikut:

### 1. Inisialisasi & Konfigurasi Proyek

- Inisialisasi proyek Astro baru (atau gunakan direktori kerja saat ini jika sudah kosong) dengan integrasi Tailwind CSS dan konfigurasi TypeScript yang ketat.
- Konfigurasikan palet warna kustom (Sage Green, Warm Gold, Off-White/Cream, Charcoal) serta tipografi (Serif untuk heading & brand wordmark, Sans-Serif untuk body text) sesuai panduan desain di `@PRD.md`.
- Simpan aset logo yang tersedia di folder `public/images/` (atau `src/assets/`) dan gunakan pada komponen Navbar, Footer, serta halaman About Us.

### 2. Struktur Data Mock & Komponen Reusable

- Buat file data mock terstruktur (misalnya di `src/data/`) untuk menyimpan seluruh konten: informasi brand (filosofi logo, makna nama, visi, misi, tagline), katalog produk kopi botol beserta detail variannya, serta informasi kontak.
- Bangun komponen layout utama (`BaseLayout.astro`), navigasi responsif (`Navbar.astro`), dan `Footer.astro` dengan tata letak bersih bergaya modern roastery.

### 3. Implementasi Halaman Utama (4 Menu)

Bangun keempat halaman berikut sesuai spesifikasi dan data mock di `@PRD.md`:

1. **Home (`/`)**: Hero banner, highlight keunggulan produk, preview katalog produk terlaris (_best seller_), dan ringkasan cerita merek.
2. **About Us (`/about`)**: Penjelasan filosofi logo teratai, makna nama NISMARA, tujuan pembuatan website, visi & misi, serta tagline.
3. **Product (`/products`)**: Grid katalog produk kopi botol lengkap dengan gambar placeholder yang estetik, harga, ukuran botol, komposisi, tasting notes, dan filter kategori sederhana (opsional/client-side).
4. **Contact Us (`/contact`)**: Informasi alamat fisik, email, nomor WhatsApp/telepon, tautan media sosial (Instagram, Facebook, dll.), serta formulir kontak interaktif (state demo/mock submission).

### 4. Kriteria Penyelesaian

- Karena ini adalah website demo tanpa backend/database, pastikan tidak ada _broken link_ antarhalaman, seluruh gambar menggunakan aset lokal atau placeholder yang rapi, dan tampilan responsif di perangkat _mobile_ maupun _desktop_.
- Jalankan `npm run build` di akhir proses untuk memastikan tidak ada error pada TypeScript maupun proses _build_ Astro.
