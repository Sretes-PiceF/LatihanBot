let internships = [
  // --- KATEGORI: TECHNOLOGY (Software & IT) ---
  {
    id: 1,
    title: "Software Engineer (Intern)",
    organization_id: 1, // Glints
    category: "Technology",
    description:
      "Bergabunglah dengan tim engineering kami untuk membangun platform karir terdepan di Asia. Anda akan bekerja langsung pada fitur produk inti.",
    location_type: "Onsite",
    stipend: null,
    // --- DATA BARU ---
    quota: 5,
    total_hired: 1, // 1 sudah masuk, sisa 4 slot
    total_applicants: 142, // Peminat tinggi
    // -----------------
    benefits: [
      "Mentoring Eksklusif",
      "Makan Siang Gratis",
      "Sertifikat Magang",
    ],
    responsibilities: [
      "Mengembangkan fitur baru menggunakan React dan Node.js",
      "Melakukan bug fixing dan optimasi performa aplikasi",
      "Berkolaborasi dengan tim produk dan desain",
    ],
    skills_required: ["REST API", "React", "Node.js", "SQL", "Git"],
    work_location: "Malang, Jawa Timur",
    posted_at: new Date(Date.now() - 1000 * 60 * 60 * 10).toISOString(),
    is_premium: true,
    is_hot: true,
    is_hiring: true,
  },
  {
    id: 2,
    title: "Frontend Developer Intern",
    organization_id: 2, // Tokopedia
    category: "Technology",
    description:
      "Kesempatan untuk belajar best practice frontend development di salah satu E-commerce terbesar di Indonesia.",
    location_type: "Hybrid",
    stipend: "Rp3.000.000",
    // --- DATA BARU ---
    quota: 10,
    total_hired: 4,
    total_applicants: 350,
    // -----------------
    benefits: [
      "Uang Saku Kompetitif",
      "Akses ke Tokopedia Academy",
      "Laptop Fasilitas",
    ],
    responsibilities: [
      "Implementasi desain UI ke dalam kode React",
      "Memastikan kompatibilitas cross-browser",
      "Optimasi SEO teknikal pada sisi frontend",
    ],
    skills_required: ["React", "TypeScript", "Next.js", "HTML", "CSS"],
    work_location: "Jakarta Selatan, DKI Jakarta",
    posted_at: new Date(Date.now() - 86400000 * 1).toISOString(),
    is_premium: false,
    is_hot: true,
    is_hiring: true,
  },
  {
    id: 3,
    title: "Backend Developer Intern (Microservices)",
    organization_id: 3, // Gojek
    category: "Technology",
    description:
      "Fokus pada pengembangan sistem backend yang scalable untuk menangani jutaan transaksi harian.",
    location_type: "Hybrid",
    stipend: "Rp3.500.000",
    // --- DATA BARU ---
    quota: 8,
    total_hired: 2,
    total_applicants: 289,
    // -----------------
    benefits: ["Voucher GoPay", "Asuransi Kesehatan", "Jam Kerja Fleksibel"],
    responsibilities: [
      "Membantu migrasi layanan monolith ke microservices",
      "Menulis kode Go yang efisien dan bersih",
      "Melakukan unit testing dan dokumentasi API",
    ],
    skills_required: ["Go", "Microservices", "SQL", "API"],
    work_location: "Jakarta Selatan, DKI Jakarta",
    posted_at: new Date(Date.now() - 86400000 * 2).toISOString(),
    is_premium: true,
    is_hot: false,
    is_hiring: true,
  },
  {
    id: 4,
    title: "Mobile Developer Intern (Flutter)",
    organization_id: 4, // Ruangguru
    category: "Technology",
    description:
      "Bantu kami menciptakan aplikasi edukasi yang interaktif dan mudah digunakan oleh jutaan siswa.",
    location_type: "Onsite",
    stipend: "Rp2.000.000",
    // --- DATA BARU ---
    quota: 4,
    total_hired: 0,
    total_applicants: 88,
    // -----------------
    benefits: ["Akses Materi Ruangguru Gratis", "Sertifikat", "Snack Harian"],
    responsibilities: [
      "Mengembangkan modul kuis interaktif",
      "Integrasi dengan Firebase untuk notifikasi",
      "Debugging isu tampilan pada berbagai ukuran layar HP",
    ],
    skills_required: ["Flutter", "Dart", "Firebase"],
    work_location: "Jakarta Selatan",
    posted_at: new Date(Date.now() - 86400000 * 4).toISOString(),
    is_premium: false,
    is_hot: false,
    is_hiring: true,
  },
  {
    id: 5,
    title: "DevOps Intern",
    organization_id: 5, // Bukalapak
    category: "Technology",
    description:
      "Pelajari cara mengelola infrastruktur cloud skala besar dan automasi deployment.",
    location_type: "Remote",
    stipend: "Rp2.500.000",
    // --- DATA BARU ---
    quota: 2,
    total_hired: 0,
    total_applicants: 156, // Posisi remote biasanya banyak peminat
    // -----------------
    benefits: [
      "Internet Allowance",
      "Online Course Subscription",
      "E-Sertifikat",
    ],
    responsibilities: [
      "Membantu setup pipeline CI/CD",
      "Monitoring server health menggunakan Prometheus/Grafana",
      "Automasi script maintenance rutin",
    ],
    skills_required: ["Docker", "Linux", "CI/CD", "Monitoring"],
    work_location: "Remote",
    posted_at: new Date(Date.now() - 86400000 * 6).toISOString(),
    is_premium: true,
    is_hot: false,
    is_hiring: true,
  },
  {
    id: 6,
    title: "Cloud Engineer Intern",
    organization_id: 6, // AWS Indonesia
    category: "Technology",
    description:
      "Dapatkan pengalaman langsung bekerja dengan penyedia layanan cloud terbesar di dunia.",
    location_type: "Hybrid",
    stipend: "Rp4.000.000",
    // --- DATA BARU ---
    quota: 3,
    total_hired: 1,
    total_applicants: 410, // Brand besar, peminat sangat banyak
    // -----------------
    benefits: [
      "AWS Certification Voucher",
      "Mentoring Global",
      "Laptop High-Spec",
    ],
    responsibilities: [
      "Membantu arsitek solusi merancang topologi cloud",
      "Implementasi layanan AWS dasar (EC2, S3, RDS)",
      "Dokumentasi teknis infrastruktur",
    ],
    skills_required: ["AWS", "Linux", "Docker", "GitOps"],
    work_location: "Jakarta",
    posted_at: new Date(Date.now() - 86400000 * 19).toISOString(),
    is_premium: true,
    is_hot: true,
    is_hiring: true,
  },
  {
    id: 7,
    title: "IT Support Intern",
    organization_id: 7, // Indosat Ooredoo
    category: "Technology",
    description:
      "Menjadi garda terdepan dalam memastikan kelancaran operasional IT perusahaan.",
    location_type: "Onsite",
    stipend: "Rp1.500.000",
    // --- DATA BARU ---
    quota: 6,
    total_hired: 4,
    total_applicants: 45,
    // -----------------
    benefits: ["Uang Transport", "Pengalaman Lapangan", "Sertifikat"],
    responsibilities: [
      "Troubleshooting hardware dan jaringan LAN",
      "Instalasi dan update software karyawan",
      "Manajemen inventaris aset IT",
    ],
    skills_required: ["Troubleshooting", "Networking", "Windows/Mac OS"],
    work_location: "Jakarta Timur",
    posted_at: new Date(Date.now() - 86400000 * 10).toISOString(),
    is_premium: false,
    is_hot: false,
    is_hiring: true,
  },
  {
    id: 8,
    title: "Cyber Security Intern",
    organization_id: 8, // Telkom Indonesia
    category: "Technology",
    description:
      "Bergabung dengan tim keamanan siber untuk melindungi aset digital nasional.",
    location_type: "Onsite",
    stipend: "Rp2.200.000",
    // --- DATA BARU ---
    quota: 3,
    total_hired: 1,
    total_applicants: 95,
    // -----------------
    benefits: [
      "Asrama (Opsional)",
      "Makan Siang",
      "Training Security Awareness",
    ],
    responsibilities: [
      "Melakukan Vulnerability Assessment sederhana",
      "Analisis log trafik jaringan mencurigakan",
      "Membantu penyusunan laporan audit keamanan",
    ],
    skills_required: ["Penetration Testing", "Linux", "Networking"],
    work_location: "Bandung",
    posted_at: new Date(Date.now() - 86400000 * 13).toISOString(),
    is_premium: true,
    is_hot: true,
    is_hiring: true,
  },
  {
    id: 9,
    title: "Game Developer Intern",
    organization_id: 9, // Agate Studio
    category: "Technology",
    description:
      "Wujudkan imajinasimu menjadi game yang dimainkan ribuan orang bersama studio game terkemuka.",
    location_type: "Hybrid",
    stipend: "Rp1.500.000",
    // --- DATA BARU ---
    quota: 4,
    total_hired: 2,
    total_applicants: 112,
    // -----------------
    benefits: ["Casual Environment", "Game Night", "Mentoring dari Expert"],
    responsibilities: [
      "Prototyping mekanik game menggunakan Unity",
      "Debugging script C#",
      "Kolaborasi dengan game artist dan designer",
    ],
    skills_required: ["Unity", "C#", "2D/3D Logic"],
    work_location: "Bandung",
    posted_at: new Date(Date.now() - 86400000 * 5).toISOString(),
    is_premium: false,
    is_hot: true,
    is_hiring: true,
  },
  {
    id: 10,
    title: "Teaching Assistant Intern (Programming)",
    organization_id: 10, // Dicoding Indonesia
    category: "Education Tech",
    description:
      "Bantu melahirkan talenta digital baru dengan menjadi mentor di kelas pemrograman dasar.",
    location_type: "Remote",
    stipend: "Unpaid",
    // --- DATA BARU ---
    quota: 20, // Kuota banyak untuk mentorship
    total_hired: 12,
    total_applicants: 320,
    // -----------------
    benefits: [
      "Akses Semua Kelas Dicoding",
      "Sertifikat Mentor",
      "Jejaring Developer",
    ],
    responsibilities: [
      "Me-review kode submission siswa",
      "Menjawab pertanyaan di forum diskusi",
      "Membuat materi suplemen belajar",
    ],
    skills_required: ["Programming Basics", "Code Review", "Communication"],
    work_location: "Remote",
    posted_at: new Date(Date.now() - 86400000 * 12).toISOString(),
    is_premium: false,
    is_hot: true,
    is_hiring: true,
  },
  {
    id: 11,
    title: "iOS Developer Intern",
    organization_id: 11, // Traveloka
    category: "Technology",
    description:
      "Membantu pengembangan fitur baru pada aplikasi Traveloka versi iOS.",
    location_type: "Hybrid",
    stipend: "Rp3.000.000",
    // --- DATA BARU ---
    quota: 2,
    total_hired: 0,
    total_applicants: 65, // Skill spesifik, pelamar lebih sedikit
    // -----------------
    benefits: ["Traveloka Points", "Laptop Mac", "Mentoring"],
    responsibilities: [
      "Coding fitur menggunakan Swift",
      "Memperbaiki crash yang terdeteksi di Crashlytics",
      "Unit testing UI components",
    ],
    skills_required: ["Swift", "iOS SDK", "Xcode"],
    work_location: "Tangerang",
    posted_at: new Date(Date.now() - 86400000 * 20).toISOString(),
    is_premium: true,
    is_hot: true,
    is_hiring: true,
  },
  {
    id: 12,
    title: "Fullstack Developer Intern",
    organization_id: 12, // Flip
    category: "Technology",
    description:
      "Belajar end-to-end development di fintech yang sedang berkembang pesat.",
    location_type: "Remote",
    stipend: "Rp2.800.000",
    // --- DATA BARU ---
    quota: 3,
    total_hired: 1,
    total_applicants: 198,
    // -----------------
    benefits: ["Internet Allowance", "E-Wallet Credit", "Flexible Hours"],
    responsibilities: [
      "Develop API endpoint baru",
      "Integrasi frontend dengan backend",
      "Database schema migration",
    ],
    skills_required: ["Node.js", "React", "PostgreSQL"],
    work_location: "Remote",
    posted_at: new Date(Date.now() - 86400000 * 21).toISOString(),
    is_premium: false,
    is_hot: true,
    is_hiring: true,
  },

  // --- KATEGORI: DATA & ANALYTICS ---
  {
    id: 13,
    title: "Data Analyst Intern",
    organization_id: 13, // BCA
    category: "Data",
    description:
      "Ubah data perbankan menjadi insight bisnis yang berharga untuk pengambilan keputusan.",
    location_type: "Onsite",
    stipend: "Rp2.500.000",
    // --- DATA BARU ---
    quota: 5,
    total_hired: 3,
    total_applicants: 230,
    // -----------------
    benefits: ["Uang Makan", "Pengalaman di Bank Terbesar", "Sertifikat"],
    responsibilities: [
      "Query data transaksi menggunakan SQL",
      "Membuat dashboard visualisasi di Tableau/PowerBI",
      "Menyajikan laporan performa mingguan",
    ],
    skills_required: ["SQL", "Excel", "Python", "Tableau"],
    work_location: "Jakarta Pusat",
    posted_at: new Date(Date.now() - 86400000 * 7).toISOString(),
    is_premium: true,
    is_hot: true,
    is_hiring: true,
  },
  {
    id: 14,
    title: "Machine Learning Intern",
    organization_id: 14, // Shopee
    category: "Data",
    description:
      "Riset dan implementasi model AI untuk meningkatkan rekomendasi produk.",
    location_type: "Remote",
    stipend: "Rp3.000.000",
    // --- DATA BARU ---
    quota: 2,
    total_hired: 0,
    total_applicants: 180,
    // -----------------
    benefits: ["Shopee Voucher", "Work from Anywhere", "Tech Talk Access"],
    responsibilities: [
      "Data cleaning dan preprocessing dataset besar",
      "Training model deep learning sederhana",
      "Evaluasi akurasi model",
    ],
    skills_required: ["Python", "TensorFlow/PyTorch", "Pandas"],
    work_location: "Remote",
    posted_at: new Date(Date.now() - 86400000 * 15).toISOString(),
    is_premium: true,
    is_hot: true,
    is_hiring: true,
  },
  {
    id: 15,
    title: "Data Engineer Intern",
    organization_id: 15, // Tiket.com
    category: "Data",
    description:
      "Membangun pipeline data yang robust untuk kebutuhan analisis perusahaan.",
    location_type: "Hybrid",
    stipend: "Rp2.700.000",
    // --- DATA BARU ---
    quota: 3,
    total_hired: 1,
    total_applicants: 90,
    // -----------------
    benefits: ["Tiket Points", "Gym Membership", "Free Lunch"],
    responsibilities: [
      "Membangun ETL pipeline",
      "Monitoring kualitas data",
      "Optimasi query database warehouse",
    ],
    skills_required: ["Python", "SQL", "Airflow", "BigQuery"],
    work_location: "Jakarta",
    posted_at: new Date(Date.now() - 86400000 * 22).toISOString(),
    is_premium: false,
    is_hot: false,
    is_hiring: true,
  },

  // --- KATEGORI: DESIGN & CREATIVE ---
  {
    id: 16,
    title: "UI/UX Designer Intern",
    organization_id: 11, // Traveloka
    category: "Design",
    description:
      "Desain pengalaman pengguna yang seamless untuk aplikasi travel lifestyle superapp.",
    location_type: "Remote",
    stipend: "Rp2.500.000",
    // --- DATA BARU ---
    quota: 4,
    total_hired: 2,
    total_applicants: 215,
    // -----------------
    benefits: ["Voucher Traveloka", "Mentoring Design System", "WFA"],
    responsibilities: [
      "Membuat wireframe dan high-fidelity design di Figma",
      "Membantu proses usability testing",
      "Membuat aset grafis untuk UI",
    ],
    skills_required: ["Figma", "User Research", "Wireframing"],
    work_location: "Remote",
    posted_at: new Date(Date.now() - 86400000 * 3).toISOString(),
    is_premium: false,
    is_hot: true,
    is_hiring: true,
  },
  {
    id: 17,
    title: "Video Editor Intern",
    organization_id: 16, // KG Media
    category: "Design",
    description:
      "Edit konten video berita dan hiburan untuk platform digital Kompas Gramedia.",
    location_type: "Hybrid",
    stipend: "Rp1.200.000",
    // --- DATA BARU ---
    quota: 2,
    total_hired: 1,
    total_applicants: 70,
    // -----------------
    benefits: ["Akses Event Media", "Sertifikat", "Uang Transport"],
    responsibilities: [
      "Editing video untuk YouTube dan media sosial",
      "Color grading dan mixing audio dasar",
      "Membuat thumbnail video yang menarik",
    ],
    skills_required: ["Premiere Pro", "After Effects", "Storytelling"],
    work_location: "Jakarta Pusat",
    posted_at: new Date(Date.now() - 86400000 * 14).toISOString(),
    is_premium: false,
    is_hot: false,
    is_hiring: true,
  },
  {
    id: 18,
    title: "Graphic Designer Intern",
    organization_id: 17, // Sociolla
    category: "Design",
    description:
      "Membuat visual campaign kecantikan yang estetik dan engaging.",
    location_type: "Onsite",
    stipend: "Rp2.000.000",
    // --- DATA BARU ---
    quota: 3,
    total_hired: 0,
    total_applicants: 188,
    // -----------------
    benefits: ["Produk Gratis", "Diskon Karyawan", "Lingkungan Kreatif"],
    responsibilities: [
      "Desain banner promosi untuk website dan medsos",
      "Retouch foto produk",
      "Layout materi presentasi marketing",
    ],
    skills_required: ["Photoshop", "Illustrator", "Layouting"],
    work_location: "Jakarta Barat",
    posted_at: new Date(Date.now() - 86400000 * 23).toISOString(),
    is_premium: false,
    is_hot: true,
    is_hiring: true,
  },
  {
    id: 19,
    title: "Motion Graphic Intern",
    organization_id: 18, // Vidio
    category: "Design",
    description:
      "Membuat animasi grafis untuk kebutuhan promo konten streaming.",
    location_type: "Hybrid",
    stipend: "Rp2.300.000",
    // --- DATA BARU ---
    quota: 2,
    total_hired: 1,
    total_applicants: 62,
    // -----------------
    benefits: ["Akun Vidio Premier", "Snack", "Mentoring"],
    responsibilities: [
      "Membuat bumper dan lower third video",
      "Animasi aset ilustrasi untuk social media",
      "Kolaborasi dengan video editor",
    ],
    skills_required: ["After Effects", "Cinema 4D", "Animation Principles"],
    work_location: "Jakarta Pusat",
    posted_at: new Date(Date.now() - 86400000 * 24).toISOString(),
    is_premium: true,
    is_hot: false,
    is_hiring: true,
  },

  // --- KATEGORI: MARKETING & CONTENT ---
  {
    id: 20,
    title: "Social Media Intern",
    organization_id: 14, // Shopee
    category: "Marketing",
    description:
      "Kelola akun media sosial E-commerce no.1 dan berinteraksi dengan netizen.",
    location_type: "Hybrid",
    stipend: "Rp1.200.000",
    // --- DATA BARU ---
    quota: 5,
    total_hired: 2,
    total_applicants: 425, // Peminat sangat tinggi
    // -----------------
    benefits: ["ShopeePay Credit", "Flexible Hours", "Sertifikat"],
    responsibilities: [
      "Membuat content calendar bulanan",
      "Reply komen dan DM followers",
      "Analisis engagement rate mingguan",
    ],
    skills_required: ["Copywriting", "Trend Awareness", "Canva"],
    work_location: "Jakarta Selatan",
    posted_at: new Date(Date.now() - 86400000 * 8).toISOString(),
    is_premium: false,
    is_hot: false,
    is_hiring: true,
  },
  {
    id: 21,
    title: "Marketing Intern",
    organization_id: 19, // Blibli
    category: "Marketing",
    description:
      "Support tim marketing dalam eksekusi campaign promo besar bulanan.",
    location_type: "Onsite",
    stipend: "Rp1.500.000",
    // --- DATA BARU ---
    quota: 4,
    total_hired: 1,
    total_applicants: 155,
    // -----------------
    benefits: ["Uang Saku", "Makan Siang", "Experience di E-commerce"],
    responsibilities: [
      "Membantu koordinasi dengan vendor/partner",
      "Rekap data hasil campaign",
      "Brainstorming ide campaign baru",
    ],
    skills_required: ["Communication", "Excel", "Creative Thinking"],
    work_location: "Jakarta Barat",
    posted_at: new Date(Date.now() - 86400000 * 16).toISOString(),
    is_premium: false,
    is_hot: true,
    is_hiring: true,
  },
  {
    id: 22,
    title: "Content Writer Intern",
    organization_id: 20, // Kompas
    category: "Marketing",
    description:
      "Tulis artikel menarik yang SEO-friendly untuk portal berita terpercaya.",
    location_type: "Remote",
    stipend: "Rp1.000.000",
    // --- DATA BARU ---
    quota: 6,
    total_hired: 3,
    total_applicants: 205,
    // -----------------
    benefits: ["Sertifikat Media", "Pelatihan Jurnalistik", "WFA"],
    responsibilities: [
      "Riset keyword yang sedang trending",
      "Menulis 2-3 artikel per hari",
      "Optimasi on-page SEO",
    ],
    skills_required: ["SEO", "Copywriting", "Research"],
    work_location: "Remote",
    posted_at: new Date(Date.now() - 86400000 * 18).toISOString(),
    is_premium: false,
    is_hot: false,
    is_hiring: true,
  },
  {
    id: 23,
    title: "Digital Marketing Intern",
    organization_id: 21, // Cimory
    category: "Marketing",
    description: "Belajar strategi pemasaran digital untuk produk FMCG.",
    location_type: "Onsite",
    stipend: "Rp2.000.000",
    // --- DATA BARU ---
    quota: 2,
    total_hired: 0,
    total_applicants: 98,
    // -----------------
    benefits: ["Produk Cimory", "Uang Transport", "Mentoring"],
    responsibilities: [
      "Membantu setup iklan FB/IG Ads",
      "Analisis performa iklan berbayar",
      "Koordinasi dengan KOL/Influencer",
    ],
    skills_required: ["Digital Ads", "Analytics", "Social Media"],
    work_location: "Bogor",
    posted_at: new Date(Date.now() - 86400000 * 25).toISOString(),
    is_premium: true,
    is_hot: true,
    is_hiring: true,
  },
  {
    id: 24,
    title: "SEO Specialist Intern",
    organization_id: 22, // Halodoc
    category: "Marketing",
    description:
      "Meningkatkan visibilitas artikel kesehatan Halodoc di mesin pencari.",
    location_type: "Remote",
    stipend: "Rp2.500.000",
    // --- DATA BARU ---
    quota: 2,
    total_hired: 1,
    total_applicants: 55,
    // -----------------
    benefits: ["Konsultasi Dokter Gratis", "Internet Allowance", "Sertifikat"],
    responsibilities: [
      "Audit teknis website",
      "Link building strategy",
      "Keyword research untuk tim konten",
    ],
    skills_required: ["SEO Tools (Ahrefs/Semrush)", "Analytics", "HTML Basic"],
    work_location: "Remote",
    posted_at: new Date(Date.now() - 86400000 * 26).toISOString(),
    is_premium: false,
    is_hot: true,
    is_hiring: true,
  },

  // --- KATEGORI: BUSINESS & FINANCE ---
  {
    id: 25,
    title: "Business Analyst Intern",
    organization_id: 23, // Bank Mandiri
    category: "Business",
    description:
      "Analisis proses bisnis perbankan untuk menemukan peluang efisiensi digital.",
    location_type: "Hybrid",
    stipend: "Rp3.500.000",
    // --- DATA BARU ---
    quota: 4,
    total_hired: 2,
    total_applicants: 177,
    // -----------------
    benefits: [
      "Uang Saku Tinggi",
      "Akses Fasilitas Kantor",
      "Fast Track Recruitment",
    ],
    responsibilities: [
      "Gathering requirement dari user internal",
      "Membuat dokumen BRD (Business Requirement Document)",
      "UAT (User Acceptance Testing) sistem baru",
    ],
    skills_required: ["Business Process", "Data Analysis", "Documentation"],
    work_location: "Jakarta Selatan",
    posted_at: new Date(Date.now() - 86400000 * 11).toISOString(),
    is_premium: true,
    is_hot: false,
    is_hiring: true,
  },
  {
    id: 26,
    title: "Product Manager Intern",
    organization_id: 24, // Xendit
    category: "Business",
    description:
      "Belajar bagaimana produk payment gateway dikembangkan dari ide hingga peluncuran.",
    location_type: "Hybrid",
    stipend: null,
    // --- DATA BARU ---
    quota: 3,
    total_hired: 0,
    total_applicants: 210, // Posisi kompetitif
    // -----------------
    benefits: ["International Exposure", "English Environment", "Mentoring"],
    responsibilities: [
      "Melakukan riset kompetitor",
      "Membantu PM dalam backlog management (Jira)",
      "Analisis feedback pengguna",
    ],
    skills_required: ["Product Management", "Communication", "English"],
    work_location: "Jakarta Selatan",
    posted_at: new Date(Date.now() - 86400000 * 17).toISOString(),
    is_premium: true,
    is_hot: false,
    is_hiring: true,
  },
  {
    id: 27,
    title: "Finance & Accounting Intern",
    organization_id: 25, // Pertamina
    category: "Finance",
    description:
      "Pengalaman magang di BUMN energi terbesar di Indonesia dalam divisi keuangan.",
    location_type: "Onsite",
    stipend: "Rp1.800.000",
    // --- DATA BARU ---
    quota: 8,
    total_hired: 5,
    total_applicants: 388,
    // -----------------
    benefits: ["Sertifikat BUMN", "Uang Makan", "Pengalaman Korporat"],
    responsibilities: [
      "Verifikasi dokumen tagihan vendor",
      "Input data transaksi ke sistem SAP",
      "Membantu rekonsiliasi bank",
    ],
    skills_required: ["Accounting", "Excel", "SAP Basic"],
    work_location: "Jakarta Pusat",
    posted_at: new Date(Date.now() - 86400000 * 27).toISOString(),
    is_premium: false,
    is_hot: false,
    is_hiring: true,
  },
  {
    id: 28,
    title: "Investment Analyst Intern",
    organization_id: 26, // Bibit
    category: "Finance",
    description: "Analisis tren pasar modal untuk membantu edukasi user Bibit.",
    location_type: "Hybrid",
    stipend: "Rp3.000.000",
    // --- DATA BARU ---
    quota: 2,
    total_hired: 0,
    total_applicants: 134,
    // -----------------
    benefits: ["Saldo Reksadana", "Mentoring CFA", "Flexible Working"],
    responsibilities: [
      "Riset performa reksadana dan saham",
      "Menulis market update harian",
      "Membantu penyusunan portofolio rekomendasi",
    ],
    skills_required: ["Financial Analysis", "Capital Market", "Excel"],
    work_location: "Jakarta Selatan",
    posted_at: new Date(Date.now() - 86400000 * 28).toISOString(),
    is_premium: true,
    is_hot: true,
    is_hiring: true,
  },
  {
    id: 29,
    title: "Business Development Intern",
    organization_id: 27, // Grab
    category: "Business",
    description: "Mencari mitra merchant baru untuk ekspansi layanan GrabFood.",
    location_type: "Onsite",
    stipend: "Rp2.500.000",
    // --- DATA BARU ---
    quota: 15, // Posisi sales biasanya kuota besar
    total_hired: 7,
    total_applicants: 110,
    // -----------------
    benefits: ["Insentif Target", "Grab Voucher", "Transport"],
    responsibilities: [
      "Canvassing merchant potensial",
      "Negosiasi kontrak kemitraan",
      "Onboarding merchant ke aplikasi",
    ],
    skills_required: ["Sales", "Negotiation", "Public Speaking"],
    work_location: "Surabaya",
    posted_at: new Date(Date.now() - 86400000 * 29).toISOString(),
    is_premium: false,
    is_hot: true,
    is_hiring: true,
  },

  // --- KATEGORI: HUMAN RESOURCES & OPS ---
  {
    id: 30,
    title: "Recruitment Intern (Tech)",
    organization_id: 3, // Gojek
    category: "Human Resources",
    description:
      "Bantu tim Talent Acquisition menemukan engineer terbaik bangsa.",
    location_type: "Hybrid",
    stipend: "Rp2.500.000",
    // --- DATA BARU ---
    quota: 3,
    total_hired: 2,
    total_applicants: 167,
    // -----------------
    benefits: ["LinkedIn Premium Access", "Networking", "Sertifikat"],
    responsibilities: [
      "Screening CV kandidat",
      "Scheduling interview user",
      "Mengelola database kandidat",
    ],
    skills_required: ["Sourcing", "Communication", "Psychology"],
    work_location: "Jakarta Selatan",
    posted_at: new Date(Date.now() - 86400000 * 30).toISOString(),
    is_premium: false,
    is_hot: true,
    is_hiring: true,
  },
  {
    id: 31,
    title: "HR Generalist Intern",
    organization_id: 28, // Kopi Kenangan
    category: "Human Resources",
    description: "Support operasional HR untuk ribuan karyawan outlet retail.",
    location_type: "Onsite",
    stipend: "Rp2.000.000",
    // --- DATA BARU ---
    quota: 4,
    total_hired: 4, // Full karena expired
    total_applicants: 0, // Closed
    // -----------------
    benefits: ["Free Coffee", "Uang Transport", "BPJS"],
    responsibilities: [
      "Administrasi kontrak kerja karyawan",
      "Rekap absensi dan cuti",
      "Support event employee engagement",
    ],
    skills_required: ["Administration", "Excel", "HR Law Basics"],
    work_location: "Jakarta Selatan",
    posted_at: new Date(Date.now() - 86400000 * 31).toISOString(),
    is_premium: false,
    is_hot: false,
    is_hiring: false,
  },
  {
    id: 32,
    title: "Supply Chain Intern",
    organization_id: 29, // Unilever
    category: "Operations",
    description:
      "Pelajari logistik kompleks FMCG dari pabrik hingga ke tangan konsumen.",
    location_type: "Onsite",
    stipend: "Rp3.500.000",
    // --- DATA BARU ---
    quota: 3,
    total_hired: 3, // Full
    total_applicants: 15, // Sisa proses akhir
    // -----------------
    benefits: ["Akses Kantin Unilever", "Gym", "Product Allowance"],
    responsibilities: [
      "Tracking pengiriman barang",
      "Analisis stok gudang",
      "Optimasi rute distribusi",
    ],
    skills_required: ["Logistics", "Excel", "Analytical Thinking"],
    work_location: "Cikarang",
    posted_at: new Date(Date.now() - 86400000 * 32).toISOString(),
    is_premium: true,
    is_hot: true,
    is_hiring: false,
  },
  {
    id: 33,
    title: "Operation Admin Intern",
    organization_id: 30, // J&T Express
    category: "Operations",
    description:
      "Memastikan data operasional pengiriman terinput dengan akurat.",
    location_type: "Onsite",
    stipend: "Rp1.800.000",
    // --- DATA BARU ---
    quota: 10,
    total_hired: 10,
    total_applicants: 0,
    // -----------------
    benefits: ["Uang Makan", "Shift Fleksibel", "Sertifikat"],
    responsibilities: [
      "Input data manifest pengiriman",
      "Handling komplain ringan pelanggan",
      "Arsip dokumen jalan",
    ],
    skills_required: ["Typing Speed", "Excel", "Detail Oriented"],
    work_location: "Jakarta Utara",
    posted_at: new Date(Date.now() - 86400000 * 33).toISOString(),
    is_premium: false,
    is_hot: false,
    is_hiring: false,
  },

  // --- KATEGORI: QA & TESTING ---
  {
    id: 34,
    title: "QA Tester Intern",
    organization_id: 31, // Dana
    category: "Quality Assurance",
    description:
      "Pastikan aplikasi DANA bebas bug sebelum dirilis ke jutaan pengguna.",
    location_type: "Onsite",
    stipend: "Rp2.000.000",
    // --- DATA BARU ---
    quota: 6,
    total_hired: 3,
    total_applicants: 89,
    // -----------------
    benefits: ["Dana Balance", "Makan Siang", "Training Automation"],
    responsibilities: [
      "Membuat test case manual",
      "Eksekusi pengujian fungsional",
      "Melaporkan bug via Jira",
    ],
    skills_required: ["Manual Testing", "Detail-Oriented", "SQL"],
    work_location: "Jakarta Pusat",
    posted_at: new Date(Date.now() - 86400000 * 9).toISOString(),
    is_premium: false,
    is_hot: true,
    is_hiring: true,
  },
  {
    id: 35,
    title: "QA Automation Intern",
    organization_id: 32, // OVO
    category: "Quality Assurance",
    description:
      "Belajar membuat script testing otomatis untuk mempercepat rilis produk.",
    location_type: "Hybrid",
    stipend: "Rp3.200.000",
    // --- DATA BARU ---
    quota: 2,
    total_hired: 2,
    total_applicants: 0,
    // -----------------
    benefits: ["OVO Points", "Laptop Mac", "Flexible Work"],
    responsibilities: [
      "Belajar framework Appium/Selenium",
      "Maintenance script automation existing",
      "Running regression test suite",
    ],
    skills_required: ["Java/Python", "Basic Testing", "Logic"],
    work_location: "Jakarta Selatan",
    posted_at: new Date(Date.now() - 86400000 * 34).toISOString(),
    is_premium: true,
    is_hot: true,
    is_hiring: false,
  },

  // --- TAMBAHAN MIX ---
  {
    id: 36,
    title: "Research & Development Intern",
    organization_id: 33, // Paragon Corp
    category: "Science",
    description:
      "Ikut serta dalam formulasi produk kosmetik baru Wardah/Make Over.",
    location_type: "Onsite",
    stipend: "Rp2.500.000",
    // --- DATA BARU ---
    quota: 3,
    total_hired: 3,
    total_applicants: 0,
    // -----------------
    benefits: ["Produk Gratis", "Laboratorium Lengkap", "Makan Siang"],
    responsibilities: [
      "Membantu uji stabilitas sampel produk",
      "Pencatatan data hasil lab",
      "Riset tren bahan baku kosmetik",
    ],
    skills_required: ["Chemistry", "Lab Safety", "Analysis"],
    work_location: "Tangerang",
    posted_at: new Date(Date.now() - 86400000 * 35).toISOString(),
    is_premium: true,
    is_hot: true,
    is_hiring: false,
  },
  {
    id: 37,
    title: "Legal Intern",
    organization_id: 34, // Astra International
    category: "Legal",
    description:
      "Support departemen hukum korporat dalam review dokumen perjanjian.",
    location_type: "Onsite",
    stipend: "Rp2.000.000",
    // --- DATA BARU ---
    quota: 2,
    total_hired: 2,
    total_applicants: 12,
    // -----------------
    benefits: ["Pengalaman Korporat Besar", "Mentoring", "Uang Transport"],
    responsibilities: [
      "Review draft perjanjian kerjasama (NDA, MOU)",
      "Riset regulasi terbaru",
      "Arsip dokumen legal",
    ],
    skills_required: ["Contract Drafting", "Legal Research", "English"],
    work_location: "Jakarta Utara",
    posted_at: new Date(Date.now() - 86400000 * 36).toISOString(),
    is_premium: false,
    is_hot: false,
    is_hiring: false,
  },
  {
    id: 38,
    title: "Public Relations Intern",
    organization_id: 35, // Garuda Indonesia
    category: "Marketing",
    description:
      "Menjaga citra positif maskapai nasional melalui komunikasi strategis.",
    location_type: "Onsite",
    stipend: "Rp1.500.000",
    // --- DATA BARU ---
    quota: 2,
    total_hired: 2,
    total_applicants: 0,
    // -----------------
    benefits: ["Tiket Diskon", "Sertifikat", "Networking"],
    responsibilities: [
      "Media monitoring berita harian",
      "Membantu penyusunan press release",
      "Support event konferensi pers",
    ],
    skills_required: ["Public Speaking", "Writing", "Media Relations"],
    work_location: "Tangerang (Bandara Soetta)",
    posted_at: new Date(Date.now() - 86400000 * 37).toISOString(),
    is_premium: false,
    is_hot: true,
    is_hiring: false,
  },
  {
    id: 39,
    title: "Network Engineer Intern",
    organization_id: 36, // Telkomsel
    category: "Technology",
    description:
      "Optimasi jaringan seluler 4G/5G untuk pengalaman pelanggan terbaik.",
    location_type: "Onsite",
    stipend: "Rp2.500.000",
    // --- DATA BARU ---
    quota: 5,
    total_hired: 5,
    total_applicants: 0,
    // -----------------
    benefits: ["Pulsa/Data", "Sertifikat Industri", "Uang Saku"],
    responsibilities: [
      "Drive test sinyal di lapangan",
      "Analisis parameter kualitas jaringan",
      "Laporan harian performa BTS",
    ],
    skills_required: ["Telecommunication", "Networking", "Analytics"],
    work_location: "Jakarta Selatan",
    posted_at: new Date(Date.now() - 86400000 * 38).toISOString(),
    is_premium: true,
    is_hot: false,
    is_hiring: false,
  },
  {
    id: 40,
    title: "Illustrator Intern",
    organization_id: 37, // Line Webtoon
    category: "Design",
    description:
      "Bantu komikus lokal memoles karya mereka untuk dipublikasikan.",
    location_type: "Remote",
    stipend: "Rp2.000.000",
    // --- DATA BARU ---
    quota: 2,
    total_hired: 2,
    total_applicants: 0,
    // -----------------
    benefits: ["Koin Webtoon", "WFA", "Mentoring Art"],
    responsibilities: [
      "Coloring sketsa komik",
      "Membuat background art",
      "Layout panel komik digital",
    ],
    skills_required: ["Clip Studio Paint", "Drawing", "Color Theory"],
    work_location: "Remote",
    posted_at: new Date(Date.now() - 86400000 * 39).toISOString(),
    is_premium: false,
    is_hot: true,
    is_hiring: false,
  },
];

const getNewInternshipId = () => internships.length + 1;

export { internships, getNewInternshipId };
