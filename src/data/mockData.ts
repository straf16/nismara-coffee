export type ProductCategory =
  | 'Signature Milk Coffee'
  | 'Black & Cold Brew'
  | 'Bundling Hampers';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  volume: string;
  price: number;
  isFeatured: boolean;
  isBestSeller: boolean;
  notes: string[];
  origin: string;
  composition: string[];
  description: string;
  shelfLife: string;
  servingSuggestion: string;
  image: string;
  imageAlt: string;
}

export interface LogoPhilosophyItem {
  number: string;
  element: string;
  swatchHex?: string;
  description: string;
}

export interface BrandPillar {
  number: string;
  title: string;
  description: string;
}

export interface SocialLink {
  platform: string;
  handle: string;
  url: string;
}

export const navigationLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Product', href: '/products' },
  { label: 'Contact Us', href: '/contact' },
] as const;

export const brandInfo = {
  name: 'NISMARA',
  fullName: 'NISMARA Coffee',
  tagline: 'Brewed in Serenity, Crafted for Your Day.',
  taglineId: 'Diseduh dalam Ketenangan, Dirancang untuk Harimu.',
  established: '2026',
  heroHeadline: 'Ketenangan dalam Setiap Tegukan.',
  heroSubheadline:
    'Kopi botol artisan yang diseduh perlahan dari biji kopi pilihan Nusantara untuk menemani ritme harimu.',
  meaning:
    'Nama NISMARA terinspirasi dari kosakata klasik Nusantara yang bermakna ketenangan dan kedamaian batin. Di tengah hiruk-pikuk aktivitas modern yang serba cepat, kami percaya bahwa secangkir kopi bukan sekadar penambah energi, melainkan jeda sejenak untuk kembali selaras dengan diri sendiri.',
  websitePurpose:
    'Website ini dirancang sebagai jendela digital resmi NISMARA untuk memudahkan penikmat kopi dalam mengenal ragam varian kopi botol kami, memahami proses di balik setiap seduhan, serta melakukan pemesanan secara praktis langsung dari dapur produksi kami.',
  pillars: [
    {
      number: '01',
      title: '100% Biji Kopi Pilihan',
      description:
        'Menggunakan biji kopi pilihan asal Gayo, Jawa Barat, dan Kintamani Bali yang disangrai dalam batch kecil agar karakter rasa aslinya terjaga.',
    },
    {
      number: '02',
      title: 'Tanpa Pengawet Buatan',
      description:
        'Seluruh varian diracik dari espresso, seduhan dingin, susu segar, dan gula aren organik tanpa tambahan pengawet maupun perisa sintetis.',
    },
    {
      number: '03',
      title: 'Segar Setiap Hari',
      description:
        'Diseduh dan dikemas langsung di dapur produksi kami dalam botol kaca tertutup rapat agar kesegaran rasa tetap utuh hingga ke tangan Anda.',
    },
  ] satisfies BrandPillar[],
  logoPhilosophy: [
    {
      number: '01',
      element: 'Bunga Teratai (Lotus)',
      description:
        'Melambangkan kemurnian, ketenangan, dan pertumbuhan yang harmonis, seperti proses ekstraksi kopi yang membutuhkan kesabaran untuk menghasilkan rasa yang jernih dan seimbang.',
    },
    {
      number: '02',
      element: 'Warna Hijau Sage (#8DA089)',
      swatchHex: '#8DA089',
      description:
        'Merepresentasikan kesegaran bahan alami, keberlanjutan, serta kedekatan dengan alam tempat biji kopi tumbuh.',
    },
    {
      number: '03',
      element: 'Aksen Emas (#D8B76E)',
      swatchHex: '#D8B76E',
      description:
        'Melambangkan kualitas premium, kehangatan, dan standar tinggi dalam setiap botol yang kami sajikan.',
    },
  ] satisfies LogoPhilosophyItem[],
  vision:
    'Menjadi merek kopi botol artisan terdepan yang menghadirkan pengalaman minum kopi berkualitas tinggi dengan sentuhan ketenangan dan keaslian rasa Nusantara.',
  missions: [
    'Mengolah biji kopi lokal pilihan melalui proses penyeduhan presisi untuk menjaga karakter rasa alami.',
    'Menghadirkan kemasan botol yang praktis, higienis, dan ramah lingkungan tanpa bahan pengawet.',
    'Memberikan pelayanan yang hangat dan transparan bagi setiap pelanggan melalui platform digital yang mudah diakses.',
  ],
};

