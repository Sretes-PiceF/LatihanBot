export let MOCK_REPORTS = [
  {
    id: 1,
    date: "2024-05-20",
    orgId: 47,
    groupId: 11, // XII RPL 1
    tasks: ["Slicing Landing Page", "Integrasi API Login"],
    description:
      "Menyelesaikan slicing halaman depan sesuai desain Figma dan menyambungkan endpoint login menggunakan Axios.",
    files: ["https://avatar.vercel.sh/1", "https://avatar.vercel.sh/2"],
    created_by: 44, // Bagas Kara (Siswa SMK)
    created_at: "2024-05-20T14:00:00Z",
    updated_by: null,
    updated_at: null,
    ver1: true,
    ver1_at: "2024-05-20T16:00:00Z",
    ver1_by: 50,
    ver2: false,
    ver2_at: "",
    ver2_by: null,
  },
  {
    id: 2,
    date: "2024-05-20",
    orgId: 12,
    groupId: 3, // Backend Masters
    tasks: ["Setup Database Postgres", "Slicing Dashboard Admin"],
    description:
      "Melakukan inisialisasi database menggunakan Docker dan membuat layout dasar dashboard admin.",
    files: ["https://avatar.vercel.sh/3"],
    created_by: 50, // Taufik Hidayat (Backend Engineer)
    created_at: "2024-05-20T15:30:00Z",
    updated_by: null,
    updated_at: null,
    ver1: true,
    ver1_at: "2024-05-21T09:00:00Z",
    ver1_by: 51,
    ver2: true,
    ver2_at: "2024-05-21T10:00:00Z",
    ver2_by: 60,
  },
  {
    id: 3,
    date: "2024-05-21",
    orgId: 44,
    groupId: 2, // Frontend Avengers
    tasks: ["Refactor Komponen Button", "Implementasi Dark Mode"],
    description:
      "Mengubah komponen button agar reusable dan menambahkan config Tailwind untuk dark mode.",
    files: ["https://avatar.vercel.sh/4", "https://avatar.vercel.sh/5"],
    created_by: 41, // Salsabila Putri (Frontend Web Engineer)
    created_at: "2024-05-21T11:00:00Z",
    updated_by: 41,
    updated_at: "2024-05-21T13:00:00Z",
    ver1: false,
    ver1_at: null,
    ver1_by: null,
    ver2: false,
    ver2_at: "",
    ver2_by: null,
  },
  {
    id: 4,
    date: "2024-05-21",
    orgId: 23,
    groupId: 6, // Mobile Dev Indonesia
    tasks: ["Fixing Bug Navigasi iOS", "Update Library React Native"],
    description:
      "Memperbaiki crash saat transisi halaman di iOS 17 dan update dependency package.json.",
    files: ["https://avatar.vercel.sh/6"],
    created_by: 44, // Bagas Kara (Android Developer)
    created_at: "2024-05-21T16:20:00Z",
    updated_by: null,
    updated_at: null,
    ver1: true,
    ver1_at: "2024-05-22T08:00:00Z",
    ver1_by: 52,
    ver2: false,
    ver2_at: "",
    ver2_by: null,
  },
  {
    id: 5,
    date: "2024-05-22",
    orgId: 47,
    groupId: 11, // XII RPL 1
    tasks: ["Belajar Konsep MVC", "Membuat ERD Project Akhir"],
    description:
      "Mempelajari routing dan controller di Laravel serta merancang database untuk aplikasi perpustakaan.",
    files: ["https://avatar.vercel.sh/7"],
    created_by: 46, // Eko Prasetyo (Fullstack Developer)
    created_at: "2024-05-22T14:45:00Z",
    updated_by: null,
    updated_at: null,
    ver1: true,
    ver1_at: "2024-05-23T09:00:00Z",
    ver1_by: 50,
    ver2: true,
    ver2_at: "2024-05-23T12:00:00Z",
    ver2_by: 55,
  },
  {
    id: 6,
    date: "2024-05-22",
    orgId: 5,
    groupId: 5, // Cyber Security Squad
    tasks: ["Penetration Testing Server", "Analisis Log Firewall"],
    description:
      "Melakukan scanning vulnerability menggunakan Nmap dan mengecek anomali trafik di firewall.",
    files: ["https://avatar.vercel.sh/8", "https://avatar.vercel.sh/9"],
    created_by: 47, // Maya Sari (Cyber Security Analyst)
    created_at: "2024-05-22T17:00:00Z",
    updated_by: null,
    updated_at: null,
    ver1: false,
    ver1_at: null,
    ver1_by: null,
    ver2: false,
    ver2_at: "",
    ver2_by: null,
  },
  {
    id: 7,
    date: "2024-05-23",
    orgId: 89,
    groupId: 4, // AI & Data Science ID
    tasks: ["Cleaning Dataset Penjualan", "Training Model NLP"],
    description:
      "Membersihkan null values pada dataset CSV dan memulai training model sentimen analisis.",
    files: ["https://avatar.vercel.sh/10"],
    created_by: 45, // Fitriani (Data Scientist)
    created_at: "2024-05-23T10:15:00Z",
    updated_by: null,
    updated_at: null,
    ver1: true,
    ver1_at: "2024-05-23T11:00:00Z",
    ver1_by: 53,
    ver2: false,
    ver2_at: "",
    ver2_by: null,
  },
  {
    id: 8,
    date: "2024-05-23",
    orgId: 101,
    groupId: 7, // DevOps Warriors
    tasks: ["Konfigurasi Docker Compose", "Setup CI/CD Pipeline"],
    description:
      "Membuat file docker-compose.yml untuk service backend dan frontend serta setup GitHub Actions.",
    files: ["https://avatar.vercel.sh/11", "https://avatar.vercel.sh/12"],
    created_by: 42, // Aditya Pratama (DevOps & Cloud Engineer)
    created_at: "2024-05-23T13:30:00Z",
    updated_by: 42,
    updated_at: "2024-05-23T14:00:00Z",
    ver1: true,
    ver1_at: "2024-05-24T08:00:00Z",
    ver1_by: 54,
    ver2: true,
    ver2_at: "2024-05-24T09:00:00Z",
    ver2_by: 61,
  },
  {
    id: 9,
    date: "2024-05-24",
    orgId: 77,
    groupId: 10, // Blockchain Explorers
    tasks: ["Deploy Smart Contract", "Integrasi Metamask"],
    description:
      "Deploy contract token ERC-20 ke testnet Goerli dan membuat tombol connect wallet.",
    files: ["https://avatar.vercel.sh/13"],
    created_by: 1, // Muhammad Nur Rosyid (Unity Game Developer - diasumsikan join grup ini juga)
    created_at: "2024-05-24T15:00:00Z",
    updated_by: null,
    updated_at: null,
    ver1: false,
    ver1_at: null,
    ver1_by: null,
    ver2: false,
    ver2_at: "",
    ver2_by: null,
  },
  {
    id: 10,
    date: "2024-05-24",
    orgId: 34,
    groupId: 8, // Product Managers Circle
    tasks: ["Review User Stories", "Update Roadmap Q3"],
    description:
      "Meeting dengan stakeholder untuk finalisasi fitur sprint depan dan update Jira.",
    files: ["https://avatar.vercel.sh/14"],
    created_by: 43, // Dian Sastro (UX Researcher - diasumsikan relevant ke PM)
    created_at: "2024-05-24T09:00:00Z",
    updated_by: null,
    updated_at: null,
    ver1: true,
    ver1_at: "2024-05-24T16:00:00Z",
    ver1_by: 55,
    ver2: true,
    ver2_at: "2024-05-25T10:00:00Z",
    ver2_by: 62,
  },
  {
    id: 11,
    date: "2024-05-25",
    orgId: 44,
    groupId: 9, // Quality Assurance Hub
    tasks: ["Test Case Login Feature", "E2E Testing Cypress"],
    description:
      "Membuat dokumen test case positif/negatif dan script automation untuk flow register.",
    files: ["https://avatar.vercel.sh/15", "https://avatar.vercel.sh/16"],
    created_by: 41, // Salsabila Putri (Frontend - diasumsikan bantu QA)
    created_at: "2024-05-25T11:00:00Z",
    updated_by: null,
    updated_at: null,
    ver1: true,
    ver1_at: "2024-05-26T08:00:00Z",
    ver1_by: 56,
    ver2: false,
    ver2_at: "",
    ver2_by: null,
  },
  {
    id: 12,
    date: "2024-05-25",
    orgId: 47,
    groupId: 11, // XII RPL 1
    tasks: ["Presentasi Kelompok", "Revisi UI Dashboard"],
    description:
      "Demo aplikasi di depan mentor dan memperbaiki layout yang kurang responsif.",
    files: ["https://avatar.vercel.sh/17"],
    created_by: 44, // Bagas Kara
    created_at: "2024-05-25T14:00:00Z",
    updated_by: null,
    updated_at: null,
    ver1: true,
    ver1_at: "2024-05-25T16:00:00Z",
    ver1_by: 50,
    ver2: true,
    ver2_at: "2024-05-25T17:00:00Z",
    ver2_by: 55,
  },
  {
    id: 13,
    date: "2024-05-26",
    orgId: 44,
    groupId: 2, // Frontend Avengers
    tasks: ["Optimasi Web Vitals", "Lazy Loading Images"],
    description:
      "Meningkatkan skor Lighthouse dengan mengompres gambar dan code splitting.",
    files: ["https://avatar.vercel.sh/18"],
    created_by: 41, // Salsabila Putri
    created_at: "2024-05-26T13:00:00Z",
    updated_by: null,
    updated_at: null,
    ver1: false,
    ver1_at: null,
    ver1_by: null,
    ver2: false,
    ver2_at: "",
    ver2_by: null,
  },
  {
    id: 14,
    date: "2024-05-26",
    orgId: 12,
    groupId: 3, // Backend Masters
    tasks: ["Migrasi DB ke PostgreSQL", "Dokumentasi Swagger"],
    description:
      "Melakukan dump data dari MySQL ke Postgres dan menulis dokumentasi endpoint API.",
    files: ["https://avatar.vercel.sh/19", "https://avatar.vercel.sh/20"],
    created_by: 50, // Taufik Hidayat
    created_at: "2024-05-26T15:30:00Z",
    updated_by: null,
    updated_at: null,
    ver1: true,
    ver1_at: "2024-05-27T09:00:00Z",
    ver1_by: 51,
    ver2: false,
    ver2_at: "",
    ver2_by: null,
  },
  {
    id: 15,
    date: "2024-05-27",
    orgId: 44,
    groupId: 1, // MagangHub Community
    tasks: ["Meeting Koordinasi", "Persiapan Webinar"],
    description:
      "Rapat mingguan membahas evaluasi peserta magang dan rundown acara webinar.",
    files: ["https://avatar.vercel.sh/21"],
    created_by: 49, // Indah Permata (Game Designer - diasumsikan aktif di komunitas)
    created_at: "2024-05-27T09:00:00Z",
    updated_by: null,
    updated_at: null,
    ver1: true,
    ver1_at: "2024-05-27T10:00:00Z",
    ver1_by: 57,
    ver2: true,
    ver2_at: "2024-05-27T12:00:00Z",
    ver2_by: 63,
  },
  {
    id: 16,
    date: "2024-05-27",
    orgId: 23,
    groupId: 6, // Mobile Dev Indonesia
    tasks: ["Slicing Profile Page", "Integrasi Firebase"],
    description:
      "Membuat tampilan profil user dan menyambungkan fitur upload foto ke Firebase Storage.",
    files: ["https://avatar.vercel.sh/22"],
    created_by: 44, // Bagas Kara
    created_at: "2024-05-27T16:00:00Z",
    updated_by: null,
    updated_at: null,
    ver1: false,
    ver1_at: null,
    ver1_by: null,
    ver2: false,
    ver2_at: "",
    ver2_by: null,
  },
  {
    id: 17,
    date: "2024-05-28",
    orgId: 5,
    groupId: 5, // Cyber Security Squad
    tasks: ["Patching OpenSSL", "Simulasi Phishing"],
    description:
      "Update versi OpenSSL di server produksi dan mengirim email test phishing ke karyawan.",
    files: ["https://avatar.vercel.sh/23", "https://avatar.vercel.sh/24"],
    created_by: 47, // Maya Sari
    created_at: "2024-05-28T11:00:00Z",
    updated_by: null,
    updated_at: null,
    ver1: true,
    ver1_at: "2024-05-28T14:00:00Z",
    ver1_by: 58,
    ver2: true,
    ver2_at: "2024-05-28T15:00:00Z",
    ver2_by: 64,
  },
  {
    id: 18,
    date: "2024-05-28",
    orgId: 47,
    groupId: 11, // XII RPL 1
    tasks: ["Deploy ke Vercel", "Testing Responsif"],
    description:
      "Melakukan deployment aplikasi front-end dan mengecek tampilan di device mobile.",
    files: ["https://avatar.vercel.sh/25"],
    created_by: 46, // Eko Prasetyo
    created_at: "2024-05-28T13:00:00Z",
    updated_by: 46,
    updated_at: "2024-05-28T13:15:00Z",
    ver1: true,
    ver1_at: "2024-05-29T08:00:00Z",
    ver1_by: 50,
    ver2: false,
    ver2_at: "",
    ver2_by: null,
  },
  {
    id: 19,
    date: "2024-05-29",
    orgId: 101,
    groupId: 7, // DevOps Warriors
    tasks: ["Monitoring Prometheus", "Backup Database"],
    description:
      "Setup dashboard Grafana untuk monitoring dan script auto-backup database harian.",
    files: ["https://avatar.vercel.sh/26"],
    created_by: 42, // Aditya Pratama
    created_at: "2024-05-29T10:00:00Z",
    updated_by: null,
    updated_at: null,
    ver1: true,
    ver1_at: "2024-05-29T12:00:00Z",
    ver1_by: 54,
    ver2: true,
    ver2_at: "2024-05-30T09:00:00Z",
    ver2_by: 61,
  },
  {
    id: 20,
    date: "2024-05-29",
    orgId: 89,
    groupId: 4, // AI & Data Science ID
    tasks: ["Visualisasi Data Matplotlib", "Fine-tuning Model"],
    description:
      "Membuat grafik distribusi data dan tuning hyperparameter model BERT.",
    files: ["https://avatar.vercel.sh/27", "https://avatar.vercel.sh/28"],
    created_by: 48, // Rizky Ramadhan
    created_at: "2024-05-29T15:45:00Z",
    updated_by: null,
    updated_at: null,
    ver1: false,
    ver1_at: null,
    ver1_by: null,
    ver2: false,
    ver2_at: "",
    ver2_by: null,
  },
];
