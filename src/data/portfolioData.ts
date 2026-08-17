import { Project, SkillCategory, TimelineItem } from '../types';

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'web-1',
    title: 'WiFi Channel Monitor & Network Analyzer',
    subtitle: 'Full-Stack Network Utility',
    category: 'web_app',
    subCategory: 'System & Network Utility',
    description: 'Aplikasi pemantau jaringan WiFi dan analisis channel untuk mengoptimalkan koneksi internet, mendeteksi interferensi channel, serta melakukan ARP device scanning pada jaringan lokal.',
    fullDescription: 'WiFi Channel Monitor & Network Analyzer dirancang untuk mendeteksi jaringan di sekitar, menganalisis interferensi saluran, dan memetakan perangkat yang terhubung dalam jaringan lokal menggunakan scan ARP. Berguna bagi teknisi jaringan maupun pengguna untuk mengoptimalkan performa sinyal Wi-Fi.',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80'
    ],
    tags: ['Flutter', 'Dart', 'Python', 'FastAPI', 'Uvicorn', 'netsh', 'Network Analysis'],
    year: '2026',
    client: 'Proyek Mandiri',
    role: 'Creator & Full-Stack Developer',
    featured: true,
    features: [
      'Pemindaian saluran Wi-Fi secara berkala untuk mendeteksi interferensi',
      'ARP Scanning untuk mendeteksi perangkat aktif di jaringan lokal',
      'Grafik kekuatan sinyal Wi-Fi interaktif berbasis Flutter',
      'Dukungan utilitas jaringan tingkat sistem operasi (netsh)'
    ],
    challenge: 'Mengakses data mentah jaringan tingkat sistem operasi Windows/Linux secara aman tanpa hak akses root/administrator yang berlebihan.',
    solution: 'Membuat backend FastAPI kecil yang membungkus pemanggilan utilitas jaringan internal seperti netsh dan arp -a, lalu mem-parsing output string-nya menjadi JSON terstruktur untuk dikonsumsi frontend Flutter.',
    results: [
      'Mengurangi waktu pemecahan masalah interferensi Wi-Fi hingga 50%',
      'Berhasil melakukan pemindaian perangkat secara lokal dalam waktu kurang dari 2 detik'
    ]
  },
  {
    id: 'web-2',
    title: 'Warunk Kopi Azhars / Dazhars Marketplace',
    subtitle: 'E-Commerce Platform & Management System',
    category: 'web_app',
    subCategory: 'E-Commerce & POS',
    description: 'Platform marketplace dan sistem e-commerce komprehensif yang dirancang dengan arsitektur monorepo modular untuk manajemen produk, transaksi, dan pengalaman pengguna yang mulus.',
    fullDescription: 'Proyek e-commerce terintegrasi yang mencakup katalog produk digital, manajemen pesanan, kasir (POS), dan laporan penjualan harian untuk kedai kopi dan UMKM. Dirancang menggunakan prinsip monorepo untuk mempercepat sinkronisasi kode frontend dan backend.',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80'
    ],
    tags: ['Flutter', 'Node.js', 'Python', 'PostgreSQL', 'Monorepo', 'REST APIs', 'JWT'],
    year: '2025',
    client: 'Warunk Kopi Azhars',
    role: 'Full-Stack Developer',
    featured: true,
    features: [
      'Katalog produk kopi dan makanan interaktif',
      'Manajemen keranjang belanja dan kalkulasi diskon otomatis',
      'Dashboard administrasi toko untuk mengelola stok barang',
      'Laporan transaksi penjualan harian/bulanan terstruktur'
    ],
    challenge: 'Menjaga performa sinkronisasi stok produk secara real-time saat terjadi lonjakan pesanan dari beberapa kasir sekaligus.',
    solution: 'Menerapkan database relasional dengan transaction locking yang aman serta integrasi RESTful API teroptimasi untuk manajemen inventaris.',
    results: [
      'Meminimalisir kesalahan pencatatan inventaris hingga 0%',
      'Mempercepat proses transaksi pelanggan di kasir hingga kurang dari 3 detik'
    ]
  },
  {
    id: 'web-3',
    title: 'WMS-FMCG (Warehouse Management System)',
    subtitle: 'Warehouse & Inventory Management System',
    category: 'web_app',
    subCategory: 'Enterprise Logistics',
    description: 'Sistem manajemen gudang berbasis web untuk sektor FMCG guna mengoptimalkan pencatatan inventaris, keluar-masuk barang, dan pelaporan stok secara akurat.',
    fullDescription: 'WMS-FMCG membantu distributor dan pemilik gudang melacak persediaan produk konsumen cepat saji (FMCG). Mendukung pencatatan batch produksi, tanggal kedaluwarsa, lokasi rak penyimpanan, dan pencetakan surat jalan.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80'
    ],
    tags: ['JavaScript', 'Node.js', 'Express', 'MySQL', 'HTML5', 'CSS3', 'Relational DB'],
    year: '2025',
    client: 'Distributor FMCG',
    role: 'Backend & Database Developer',
    featured: true,
    features: [
      'Pelacakan keluar masuk barang gudang secara real-time',
      'Sistem peringatan otomatis untuk produk yang mendekati tanggal kedaluwarsa (expiry alert)',
      'Pencetakan manifest pengiriman dan surat jalan secara otomatis',
      'Pencarian barang berdasarkan kode batch dan barcode'
    ],
    challenge: 'Menghindari duplikasi pencatatan stok saat beberapa operator gudang melakukan scan masuk/keluar secara bersamaan.',
    solution: 'Menggunakan isolasi transaksi tingkat database (serializable transactions) di MySQL dan antrean pemrosesan di sisi backend Node.js.',
    results: [
      'Meningkatkan akurasi stok fisik vs sistem hingga 99.8%',
      'Memangkas waktu audit persediaan bulanan dari 2 hari menjadi 3 jam saja'
    ]
  },
  {
    id: 'design-1',
    title: 'YouTube & Social Media Content Strategy',
    subtitle: 'Creative Multimedia & Video Production',
    category: 'graphic_design',
    subCategory: 'Content Creation & Branding',
    description: 'Strategi konten, produksi video, dan manajemen aset grafis untuk channel YouTube @KangOjolCilacap dan jejaring sosial personal.',
    fullDescription: 'Menggabungkan keahlian kreatif multimedia dengan pemrograman. Proyek ini mencakup editing video, pengolahan audio, pembuatan thumbnail berkualitas tinggi, serta optimalisasi algoritma pencarian (SEO YouTube) untuk meningkatkan jangkauan penonton secara organik.',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=80'
    ],
    tags: ['Video Editing', 'Audio Processing', 'Graphic Design', 'YouTube SEO', 'CapCut', 'Audacity', 'Photoshop'],
    year: '2026',
    client: 'Channel @KangOjolCilacap',
    role: 'Creative Producer & Editor',
    featured: true,
    colorPalette: [
      { hex: '#FF0000', name: 'YouTube Red' },
      { hex: '#000000', name: 'Deep Carbon Void' },
      { hex: '#FFFFFF', name: 'Pure Chalk White' },
      { hex: '#10B981', name: 'Ojol Green' }
    ],
    typography: ['Impact (Thumbnails)', 'Inter (Subtitles)', 'Plus Jakarta Sans (Overlays)'],
    deliverables: ['Video Vlog & Dokumenter Pendek', 'Desain Thumbnail Kustom Click-Through Rate Tinggi', 'Template Postingan Instagram & TikTok', 'Visual Banner Channel YouTube'],
    designToolbox: ['CapCut', 'Audacity', 'Photoshop', 'Canva'],
    challenge: 'Mempertahankan konsistensi produksi konten berkualitas tinggi di sela-sela jadwal troubleshooting sistem dan pengembangan kode.',
    solution: 'Membuat template aset video (intro, lower thirds, transisi) di editor video serta merancang alur kerja perekaman video semi-terstruktur.',
    results: [
      'Meningkatkan keterlibatan penonton organik secara berkelanjutan',
      'Meningkatkan klik thumbnail sebesar 15% melalui penerapan desain visual kontras tinggi'
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Pengembangan Aplikasi & Jaringan',
    type: 'dev',
    skills: [
      { name: 'Flutter & Dart', level: 90, iconName: 'Code', description: 'Pengembangan aplikasi lintas platform (Desktop, Mobile, Web) dengan manajemen state modern.', experience: '3 tahun' },
      { name: 'Python & FastAPI', level: 85, iconName: 'Server', description: 'Membangun REST API berkecepatan tinggi, integrasi database, dan utilitas sistem operasi.', experience: '3 tahun' },
      { name: 'JavaScript / TypeScript', level: 83, iconName: 'FileCode', description: 'Pengembangan logika web frontend, backend Node.js / Express, dan REST API.', experience: '4 tahun' },
      { name: 'SQL & Databases (PostgreSQL / MySQL)', level: 86, iconName: 'Cpu', description: 'Desain skema relasional, optimasi query, Docker containerization, dan pemeliharaan database.', experience: '5 tahun' },
      { name: 'IT Jaringan & Server Maintenance', level: 92, iconName: 'Globe', description: 'IT Networking, troubleshooting hardware & software, administrasi sistem Windows/Linux.', experience: '10+ tahun' },
      { name: 'Git & GitHub Workflow', level: 88, iconName: 'GitBranch', description: 'Penyimpanan kode versi aman, branching strategy, kolaborasi, dan pengelolaan repository.', experience: '4 tahun' }
    ]
  },
  {
    title: 'Operasional Bisnis & Multimedia Kreatif',
    type: 'design',
    skills: [
      { name: 'Video & Audio Editing', level: 88, iconName: 'Image', description: 'Editing video vlog, sinkronisasi audio, pembersihan noise (CapCut, Audacity).', experience: '3 tahun' },
      { name: 'Desain Grafis & UI/UX', level: 80, iconName: 'PenTool', description: 'Pembuatan thumbnail YouTube, layout brosur marketing, sketsa wireframe UI (Figma, Photoshop).', experience: '4 tahun' },
      { name: 'Administrasi Data & Perkantoran', level: 90, iconName: 'Layout', description: 'Entry data faktur penjualan, rekonsiliasi keuangan, penagihan piutang, dan audit pendapatan.', experience: '8 tahun' },
      { name: 'Sales & Upselling Layanan', level: 86, iconName: 'Type', description: 'Upselling layanan koneksi FTTH internet, negosiasi konsumen, dan komunikasi stakeholder.', experience: '3 tahun' },
      { name: 'AI-Assisted Workflow', level: 92, iconName: 'Printer', description: 'Prompt Engineering tingkat lanjut untuk debugging kode, desain arsitektur, dan optimasi konten.', experience: '2 tahun' }
    ]
  }
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: 't-1',
    period: 'Jul 2025 - Sekarang',
    role: 'Account Executive / Direct Sales Supervisor',
    company: 'My Republic Cilacap',
    location: 'Cilacap, Indonesia',
    type: 'work',
    description: 'Mengelola hubungan pelanggan, mempromosikan dan menjual layanan internet broadband berbasis fiber optik (FTTH), serta mengarahkan taktik pemasaran penjualan langsung.',
    achievements: [
      'Berhasil meningkatkan upselling layanan internet fiber di wilayah Cilacap',
      'Menggabungkan keahlian komunikasi persuasif dengan pemahaman teknis spesifikasi internet untuk kepuasan pelanggan'
    ],
    skills: ['Sales', 'Communication', 'Customer Service', 'Network Knowledge']
  },
  {
    id: 't-2',
    period: 'Nov 2024 - Apr 2025',
    role: 'Field Officer – Collection Recovery',
    company: 'PT. Sinar Mentari Makmur',
    location: 'Cilacap, Indonesia',
    type: 'work',
    description: 'Mengelola penagihan piutang usaha yang jatuh tempo secara langsung di lapangan serta merancang strategi pendekatan debitur yang persuasif dan tertib administrasi.',
    achievements: [
      'Meningkatkan rasio collection recovery melalui metode penagihan persuasif yang efektif',
      'Menyelesaikan perselisihan piutang secara damai dengan hasil win-win bagi perusahaan dan debitur'
    ],
    skills: ['Negotiation', 'Finance Operations', 'Problem Solving', 'Administration']
  },
  {
    id: 't-3',
    period: 'Jul 2016 – Jul 2024',
    role: 'IT Supervisor / Income Auditor / Account Receivable',
    company: 'Hotel Dafam Cilacap',
    location: 'Cilacap, Indonesia',
    type: 'work',
    description: 'Bertanggung jawab atas pengelolaan infrastruktur jaringan IT, pemeliharaan software/hardware, audit pendapatan operasional harian hotel, serta pengelolaan piutang usaha.',
    achievements: [
      'Memastikan kestabilan jaringan internet dan sistem manajemen hotel (PMS) selama 8 tahun masa kerja',
      'Melakukan audit keuangan bulanan secara akurat guna meminimalisir deviasi pendapatan',
      'Mengatasi masalah software & hardware IT hotel dengan cepat untuk mendukung operasional 24/7'
    ],
    skills: ['IT Networking', 'Hardware Troubleshooting', 'System Admin', 'Financial Auditing', 'MySQL']
  },
  {
    id: 't-4',
    period: 'Des 2013 – Mei 2015',
    role: 'Staff Administrasi Faktur',
    company: 'CV. Gemilang Abadi Cilacap',
    location: 'Cilacap, Indonesia',
    type: 'work',
    description: 'Mengelola administrasi pencatatan faktur penjualan barang, mengoordinasikan pengiriman dengan supplier, serta merekapitulasi data pembayaran.',
    achievements: [
      'Mengelola ratusan data transaksi faktur harian dengan tingkat akurasi 100%',
      'Meningkatkan efisiensi waktu pemrosesan dokumen faktur penjualan'
    ],
    skills: ['Invoice Administration', 'Data Entry', 'Supply Chain Coordination']
  },
  {
    id: 't-5',
    period: 'Apr 2007 – Nov 2013',
    role: 'Staff EDP (Electronic Data Processing)',
    company: 'Rita Pasaraya Cilacap',
    location: 'Cilacap, Indonesia',
    type: 'work',
    description: 'Melakukan entri data stok ritel, pemeliharaan basis data lokal, troubleshooting printer/kasir, dan konfigurasi jaringan toko.',
    achievements: [
      'Mendukung operasional ritel pasaraya dengan memastikan uptime sistem komputer kasir (POS)',
      'Mengelola basis data inventaris barang secara berkala'
    ],
    skills: ['Database Maintenance', 'POS Systems', 'Technical Support', 'Hardware/Software Setup']
  },
  {
    id: 't-6',
    period: '2002 - 2005',
    role: 'Siswa Teknik Listrik Pemakaian',
    company: 'SMK Negeri 2 Cilacap',
    location: 'Cilacap, Indonesia',
    type: 'education',
    description: 'Mempelajari instalasi penerangan listrik, instalasi tenaga listrik, sistem panel distribusi, gulung dinamo, serta keselamatan dan kesehatan kerja (K3) kelistrikan.',
    achievements: [
      'Lulus dengan predikat kompetensi praktik instalasi kelistrikan yang baik',
      'Memperoleh pemahaman kuat mengenai dasar-dasar kelistrikan industri dan rumah tinggal'
    ],
    skills: ['Electrical Installation', 'Power Systems', 'Industrial Control', 'Electrical Troubleshooting']
  }
];