export const productCategories: readonly ('Semua Produk' | ProductCategory)[] = [
  'Semua Produk',
  'Signature Milk Coffee',
  'Black & Cold Brew',
  'Bundling Hampers',
];

export const products: Product[] = [
  {
    id: 'nismara-aren',
    name: 'Nismara Aren Serenity',
    category: 'Signature Milk Coffee',
    volume: '250 ml',
    price: 24000,
    isFeatured: true,
    isBestSeller: true,
    notes: ['Palm Sugar', 'Creamy', 'Smooth'],
    origin: 'Blend Arabika & Robusta Nusantara',
    composition: [
      'Double shot espresso Arabika-Robusta',
      'Susu sapi segar pasteurisasi',
      'Sirup gula aren organik pilihan',
    ],
    description:
      'Perpaduan espresso Arabika-Robusta dengan susu segar dan gula aren organik pilihan yang lembut dan seimbang.',
    shelfLife: 'Simpan di kulkas (suhu 4°C), baik dikonsumsi dalam 5 hari.',
    servingSuggestion: 'Kocok perlahan sebelum diminum dan sajikan dengan es batu.',
    image: '/images/products/aren-serenity.jpg',
    imageAlt: 'Botol kaca bening 250 ml berisi Nismara Aren Serenity dengan pusaran gula aren dan susu segar',
  },
  {
    id: 'golden-cold-brew',
    name: 'Golden Lotus Cold Brew',
    category: 'Black & Cold Brew',
    volume: '250 ml',
    price: 26000,
    isFeatured: true,
    isBestSeller: true,
    notes: ['Jasmine', 'Honey', 'Clean Finish'],
    origin: 'Single Origin Arabika Gayo, Aceh',
    composition: [
      'Ekstraksi dingin 16 jam biji Arabika Gayo',
      'Air mineral tersaring',
      'Tanpa tambahan gula maupun susu',
    ],
    description:
      'Diseduh dingin selama 16 jam menggunakan biji Arabika Gayo. Tingkat keasaman rendah dengan aroma floral yang jernih.',
    shelfLife: 'Simpan di kulkas (suhu 4°C), baik dikonsumsi dalam 7 hari.',
    servingSuggestion: 'Nikmati langsung dalam keadaan dingin atau tambahkan dua hingga tiga bongkah es batu.',
    image: '/images/products/golden-cold-brew.jpg',
    imageAlt: 'Botol kaca bening 250 ml berisi Golden Lotus Cold Brew berwarna cokelat keemasan bening',
  },
  {
    id: 'sage-matcha',
    name: 'Sage Matcha Espresso',
    category: 'Signature Milk Coffee',
    volume: '250 ml',
    price: 28000,
    isFeatured: true,
    isBestSeller: false,
    notes: ['Earthy', 'Umami', 'Velvety'],
    origin: 'Ceremonial Matcha Jepang & Arabika Nusantara',
    composition: [
      'Bubuk ceremonial matcha Jepang',
      'Susu segar pasteurisasi',
      'Single shot espresso lembut',
      'Sedikit pemanis tebu alami',
    ],
    description:
      'Harmoni antara ceremonial matcha Jepang, susu segar, dan shot espresso lembut dengan tekstur halus.',
    shelfLife: 'Simpan di kulkas (suhu 4°C), baik dikonsumsi dalam 4 hari.',
    servingSuggestion: 'Kocok merata agar lapisan matcha dan espresso menyatu sebelum dituang ke gelas berisi es.',
    image: '/images/products/sage-matcha.jpg',
    imageAlt: 'Botol kaca bening 250 ml berisi Sage Matcha Espresso dengan lapisan hijau matcha, susu, dan espresso',
  },
  {
    id: 'classic-black',
    name: 'Nismara Classic Black',
    category: 'Black & Cold Brew',
    volume: '250 ml',
    price: 20000,
    isFeatured: false,
    isBestSeller: false,
    notes: ['Dark Chocolate', 'Nutty', 'Bold'],
    origin: 'Arabika Jawa Barat',
    composition: [
      'Ekstraksi murni biji Arabika Jawa Barat',
      'Air mineral tersaring',
      '0% gula tambahan',
    ],
    description:
      'Kopi hitam murni dari biji Arabika Jawa Barat tanpa gula. Cocok untuk penikmat karakter kopi asli yang tegas.',
    shelfLife: 'Simpan di kulkas (suhu 4°C), baik dikonsumsi dalam 7 hari.',
    servingSuggestion: 'Sajikan dingin dengan es batu atau hangatkan perlahan dengan metode bain-marie.',
    image: '/images/products/classic-black.jpg',
    imageAlt: 'Botol kaca bening 250 ml berisi kopi hitam pekat Nismara Classic Black',
  },
  {
    id: 'caramel-kintamani',
    name: 'Caramel Kintamani Latte',
    category: 'Signature Milk Coffee',
    volume: '250 ml',
    price: 27000,
    isFeatured: false,
    isBestSeller: false,
    notes: ['Citrus Hint', 'Sweet Caramel', 'Silky'],
    origin: 'Arabika Kintamani, Bali',
    composition: [
      'Espresso biji Arabika Kintamani Bali',
      'Susu segar pasteurisasi',
      'Saus karamel buatan dapur NISMARA',
    ],
    description:
      'Menggunakan biji Kintamani Bali dengan sentuhan sitrus lembut yang dipadukan bersama saus karamel buatan sendiri.',
    shelfLife: 'Simpan di kulkas (suhu 4°C), baik dikonsumsi dalam 5 hari.',
    servingSuggestion: 'Kocok perlahan dan tuang di atas es batu agar rasa karamel dan sitrus terbuka seimbang.',
    image: '/images/products/caramel-kintamani.jpg',
    imageAlt: 'Botol kaca bening 250 ml berisi Caramel Kintamani Latte berwarna cokelat karamel lembut',
  },
  {
    id: 'family-pack',
    name: 'Nismara Family Pack (1 Liter)',
    category: 'Bundling Hampers',
    volume: '1000 ml',
    price: 85000,
    isFeatured: false,
    isBestSeller: true,
    notes: ['Shareable', 'Aren Serenity / Classic Black', '4-5 Sajian'],
    origin: 'Pilihan Blend Nusantara & Arabika Jawa Barat',
    composition: [
      'Kemasan botol kaca 1000 ml (4 hingga 5 porsi)',
      'Tersedia pilihan varian Aren Serenity atau Classic Black',
      'Diseduh segar pada hari pengiriman',
    ],
    description:
      'Kemasan botol besar untuk dinikmati bersama keluarga di rumah atau rekan kerja, tersedia varian Aren Serenity dan Classic Black.',
    shelfLife: 'Simpan di kulkas (suhu 4°C), baik dikonsumsi dalam 5 hari setelah tutup dibuka.',
    servingSuggestion: 'Tuang sekitar 200 ml ke gelas berisi es batu untuk setiap sajian.',
    image: '/images/products/family-pack.jpg',
    imageAlt: 'Dua botol kaca besar 1 liter Nismara Family Pack berisi varian susu aren dan kopi hitam',
  },
];

