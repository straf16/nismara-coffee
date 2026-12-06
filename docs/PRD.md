# Rencana Perancangan Website Demo: NISMARA Coffee

**Tujuan Dokumen:** Panduan lengkap perancangan dan pengembangan prototipe/demo website _e-commerce_ kopi botol untuk merek **NISMARA**.  
**Tech Stack:** Astro + Tailwind CSS (Static Site Generation dengan data _mock_ lokal).  
**Referensi Tata Letak:** Koeslan Roastery (bersih, editorial, fokus pada visual produk dan cerita merek) (https://koeslanroastery.com/).

---

## 1. Identitas Visual & Sistem Desain (Design System)

Berdasarkan logo **NISMARA** (ikon bunga teratai dengan gradasi hijau sage dan emas, serta tipografi serif klasik), website akan mengusung tema **"Botanical Serenity & Artisanal Craft"** (Ketenangan Botani & Keahlian Artisan).

### A. Palet Warna (Tailwind Config)

- **Primary Brand (Sage Leaf):** `#8DA089` — Digunakan untuk elemen aksen, ikon, dan latar belakang _section_ lembut.
- **Primary Dark (Deep Forest):** `#546652` — Digunakan untuk teks judul utama, tombol utama (_primary button_), dan _footer_.
- **Secondary Accent (Warm Gold):** `#D8B76E` & `#B89347` — Digunakan untuk _highlight_, _badge_ produk unggulan (_Best Seller_), serta efek _hover_.
- **Background Canvas (Alabaster / Off-White):** `#FAF9F6` — Warna dasar halaman agar terasa hangat seperti kertas bertekstur pada gambar logo.
- **Surface / Card Background:** `#FFFFFF` dengan _border_ halus `#E5E7EB`.
- **Neutral Dark (Charcoal):** `#1E221E` — Untuk teks paragraf agar nyaman dibaca dan kontras tinggi.

### B. Tipografi

- **Heading Font (Serif):** `Cormorant Garamond` atau `Cinzel` (menyerupai huruf serif klasik pada tulisan "NISMARA" di logo).
- **Body Font (Sans-Serif):** `Plus Jakarta Sans` atau `Inter` (bersih, modern, dan mudah dibaca untuk deskripsi produk serta harga).

### C. Aset Logo

- **Header & Footer Utama:** Menggunakan logo berwarna (Sage & Gold) di atas latar terang (`#FAF9F6`).
- **Dark Mode / Hero Overlay:** Menggunakan varian logo putih di atas latar gelap (_monochrome white_) bila diletakkan di atas foto kopi yang gelap.

---

## 2. Arsitektur Proyek (Astro + Tailwind CSS)

Struktur folder dibuat sederhana dan modular agar mudah dikembangkan tanpa memerlukan _backend_ atau _database_ sungguhan.

```text
nismara-demo/
├── public/
│   ├── images/
│   │   ├── logo-color.png          # Logo Nismara Sage & Gold
│   │   ├── logo-mono-white.png     # Logo Nismara Putih
│   │   ├── hero-coffee.jpg         # Banner utama kopi botol
│   │   └── products/               # Foto mock produk kopi botol
├── src/
│   ├── components/
│   │   ├── Navbar.astro            # Navigasi utama (Home, About Us, Product, Contact Us) + Mock Cart Icon
│   │   ├── Footer.astro            # Informasi ringkas, tautan cepat, dan hak cipta
│   │   ├── ProductCard.astro       # Kartu tampilan produk kopi botol
│   │   └── SectionHeader.astro     # Komponen judul section seragam
│   ├── data/
│   │   └── mockData.js             # Pusat seluruh data mock (Profil, Produk, Kontak)
│   ├── layouts/
│   │   └── MainLayout.astro        # Kerangka HTML utama, SEO meta, dan import font
│   └── pages/
│       ├── index.astro             # Halaman Home
│       ├── about.astro             # Halaman About Us
│       ├── products.astro          # Halaman Product (Katalog + Modal/Detail Mock)
│       └── contact.astro           # Halaman Contact Us
├── tailwind.config.mjs
└── package.json
```

---

## 3. Rancangan Struktur Halaman & Konten Mock

### Menu 1: Home (`src/pages/index.astro`)

Mengadaptasi alur visual Koeslan Roastery yang langsung menyambut pengunjung dengan _hero banner_, pengenalan singkat merek, dan etalase produk pilihan.

1.  **Hero Section:**
    - **Visual:** Foto _close-up_ botol kopi kaca bening dengan es batu, biji kopi sangrai, dan nuansa cahaya pagi yang hangat.
    - **Headline:** _"Ketenangan dalam Setiap Tegukan."_
    - **Sub-headline:** _"Kopi botol artisan yang diseduh perlahan dari biji kopi pilihan Nusantara untuk menemani ritme harimu."_
    - **CTA Button:** `Jelajahi Koleksi Kopi` (mengarah ke `/products`) & `Tentang Nismara` (mengarah ke `/about`).
2.  **Brand Highlight (Intro Singkat):**
    - Kutipan singkat tentang filosofi _slow-brewed bottled coffee_ dengan 3 pilar keunggulan: _100% Biji Kopi Pilihan_, _Tanpa Pengawet Buatan_, dan _Segar Setiap Hari_.
3.  **Featured Products (Produk Unggulan):**
    - Menampilkan 3 produk terlaris dalam bentuk _grid_ 3 kolom dengan tombol _"Lihat Detail"_ atau _"Pesan Demo"_.
4.  **Testimonial / Quote Section:**
    - Ulasan singkat dari pelanggan _mock_ dengan latar belakang warna _Deep Forest_ (`#546652`) dan teks putih/emas.

---

### Menu 2: About Us (`src/pages/about.astro`)

Halaman ini disusun secara editorial untuk menceritakan identitas **NISMARA** secara mendalam sesuai kebutuhan Anda.

1.  **Header Halaman:** Judul _"Mengenal NISMARA"_ dengan subjudul _"Harmoni Rasa, Alam, dan Ketenangan"_.
2.  **Penjelasan Nama ("NISMARA"):**
    - **Konten Mock:** _"Nama **NISMARA** terinspirasi dari kosakata klasik Nusantara yang bermakna 'ketenangan' dan 'kedamaian batin'. Di tengah hiruk-pikuk aktivitas modern yang serba cepat, kami percaya bahwa secangkir kopi bukan sekadar penambah energi, melainkan jeda sejenak untuk kembali selaras dengan diri sendiri."_
3.  **Filosofi Logo (Bunga Teratai Sage & Emas):**
    - Menampilkan gambar logo ukuran besar di sisi kiri, dan penjelasan elemen di sisi kanan:
    - **Bunga Teratai (Lotus):** Melambangkan kemurnian, ketenangan, dan pertumbuhan yang harmonis—seperti proses ekstraksi kopi yang membutuhkan kesabaran untuk menghasilkan rasa yang jernih dan seimbang.
    - **Warna Hijau Sage (`#8DA089`):** Merepresentasikan kesegaran bahan alami, keberlanjutan, serta kedekatan dengan alam tempat biji kopi tumbuh.
    - **Aksen Emas (`#D8B76E`):** Melambangkan kualitas premium, kehangatan, dan standar tinggi dalam setiap botol yang kami sajikan.
4.  **Tujuan Dibuatnya Website:**
    - **Konten Mock:** _"Website ini dirancang sebagai jendela digital resmi NISMARA untuk memudahkan penikmat kopi dalam mengenal ragam varian kopi botol kami, memahami proses di balik setiap seduhan, serta melakukan pemesanan secara praktis langsung dari dapur produksi kami."_
5.  **Tagline, Visi, dan Misi:**
    - **Tagline:** _"Brewed in Serenity, Crafted for Your Day."_ (Diseduh dalam Ketenangan, Dirancang untuk Harimu).
    - **Visi:** Menjadi merek kopi botol artisan terdepan yang menghadirkan pengalaman minum kopi berkualitas tinggi dengan sentuhan ketenangan dan keaslian rasa Nusantara.
    - **Misi:**
      1. Mengolah biji kopi lokal pilihan melalui proses penyeduhan presisi untuk menjaga karakter rasa alami.
      2. Menghadirkan kemasan botol yang praktis, higienis, dan ramah lingkungan tanpa bahan pengawet.
      3. Memberikan pelayanan yang hangat dan transparan bagi setiap pelanggan melalui platform digital yang mudah diakses.

---

### Menu 3: Product (`src/pages/products.astro`)

Menampilkan katalog produk kopi botol dengan filter kategori sederhana (menggunakan JavaScript vanilla ringan di Astro).

- **Filter Kategori (Mock):** `Semua Produk`, `Signature Milk Coffee`, `Black & Cold Brew`, `Bundling Hampers`.
- **Data Mock Produk (6 Varian):**

| No  | Nama Produk                       | Kategori              | Ukuran  | Harga (Mock) | Deskripsi & Tasting Notes                                                                                                                       |
| :-- | :-------------------------------- | :-------------------- | :------ | :----------- | :---------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **Nismara Aren Serenity**         | Signature Milk Coffee | 250 ml  | Rp 24.000    | Perpaduan _espresso_ Arabika-Robusta dengan susu segar dan gula aren organik pilihan. _Notes: Palm Sugar, Creamy, Smooth._                      |
| 2   | **Golden Lotus Cold Brew**        | Black & Cold Brew     | 250 ml  | Rp 26.000    | Diseduh dingin selama 16 jam menggunakan biji Arabika Gayo. Tingkat keasaman rendah dengan aroma floral. _Notes: Jasmine, Honey, Clean Finish._ |
| 3   | **Sage Matcha Espresso**          | Signature Milk Coffee | 250 ml  | Rp 28.000    | Harmoni unik antara _ceremonial matcha_ Jepang, susu segar, dan _shot_ espresso lembut. _Notes: Earthy, Umami, Velvety._                        |
| 4   | **Nismara Classic Black**         | Black & Cold Brew     | 250 ml  | Rp 20.000    | Kopi hitam murni dari biji Arabika Jawa Barat tanpa gula. Cocok untuk penikmat karakter kopi asli. _Notes: Dark Chocolate, Nutty, Bold._        |
| 5   | **Caramel Kintamani Latte**       | Signature Milk Coffee | 250 ml  | Rp 27.000    | Menggunakan biji Kintamani Bali yang dipadukan dengan saus karamel buatan sendiri. _Notes: Citrus Hint, Sweet Caramel, Silky._                  |
| 6   | **Nismara Family Pack (1 Liter)** | Bundling Hampers      | 1000 ml | Rp 85.000    | Kemasan botol besar untuk dinikmati bersama keluarga di rumah (tersedia varian Aren Serenity & Classic Black).                                  |

_(Catatan Demo: Setiap kartu produk dilengkapi tombol **"Detail & Pesan"** yang memunculkan pop-up modal berisi komposisi lengkap, saran penyimpanan di kulkas maksimal 5 hari, dan tombol simulasi "Tambah ke Keranjang")._

---

### Menu 4: Contact Us (`src/pages/contact.astro`)

Halaman informasi kontak lengkap dengan tata letak dua kolom (Informasi Kontak di kiri, Formulir Pesan Demo & Peta Lokasi di kanan).

1.  **Informasi Kontak Mock:**
    - **Alamat Fisik (Roastery & Kitchen):** Jl. Teratai Indah No. 42, Kebayoran Baru, Jakarta Selatan, DKI Jakarta 12110.
    - **Jam Operasional:** Senin – Sabtu, Pukul 08.00 – 18.00 WIB.
    - **Email Resmi:** `halo@nismaracoffee.id`
    - **Nomor Mobile / WhatsApp:** `+62 812-3456-7890`
    - **Media Sosial:**
      - **Instagram:** `@nismaracoffee.id`
      - **Facebook:** `Nismara Coffee Roastery`
      - **TikTok:** `@nismaracoffee`
2.  **Formulir Kirim Pesan (Simulasi Demo):**
    - Input: Nama Lengkap, Email, Subjek (Pertanyaan Produk / Kemitraan / Acara), dan Pesan.
    - Tombol `Kirim Pesan` akan memicu notifikasi _alert/toast_ sukses secara lokal (tanpa mengirim ke server).
3.  **Peta Lokasi:** _Embed_ Google Maps statis atau gambar ilustrasi peta area Jakarta Selatan.

---

## 4. Contoh Struktur File `src/data/mockData.js`

File ini disiapkan agar seluruh konten dapat dikelola di satu tempat:

```javascript
export const brandInfo = {
  name: "NISMARA",
  tagline: "Brewed in Serenity, Crafted for Your Day.",
  established: "2026",
  meaning:
    "Berasal dari kata klasik yang berarti ketenangan dan kedamaian batin.",
  logoPhilosophy: [
    {
      element: "Bunga Teratai",
      description:
        "Simbol kemurnian, ketenangan, dan proses ekstraksi kopi yang penuh kesabaran.",
    },
    {
      element: "Hijau Sage (#8DA089)",
      description:
        "Mencerminkan kesegaran bahan alami dan harmoni dengan alam.",
    },
    {
      element: "Emas Hangat (#D8B76E)",
      description:
        "Melambangkan kualitas premium dan kehangatan dalam setiap sajian.",
    },
  ],
  vision:
    "Menjadi merek kopi botol artisan terdepan yang menghadirkan pengalaman minum kopi berkualitas tinggi dengan sentuhan ketenangan dan keaslian rasa Nusantara.",
  missions: [
    "Mengolah biji kopi lokal pilihan melalui proses penyeduhan presisi untuk menjaga karakter rasa alami.",
    "Menghadirkan kemasan botol yang praktis, higienis, dan ramah lingkungan tanpa bahan pengawet.",
    "Memberikan pelayanan yang hangat dan transparan bagi setiap pelanggan.",
  ],
};

export const products = [
  {
    id: "nismara-aren",
    name: "Nismara Aren Serenity",
    category: "Signature Milk Coffee",
    volume: "250 ml",
    price: 24000,
    isFeatured: true,
    notes: "Palm Sugar, Creamy, Smooth",
    description:
      "Perpaduan espresso Arabika-Robusta dengan susu segar dan gula aren organik pilihan.",
    shelfLife: "Simpan di kulkas (suhu 4°C), baik dikonsumsi dalam 5 hari.",
    image: "/images/products/aren-serenity.jpg",
  },
  {
    id: "golden-cold-brew",
    name: "Golden Lotus Cold Brew",
    category: "Black & Cold Brew",
    volume: "250 ml",
    price: 26000,
    isFeatured: true,
    notes: "Jasmine, Honey, Clean Finish",
    description:
      "Diseduh dingin selama 16 jam menggunakan biji Arabika Gayo dengan aroma floral yang lembut.",
    shelfLife: "Simpan di kulkas (suhu 4°C), baik dikonsumsi dalam 7 hari.",
    image: "/images/products/golden-cold-brew.jpg",
  },
  {
    id: "sage-matcha",
    name: "Sage Matcha Espresso",
    category: "Signature Milk Coffee",
    volume: "250 ml",
    price: 28000,
    isFeatured: true,
    notes: "Earthy, Umami, Velvety",
    description:
      "Harmoni unik antara ceremonial matcha Jepang, susu segar, dan shot espresso lembut.",
    shelfLife: "Simpan di kulkas (suhu 4°C), baik dikonsumsi dalam 4 hari.",
    image: "/images/products/sage-matcha.jpg",
  },
  {
    id: "classic-black",
    name: "Nismara Classic Black",
    category: "Black & Cold Brew",
    volume: "250 ml",
    price: 20000,
    isFeatured: false,
    notes: "Dark Chocolate, Nutty, Bold",
    description:
      "Kopi hitam murni dari biji Arabika Jawa Barat tanpa gula untuk penikmat karakter kopi asli.",
    shelfLife: "Simpan di kulkas (suhu 4°C), baik dikonsumsi dalam 7 hari.",
    image: "/images/products/classic-black.jpg",
  },
];

export const contactInfo = {
  address:
    "Jl. Teratai Indah No. 42, Kebayoran Baru, Jakarta Selatan, DKI Jakarta 12110",
  hours: "Senin – Sabtu, 08.00 – 18.00 WIB",
  email: "halo@nismaracoffee.id",
  phone: "+62 812-3456-7890",
  socials: [
    { platform: "Instagram", handle: "@nismaracoffee.id", url: "#" },
    { platform: "Facebook", handle: "Nismara Coffee Roastery", url: "#" },
    { platform: "TikTok", handle: "@nismaracoffee", url: "#" },
  ],
};
```

---

## 5. Tahapan Eksekusi Pembuatan Demo

1.  **Inisialisasi Proyek:** Jalankan `npm create astro@latest` dan tambahkan integrasi Tailwind dengan `npx astro add tailwind`.
2.  **Konfigurasi Tema:** Daftarkan palet warna NISMARA (`sage`, `forest`, `gold`, `alabaster`) dan font Google (`Cormorant Garamond` & `Plus Jakarta Sans`) ke dalam `tailwind.config.mjs`.
3.  **Pembuatan Komponen Dasar:** Bangun `MainLayout.astro`, `Navbar.astro` (dengan _mobile menu toggle_), dan `Footer.astro`.
4.  **Implementasi Halaman:** Buat keempat halaman (`index.astro`, `about.astro`, `products.astro`, `contact.astro`) yang mengambil data dari `mockData.js`.
5.  **Interaktivitas Demo:** Tambahkan skrip ringan untuk filter kategori produk, modal detail produk, dan simulasi notifikasi saat tombol _"Tambah ke Keranjang"_ atau _"Kirim Pesan"_ diklik.
