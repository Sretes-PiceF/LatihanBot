export const users = [
  {
    id: 1,
    name: "Muhammad Nur Rosyid",
    email: "rosyid@gmail.com",
    password: "password123",
    role: ["member"],
    isActive: true,
    isPublic: true,
    role_display: "Unity Game Developer",
    headline:
      "Unity Game Developer | Informatics Engineering Student | AR/VR Enthusiast",
    about:
      "Mahasiswa yang berfokus pada pengembangan game menggunakan Unity 3D. Memiliki pengalaman dalam membangun environment VR dan mekanik game C#.",
    connections: 342,
    institution: "Univ. Amikom Yogyakarta",
    level: "Semester 6",
    category: "Mahasiswa",
    skills: ["Unity 3D", "C#", "AR/VR", "Blender"],
    status: "Siap Magang",
    avatar:
      "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=400&h=400&fit=crop",
    bannerUrl:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070",
    city: "Yogyakarta",
    district: "Depok",
    updatedAt: "Baru saja",
    currentOrg: { name: "Amikom Game Dev", logo: "AGD" },
    experience: [
      {
        title: "Junior Programmer",
        organization: "Game Studio X",
        period: "Jan 2024 - Sekarang",
        location: "Remote",
        desc: "Mengembangkan mekanik gameplay untuk game platformer 2D.",
      },
    ],
    education: [
      {
        school: "Univ. Amikom Yogyakarta",
        degree: "S1 Teknik Informatika",
        year: "2021 - 2025",
      },
    ],
    licenses: [
      {
        title: "Unity Certified User",
        provider: "Unity Technologies",
        issueDate: "Des 2023",
      },
    ],
    languages: [
      { name: "Indonesia", level: "Native" },
      { name: "English", level: "Professional" },
    ],
  },
  {
    id: 2,
    name: "Nazhif Azka Fadlillah",
    email: "nazhif@gmail.com",
    password: "password123",
    role: ["member"],
    isActive: true,
    isPublic: true,
    role_display: "Siswa RPL",
    headline:
      "Student at SMK Telkom Bandung | Web Development & UI Design Enthusiast",
    about:
      "Siswa SMK yang aktif mempelajari teknologi web modern. Sedang mencari tempat PKL untuk mengasah kemampuan di bidang Frontend Development.",
    connections: 120,
    institution: "SMK Telkom Bandung",
    level: "Kelas 11",
    category: "Siswa",
    skills: ["HTML/CSS", "Figma", "Basic Unity"],
    status: "Siap Magang (PKL)",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    bannerUrl:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072",
    city: "Bandung",
    district: "Buahbatu",
    updatedAt: "2 jam lalu",
    currentOrg: { name: "SMK Telkom", logo: "SMK" },
    experience: [
      {
        title: "Ketua Tim Proyek Web",
        organization: "OSIS SMK Telkom",
        period: "2023 - Sekarang",
        location: "Bandung",
        desc: "Membangun landing page untuk kegiatan sekolah.",
      },
    ],
    education: [
      {
        school: "SMK Telkom Bandung",
        degree: "Rekayasa Perangkat Lunak",
        year: "2022 - 2025",
      },
    ],
    licenses: [
      {
        title: "Responsive Web Design",
        provider: "FreeCodeCamp",
        issueDate: "Feb 2024",
      },
    ],
    languages: [
      { name: "Indonesia", level: "Native" },
      { name: "English", level: "Limited Working" },
    ],
  },
  {
    id: 3,
    name: "Hikma Maulana",
    email: "hikma@gmail.com",
    password: "password123",
    role: ["member"],
    isActive: true,
    isPublic: false, // Diset private sebagai variasi
    role_display: "Backend Engineer",
    headline:
      "Backend Engineering Enthusiast | Golang & Docker | Bootcamp Graduate",
    about:
      "Lulusan Bootcamp yang beralih karir ke teknologi. Sangat tertarik dengan arsitektur microservices dan efisiensi query database.",
    connections: 520,
    institution: "Hacktiv8 Bootcamp",
    level: "Lulusan",
    category: "Umum",
    skills: ["Golang", "PostgreSQL", "Docker", "Redis"],
    status: "Sedang Magang",
    avatar:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=400&fit=crop",
    bannerUrl:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070",
    city: "Jakarta Selatan",
    district: "Setiabudi",
    updatedAt: "1 hari lalu",
    currentOrg: { name: "Startup Tech", logo: "ST" },
    experience: [
      {
        title: "Backend Intern",
        organization: "Startup Tech",
        period: "Mar 2024 - Sekarang",
        location: "Hybrid",
        desc: "Membantu optimasi API end-point menggunakan Golang.",
      },
    ],
    education: [
      {
        school: "Universitas Negeri Jakarta",
        degree: "S1 Sistem Informasi",
        year: "2018 - 2022",
      },
    ],
    licenses: [
      {
        title: "Docker Certified Associate",
        provider: "Mirantis",
        issueDate: "Jan 2024",
      },
    ],
    languages: [
      { name: "Indonesia", level: "Native" },
      { name: "English", level: "Professional" },
    ],
  },
  {
    id: 4,
    name: "Siti Aminah",
    email: "siti@gmail.com",
    password: "password123",
    role: ["member"],
    isActive: true,
    isPublic: true,
    role_display: "UI/UX Designer",
    headline:
      "Product Design Student at Binus University | Creating User-Centric Experiences",
    about:
      "Berfokus pada bagaimana desain dapat memecahkan masalah nyata bagi pengguna melalui riset mendalam dan prototyping.",
    connections: 215,
    institution: "Binus University",
    level: "Semester 7",
    category: "Mahasiswa",
    skills: ["Figma", "Adobe XD", "User Research", "Prototyping"],
    status: "Siap Magang",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    bannerUrl:
      "https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?q=80&w=2070",
    city: "Jakarta Barat",
    district: "Palmerah",
    updatedAt: "3 jam lalu",
    currentOrg: { name: "Binus Design Lab", logo: "BDL" },
    experience: [
      {
        title: "UX Researcher Intern",
        organization: "Fintech Kita",
        period: "Sep 2023 - Jan 2024",
        location: "Remote",
        desc: "Melakukan usability testing untuk 10+ fitur baru aplikasi.",
      },
    ],
    education: [
      {
        school: "Binus University",
        degree: "S1 Desain Komunikasi Visual",
        year: "2020 - 2024",
      },
    ],
    licenses: [
      {
        title: "Google UX Design Specialization",
        provider: "Coursera",
        issueDate: "Agt 2023",
      },
    ],
    languages: [
      { name: "Indonesia", level: "Native" },
      { name: "English", level: "Professional" },
    ],
  },
  {
    id: 5,
    name: "Budi Santoso",
    email: "budi@gmail.com",
    password: "password123",
    role: ["member"],
    isActive: true,
    isPublic: true,
    role_display: "Frontend Developer",
    headline:
      "Informatics Student at SMKN 26 Jakarta | React.js & Tailwind Enthusiast",
    about:
      "Siswa SMK yang hobi ngoding sejak kelas 10. Fokus membangun antarmuka web yang bersih dan responsif.",
    connections: 89,
    institution: "SMKN 26 Jakarta",
    level: "Kelas 12",
    category: "Siswa",
    skills: ["React.js", "Tailwind CSS", "JavaScript", "HTML/CSS"],
    status: "Siap Magang (PKL)",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    bannerUrl:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070",
    city: "Jakarta Timur",
    district: "Rawamangun",
    updatedAt: "5 jam lalu",
    currentOrg: { name: "RPL Community", logo: "RPL" },
    experience: [
      {
        title: "Web Developer",
        organization: "School Project",
        period: "2023",
        location: "Jakarta",
        desc: "Membangun sistem informasi perpustakaan berbasis web.",
      },
    ],
    education: [
      {
        school: "SMKN 26 Jakarta",
        degree: "Rekayasa Perangkat Lunak",
        year: "2021 - 2024",
      },
    ],
    licenses: [
      {
        title: "Belajar Dasar Pemrograman Web",
        provider: "Dicoding",
        issueDate: "Mei 2023",
      },
    ],
    languages: [
      { name: "Indonesia", level: "Native" },
      { name: "English", level: "Limited" },
    ],
  },
  // ... (Data id 6 s/d 20 mengikuti pola isPublic: true)
  {
    id: 21,
    name: "Daffa Ryadi",
    email: "daffa@gmail.com",
    password: "password123",
    role: ["admin"],
    isActive: true,
    isPublic: true,
    // --- Profile Lengkap Admin (Bidang Pendidikan) ---
    role_display: "Senior IT Instructor & Academic Lead",
    headline:
      "IT Educator | Curriculum Developer | Head of Digital Learning Department",
    about:
      "Berpengalaman lebih dari 8 tahun di dunia pendidikan vokasi dan teknologi. Fokus pada pengembangan kurikulum berbasis industri dan manajemen kualitas pembelajaran digital.",
    connections: 1200,
    institution: "Vocational Excellence Center",
    level: "Management",
    category: "Pendidik",
    skills: [
      "Curriculum Design",
      "Instructional Leadership",
      "EdTech",
      "LMS Administration",
      "Project Management",
    ],
    status: "Aktif Mengajar",
    avatar: "https://github.com/shadcn.png",
    bannerUrl:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070",
    city: "Yogyakarta",
    district: "Sleman",
    updatedAt: "Baru saja",
    currentOrg: { name: "Orange Chamber Academy", logo: "OCA" },
    experience: [
      {
        title: "Head of Academic Program",
        organization: "OCA Academy",
        period: "2020 - Sekarang",
        location: "Yogyakarta",
        desc: "Mengelola standarisasi pengajaran dan kurikulum magang untuk 500+ siswa setiap tahunnya.",
      },
      {
        title: "Senior Technical Instructor",
        organization: "Tech Institute",
        period: "2016 - 2020",
        location: "Jakarta",
        desc: "Mengajar Fullstack Development (MERN Stack) dan memandu 50+ proyek capstone siswa.",
      },
    ],
    education: [
      {
        school: "Universitas Negeri Yogyakarta",
        degree: "S2 Teknologi Pembelajaran",
        year: "2017 - 2019",
      },
      {
        school: "Universitas Gadjah Mada",
        degree: "S1 Ilmu Komputer",
        year: "2011 - 2015",
      },
    ],
    licenses: [
      {
        title: "Microsoft Certified Educator",
        provider: "Microsoft",
        issueDate: "Jan 2022",
      },
      {
        title: "Sertifikasi Asesor Kompetensi",
        provider: "BNSP Indonesia",
        issueDate: "Mar 2021",
      },
    ],
    languages: [
      { name: "Indonesia", level: "Native" },
      { name: "English", level: "Professional Working" },
    ],
  },
  {
    id: 22,
    name: "Aziz Muhammad",
    email: "aziz@gmail.com",
    password: "password123",
    role: ["industri"],
    isActive: true,
    isPublic: true,
    // --- Profile Lengkap Industri (Profesional Senior) ---
    role_display: "Technical Lead & Hiring Manager",
    headline:
      "Technical Lead at Global Solution Tech | Ex-Shopee Senior Engineer | Mentoring Future Talents",
    about:
      "Seorang profesional di bidang rekayasa perangkat lunak dengan pengalaman membangun sistem skala enterprise. Aktif mencari talent magang berbakat untuk bergabung dalam tim inovasi industri.",
    connections: 2500,
    institution: "Global Solution Tech",
    level: "Senior Management",
    category: "Industri",
    skills: [
      "Software Architecture",
      "System Design",
      "Technical Recruitment",
      "Mentorship",
      "Cloud Infrastructure",
    ],
    status: "Mencari Talent",
    avatar: "https://github.com/shadcn.png",
    bannerUrl:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070",
    city: "Jakarta Selatan",
    district: "Sudirman",
    updatedAt: "1 jam lalu",
    currentOrg: { name: "Global Solution Tech", logo: "GST" },
    experience: [
      {
        title: "Technical Lead",
        organization: "Global Solution Tech",
        period: "2021 - Sekarang",
        location: "Jakarta",
        desc: "Memimpin tim engineering berjumlah 20 orang dalam membangun platform logistik nasional.",
      },
      {
        title: "Senior Software Engineer",
        organization: "Shopee Indonesia",
        period: "2018 - 2021",
        location: "Jakarta",
        desc: "Mengoptimalkan sistem pembayaran yang menangani jutaan transaksi per hari.",
      },
    ],
    education: [
      {
        school: "Institut Teknologi Bandung",
        degree: "S1 Teknik Informatika",
        year: "2013 - 2017",
      },
    ],
    licenses: [
      {
        title: "Google Cloud Professional Architect",
        provider: "Google Cloud",
        issueDate: "Mei 2023",
      },
      {
        title: "Certified Scrum Master (CSM)",
        provider: "Scrum Alliance",
        issueDate: "Nov 2022",
      },
    ],
    languages: [
      { name: "Indonesia", level: "Native" },
      { name: "English", level: "Full Professional" },
      { name: "Mandarin", level: "Limited Working" },
    ],
  },
];

// Helper roles
export const checkAccess = (allowedRoles, userRole) => {
  if (!allowedRoles) return true;
  if (allowedRoles.includes("all")) return true;
  if (Array.isArray(userRole)) {
    return userRole.some((role) => allowedRoles.includes(role));
  }
  return allowedRoles.includes(userRole);
};