export const contactInfo = {
  roasteryName: 'NISMARA Roastery & Kitchen',
  address:
    'Jl. Teratai Indah No. 42, Kebayoran Baru, Jakarta Selatan, DKI Jakarta 12110',
  hours: 'Senin - Sabtu, Pukul 08.00 - 18.00 WIB',
  email: 'halo@nismaracoffee.id',
  phone: '+62 812-3456-7890',
  whatsappHref: 'https://wa.me/6281234567890?text=Halo%20NISMARA%20Coffee%2C%20saya%20ingin%20bertanya%20mengenai%20kopi%20botol%20NISMARA.',
  mapsHref: 'https://maps.google.com/?q=Kebayoran+Baru,+Jakarta+Selatan',
  socials: [
    {
      platform: 'Instagram',
      handle: '@nismaracoffee.id',
      url: 'https://instagram.com/nismaracoffee.id',
    },
    {
      platform: 'Facebook',
      handle: 'Nismara Coffee Roastery',
      url: 'https://facebook.com/nismaracoffeeroastery',
    },
    {
      platform: 'TikTok',
      handle: '@nismaracoffee',
      url: 'https://tiktok.com/@nismaracoffee',
    },
  ] satisfies SocialLink[],
  demoNotice:
    'Website ini merupakan prototipe demo e-commerce NISMARA Coffee. Alamat, nomor kontak, keranjang, dan pengiriman pesan bersifat simulasi lokal tanpa server.',
};

export function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString('id-ID')}`;
}