export const PROFILE_INFO = {
  name: 'Fadli Santoso',
  title: 'Full-Stack & Systems Developer | AI-Assisted Workflow',
  tagline: 'Menggabungkan Keahlian IT Jaringan 10+ Tahun dengan Pengembangan Aplikasi Lintas Platform & Otomasi AI Workflow.',
  bio: 'Seorang pengembang perangkat lunak (Full-Stack & Systems Developer) dengan lebih dari 10 tahun pengalaman di bidang IT Networking, Troubleshooting, administrasi perkantoran, dan pengembangan aplikasi web/mobile. Saya mengadopsi alur kerja AI-Assisted Development menggunakan LLM untuk mempercepat delivery, debugging, dan penulisan kode berkualitas tinggi.',
  location: 'Surabaya, Indonesia (Tersedia untuk Pekerjaan Remot & Kontrak)',
  email: 'fadlisantoso@gmail.com',
  github: 'https://github.com/fadli87',
  linkedin: 'https://linkedin.com/in/fadli-santoso-70956066/',
  whatsapp: 'https://wa.me/628975905946',
  availableForWork: true,
  stats: [
    { label: 'Troubleshooting & IT Jaringan', value: '10+ Thn' },
    { label: 'Integrasi FastAPI & Node.js', value: '3+ Thn' },
    { label: 'Aplikasi Desktop/Web/Mobile', value: 'Flutter' },
    { label: 'Peningkatan Produktivitas', value: 'AI Workflow' }
  ]
};
