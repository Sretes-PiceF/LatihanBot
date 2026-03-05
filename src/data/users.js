export const users = [
  {
    id: 1,
    name: "Daffa Aziz Ghiffari",
    username: "daffaryadi",
    email: "daffa@gmail.com",
    password: "password123",
    phone: "+6281234567890",
    role: "member",
    isActive: true,
    isPublic: true,
    isProfileVerified: true,
    isCVVerified: true,
    isIdentityVerified: true,
    ktp_url: "https://storage.amikom.ac.id/verify/ktp/rosyid-identity.jpg",
    student_card_url: "https://storage.amikom.ac.id/verify/ktm/22-11-xxxx.jpg",
    cv_url: "https://rosyid.dev/files/cv-muhammad-nur-rosyid-2026.pdf",
    verificationDate: "2026-01-05",
    role_display: "Technical Unity Game Developer",
    headline:
      "Unity Game Developer | AR/VR Enthusiast | Specialized in Gameplay Programming & Optimization | Informatics Engineering Student",
    about:
      "Mahasiswa Teknik Informatika tahun ke-3 dengan spesialisasi pengembangan Game Engine Unity. Berpengalaman dalam membangun mekanik gameplay yang kompleks, optimasi performa pada perangkat mobile, serta pengembangan teknologi imersif (AR/VR). Memiliki antusiasme tinggi pada Clean Code (C#), Design Patterns, dan integrasi Artificial Intelligence dalam game. Terbiasa bekerja dalam tim dengan metodologi Agile/Scrum.",
    connections: 420,
    connectionList: [46, 4, 5, 42, 45, 101, 202],
    institution: "Universitas Amikom Yogyakarta",
    level: "Semester 6",
    category: "Mahasiswa",
    status: "Siap Magang",
    avatar: "/images/avatar/IMG-20250720-WA0013.jpg",
    bannerUrl:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070",
    city: "Sleman",
    district: "Depok",
    address:
      "Jl. Ring Road Utara, Condongcatur, Kec. Depok, Kabupaten Sleman, DIY",
    updatedAt: "1 jam lalu",
    socials: {
      github: "github.com/mnurrosyid",
      linkedin: "linkedin.com/in/mnurrosyid",
      portfolio: "rosyid.dev",
      itchio: "rosyid.itch.io",
      medium: "medium.com/@mnurrosyid",
    },
    currentOrg: {
      name: "Amikom Game Dev (AGD)",
      logo: "/images/amikom.webp",
      role: "Lead Programmer Intern",
      department: "Technical Development",
    },
    internship_activity: [
      {
        place: "Amikom Game Dev (Internal)",
        startDate: "15 Sep 2025",
        endDate: "Sekarang",
        status: "Completed",
      },
      {
        place: "PT Orbit Nasional Edukasi (Indibiz)",
        startDate: "1 Jan 2025",
        endDate: "30 Jun 2025",
        status: "Completed",
      },
    ],
    skills: [
      "Unity 3D/2D",
      "C# Programming",
      "Game Physics",
      "AR Foundation",
      "Virtual Reality (Meta Quest)",
      "Version Control (Git/GitHub)",
      "Firebase for Games",
      "Blender 3D Modeling",
      "Shader Graph",
      "Object-Oriented Programming (OOP)",
      "Agile/Scrum Methodology",
      "Unit Testing in Unity",
      "Mobile Optimization (Android/iOS)",
    ],
    experience: [
      {
        title: "Unity Game Programmer Intern",
        organization: "PT Orbit Nasional Edukasi (Indibiz)",
        period: "Februari 2025 - Juni 2025",
        location: "Yogyakarta (Hybrid)",
        desc: "Bertanggung jawab atas pengembangan modul edukasi interaktif berbasis VR. Mengoptimalkan aset 3D untuk performa Meta Quest 2 dan mengimplementasikan sistem interaksi SDK Oculus.",
      },
      {
        title: "Technical Game Developer Mentor",
        organization: "Amikom Computer Club (AMCC)",
        period: "Oktober 2024 - Sekarang",
        location: "Sleman, Yogyakarta",
        desc: "Menyusun silabus dan mengajar materi Unity Fundamental serta C# dasar kepada 50+ anggota komunitas.",
      },
      {
        title: "Freelance Unity Developer",
        organization: "Upwork / Self-Employed",
        period: "Januari 2024 - Sekarang",
        location: "Remote",
        desc: "Menyelesaikan lebih dari 5 proyek berskala kecil hingga menengah, termasuk game casual mobile (Android) dan simulasi arsitektur interaktif.",
      },
      {
        title: "Asisten Praktikum Pemrograman",
        organization: "Universitas Amikom Yogyakarta",
        period: "September 2023 - Januari 2024",
        location: "Yogyakarta",
        desc: "Membimbing 40+ mahasiswa dalam memahami konsep dasar logika pemrograman, struktur data, dan OOP menggunakan bahasa C++.",
      },
    ],

    education: [
      {
        school: "Universitas Amikom Yogyakarta",
        degree: "S1 Teknik Informatika",
        year: "2022 - 2026 (Expected)",
        details:
          "IPK: 3.88 / 4.00. Fokus pada mata kuliah Game Development, Computer Graphics, dan Computer Vision.",
      },
      {
        school: "Bangkit Academy by Google, GoTo, Traveloka",
        degree: "Mobile Development Path",
        year: "2024 - 2024",
        details:
          "Lulusan program MSIB dengan fokus pada pengembangan aplikasi mobile kelas industri.",
      },
      {
        school: "SMK Negeri 2 Depok Sleman (Stembayo)",
        degree: "Teknik Komputer dan Jaringan",
        year: "2019 - 2022",
        details:
          "Lulus dengan fokus pada Infrastruktur Jaringan dan Administrasi Server.",
      },
    ],

    portfolio: [
      {
        title: "Neo-Amikom VR Tour",
        desc: "Aplikasi Virtual Reality untuk tur kampus interaktif. Fitur termasuk teleportasi, UI world-space, dan narasi audio otomatis.",
        tools: ["Unity", "C#", "Oculus SDK", "Blender"],
        link: "https://github.com/rosyid/vr-tour",
      },
      {
        title: "Smart City AR Simulation",
        desc: "Simulasi tata kota menggunakan Augmented Reality yang memungkinkan user memanipulasi objek gedung di atas marker.",
        tools: ["Unity", "ARFoundation", "C#"],
        link: "https://github.com/rosyid/smart-city-ar",
      },
      {
        title: "Cursed Forest: 2D Platformer",
        desc: "Game 2D dengan mekanik pertarungan menggunakan state machine. Mencapai 500+ unduhan dalam bulan pertama.",
        tools: ["Unity", "C#", "Aseprite"],
        link: "https://rosyid.itch.io/cursed-forest",
      },
    ],
    projects: [
      {
        name: "Global Game Jam 2024 Participant",
        link: "https://globalgamejam.org/",
        desc: "Berkontribusi sebagai programmer utama dalam pembuatan game bertema 'Make Me Laugh' dalam waktu 48 jam.",
      },
    ],

    licenses: [
      {
        title: "Unity Certified User: Programmer",
        provider: "Unity Technologies",
        issueDate: "Desember 2024",
        credentialId: "UC-5592-XYZ",
      },
      {
        title: "Dicoding: Menjadi Game Developer Expert",
        provider: "Dicoding Indonesia",
        issueDate: "Agustus 2023",
        credentialId: "DICODING-GD-101",
      },
    ],

    languages: [
      { name: "Bahasa Indonesia", level: "Native / Bilingual Proficiency" },
      {
        name: "English",
        level: "Professional Working Proficiency (TOEFL: 550)",
      },
      {
        name: "Japanese",
        level: "Elementary (N5 Proficiency)",
      },
    ],

    honors_awards: [
      {
        title: "Winner of Amikom Game Jam",
        issuer: "Universitas Amikom Yogyakarta",
        date: "2024",
        description:
          "Juara 1 dalam kategori Gameplay Mechanic terbaik untuk proyek game 3D Puzzle.",
      },
    ],

    volunteering: [
      {
        role: "Core Team Member",
        organization: "Google Developer Student Clubs (GDSC)",
        period: "2023 - 2024",
        desc: "Membantu koordinasi event teknis dan workshop programming di lingkungan kampus.",
      },
    ],
  },
  {
    id: 2,
    name: "Fatkul Amri",
    username: "fatkulamri",
    email: "amri@gmail.com",
    password: "password123",
    phone: "+6281234567890",
    role: "member",
    isActive: true,
    isPublic: true,
    isProfileVerified: true,
    isCVVerified: true,
    isIdentityVerified: true,
    ktp_url: "https://storage.amikom.ac.id/verify/ktp/rosyid-identity.jpg",
    student_card_url: "https://storage.amikom.ac.id/verify/ktm/22-11-xxxx.jpg",
    cv_url: "https://rosyid.dev/files/cv-muhammad-nur-rosyid-2026.pdf",
    verificationDate: "2026-01-05",
    role_display: "OWNER",
    headline:
      "Unity Game Developer | AR/VR Enthusiast | Specialized in Gameplay Programming & Optimization | Informatics Engineering Student",
    about:
      "Mahasiswa Teknik Informatika tahun ke-3 dengan spesialisasi pengembangan Game Engine Unity. Berpengalaman dalam membangun mekanik gameplay yang kompleks, optimasi performa pada perangkat mobile, serta pengembangan teknologi imersif (AR/VR). Memiliki antusiasme tinggi pada Clean Code (C#), Design Patterns, dan integrasi Artificial Intelligence dalam game. Terbiasa bekerja dalam tim dengan metodologi Agile/Scrum.",
    connections: 420,
    connectionList: [46, 4, 5, 42, 45, 101, 202],
    institution: "Universitas Amikom Yogyakarta",
    level: "",
    category: "",
    status: "Siap Magang",
    avatar: "/images/avatar/fatkulamri.webp",
    bannerUrl:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070",
    city: "Sleman",
    district: "Depok",
    address:
      "Jl. Ring Road Utara, Condongcatur, Kec. Depok, Kabupaten Sleman, DIY",
    updatedAt: "1 jam lalu",
    socials: {
      github: "github.com/mnurrosyid",
      linkedin: "linkedin.com/in/mnurrosyid",
      portfolio: "rosyid.dev",
      itchio: "rosyid.itch.io",
      medium: "medium.com/@mnurrosyid",
    },
    internship_activity: [],
    skills: [
      "Unity 3D/2D",
      "C# Programming",
      "Game Physics",
      "AR Foundation",
      "Virtual Reality (Meta Quest)",
      "Version Control (Git/GitHub)",
      "Firebase for Games",
      "Blender 3D Modeling",
      "Shader Graph",
      "Object-Oriented Programming (OOP)",
      "Agile/Scrum Methodology",
      "Unit Testing in Unity",
      "Mobile Optimization (Android/iOS)",
    ],
    experience: [
      {
        title: "Unity Game Programmer Intern",
        organization: "PT Orbit Nasional Edukasi (Indibiz)",
        period: "Februari 2025 - Juni 2025",
        location: "Yogyakarta (Hybrid)",
        desc: "Bertanggung jawab atas pengembangan modul edukasi interaktif berbasis VR. Mengoptimalkan aset 3D untuk performa Meta Quest 2 dan mengimplementasikan sistem interaksi SDK Oculus.",
      },
      {
        title: "Technical Game Developer Mentor",
        organization: "Amikom Computer Club (AMCC)",
        period: "Oktober 2024 - Sekarang",
        location: "Sleman, Yogyakarta",
        desc: "Menyusun silabus dan mengajar materi Unity Fundamental serta C# dasar kepada 50+ anggota komunitas.",
      },
      {
        title: "Freelance Unity Developer",
        organization: "Upwork / Self-Employed",
        period: "Januari 2024 - Sekarang",
        location: "Remote",
        desc: "Menyelesaikan lebih dari 5 proyek berskala kecil hingga menengah, termasuk game casual mobile (Android) dan simulasi arsitektur interaktif.",
      },
      {
        title: "Asisten Praktikum Pemrograman",
        organization: "Universitas Amikom Yogyakarta",
        period: "September 2023 - Januari 2024",
        location: "Yogyakarta",
        desc: "Membimbing 40+ mahasiswa dalam memahami konsep dasar logika pemrograman, struktur data, dan OOP menggunakan bahasa C++.",
      },
    ],

    education: [
      {
        school: "Universitas Amikom Yogyakarta",
        degree: "S1 Teknik Informatika",
        year: "2022 - 2026 (Expected)",
        details:
          "IPK: 3.88 / 4.00. Fokus pada mata kuliah Game Development, Computer Graphics, dan Computer Vision.",
      },
      {
        school: "Bangkit Academy by Google, GoTo, Traveloka",
        degree: "Mobile Development Path",
        year: "2024 - 2024",
        details:
          "Lulusan program MSIB dengan fokus pada pengembangan aplikasi mobile kelas industri.",
      },
      {
        school: "SMK Negeri 2 Depok Sleman (Stembayo)",
        degree: "Teknik Komputer dan Jaringan",
        year: "2019 - 2022",
        details:
          "Lulus dengan fokus pada Infrastruktur Jaringan dan Administrasi Server.",
      },
    ],

    portfolio: [
      {
        title: "Neo-Amikom VR Tour",
        desc: "Aplikasi Virtual Reality untuk tur kampus interaktif. Fitur termasuk teleportasi, UI world-space, dan narasi audio otomatis.",
        tools: ["Unity", "C#", "Oculus SDK", "Blender"],
        link: "https://github.com/rosyid/vr-tour",
      },
      {
        title: "Smart City AR Simulation",
        desc: "Simulasi tata kota menggunakan Augmented Reality yang memungkinkan user memanipulasi objek gedung di atas marker.",
        tools: ["Unity", "ARFoundation", "C#"],
        link: "https://github.com/rosyid/smart-city-ar",
      },
      {
        title: "Cursed Forest: 2D Platformer",
        desc: "Game 2D dengan mekanik pertarungan menggunakan state machine. Mencapai 500+ unduhan dalam bulan pertama.",
        tools: ["Unity", "C#", "Aseprite"],
        link: "https://rosyid.itch.io/cursed-forest",
      },
    ],
    projects: [
      {
        name: "Global Game Jam 2024 Participant",
        link: "https://globalgamejam.org/",
        desc: "Berkontribusi sebagai programmer utama dalam pembuatan game bertema 'Make Me Laugh' dalam waktu 48 jam.",
      },
    ],

    licenses: [
      {
        title: "Unity Certified User: Programmer",
        provider: "Unity Technologies",
        issueDate: "Desember 2024",
        credentialId: "UC-5592-XYZ",
      },
      {
        title: "Dicoding: Menjadi Game Developer Expert",
        provider: "Dicoding Indonesia",
        issueDate: "Agustus 2023",
        credentialId: "DICODING-GD-101",
      },
    ],

    languages: [
      { name: "Bahasa Indonesia", level: "Native / Bilingual Proficiency" },
      {
        name: "English",
        level: "Professional Working Proficiency (TOEFL: 550)",
      },
      {
        name: "Japanese",
        level: "Elementary (N5 Proficiency)",
      },
    ],

    honors_awards: [
      {
        title: "Winner of Amikom Game Jam",
        issuer: "Universitas Amikom Yogyakarta",
        date: "2024",
        description:
          "Juara 1 dalam kategori Gameplay Mechanic terbaik untuk proyek game 3D Puzzle.",
      },
    ],

    volunteering: [
      {
        role: "Core Team Member",
        organization: "Google Developer Student Clubs (GDSC)",
        period: "2023 - 2024",
        desc: "Membantu koordinasi event teknis dan workshop programming di lingkungan kampus.",
      },
    ],
  },
  {
    id: 3,
    name: "Fajar Wati",
    username: "fajar__",
    email: "fajar@gmail.com",
    password: "password123",
    phone: "+6281234567890",
    role: "member",
    isActive: true,
    isPublic: true,
    isProfileVerified: true,
    isCVVerified: true,
    isIdentityVerified: true,
    ktp_url: "https://storage.amikom.ac.id/verify/ktp/rosyid-identity.jpg",
    student_card_url: "https://storage.amikom.ac.id/verify/ktm/22-11-xxxx.jpg",
    cv_url: "https://rosyid.dev/files/cv-muhammad-nur-rosyid-2026.pdf",
    verificationDate: "2026-01-05",
    role_display: "Technical Unity Game Developer",
    headline:
      "Unity Game Developer | AR/VR Enthusiast | Specialized in Gameplay Programming & Optimization | Informatics Engineering Student",
    about:
      "Mahasiswa Teknik Informatika tahun ke-3 dengan spesialisasi pengembangan Game Engine Unity. Berpengalaman dalam membangun mekanik gameplay yang kompleks, optimasi performa pada perangkat mobile, serta pengembangan teknologi imersif (AR/VR). Memiliki antusiasme tinggi pada Clean Code (C#), Design Patterns, dan integrasi Artificial Intelligence dalam game. Terbiasa bekerja dalam tim dengan metodologi Agile/Scrum.",
    connections: 420,
    connectionList: [46, 4, 5, 42, 45, 101, 202],
    institution: "Universitas Amikom Yogyakarta",
    level: "",
    category: "",
    status: "",
    avatar: "/images/avatar/women.jpg",
    bannerUrl:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070",
    city: "Sleman",
    district: "Depok",
    address:
      "Jl. Ring Road Utara, Condongcatur, Kec. Depok, Kabupaten Sleman, DIY",
    updatedAt: "1 jam lalu",
    socials: {
      github: "github.com/mnurrosyid",
      linkedin: "linkedin.com/in/mnurrosyid",
      portfolio: "rosyid.dev",
      itchio: "rosyid.itch.io",
      medium: "medium.com/@mnurrosyid",
    },
    currentOrg: {
      name: "Amikom Game Dev (AGD)",
      logo: "/images/amikom.webp",
      role: "Lead Programmer Intern",
      department: "Technical Development",
    },
    internship_activity: [
      {
        place: "Amikom Game Dev (Internal)",
        startDate: "15 Sep 2025",
        endDate: "Sekarang",
        status: "Completed",
      },
      {
        place: "PT Orbit Nasional Edukasi (Indibiz)",
        startDate: "1 Jan 2025",
        endDate: "30 Jun 2025",
        status: "Completed",
      },
    ],
    skills: [
      "Unity 3D/2D",
      "C# Programming",
      "Game Physics",
      "AR Foundation",
      "Virtual Reality (Meta Quest)",
      "Version Control (Git/GitHub)",
      "Firebase for Games",
      "Blender 3D Modeling",
      "Shader Graph",
      "Object-Oriented Programming (OOP)",
      "Agile/Scrum Methodology",
      "Unit Testing in Unity",
      "Mobile Optimization (Android/iOS)",
    ],
    experience: [
      {
        title: "Unity Game Programmer Intern",
        organization: "PT Orbit Nasional Edukasi (Indibiz)",
        period: "Februari 2025 - Juni 2025",
        location: "Yogyakarta (Hybrid)",
        desc: "Bertanggung jawab atas pengembangan modul edukasi interaktif berbasis VR. Mengoptimalkan aset 3D untuk performa Meta Quest 2 dan mengimplementasikan sistem interaksi SDK Oculus.",
      },
      {
        title: "Technical Game Developer Mentor",
        organization: "Amikom Computer Club (AMCC)",
        period: "Oktober 2024 - Sekarang",
        location: "Sleman, Yogyakarta",
        desc: "Menyusun silabus dan mengajar materi Unity Fundamental serta C# dasar kepada 50+ anggota komunitas.",
      },
      {
        title: "Freelance Unity Developer",
        organization: "Upwork / Self-Employed",
        period: "Januari 2024 - Sekarang",
        location: "Remote",
        desc: "Menyelesaikan lebih dari 5 proyek berskala kecil hingga menengah, termasuk game casual mobile (Android) dan simulasi arsitektur interaktif.",
      },
      {
        title: "Asisten Praktikum Pemrograman",
        organization: "Universitas Amikom Yogyakarta",
        period: "September 2023 - Januari 2024",
        location: "Yogyakarta",
        desc: "Membimbing 40+ mahasiswa dalam memahami konsep dasar logika pemrograman, struktur data, dan OOP menggunakan bahasa C++.",
      },
    ],

    education: [
      {
        school: "Universitas Amikom Yogyakarta",
        degree: "S1 Teknik Informatika",
        year: "2022 - 2026 (Expected)",
        details:
          "IPK: 3.88 / 4.00. Fokus pada mata kuliah Game Development, Computer Graphics, dan Computer Vision.",
      },
      {
        school: "Bangkit Academy by Google, GoTo, Traveloka",
        degree: "Mobile Development Path",
        year: "2024 - 2024",
        details:
          "Lulusan program MSIB dengan fokus pada pengembangan aplikasi mobile kelas industri.",
      },
      {
        school: "SMK Negeri 2 Depok Sleman (Stembayo)",
        degree: "Teknik Komputer dan Jaringan",
        year: "2019 - 2022",
        details:
          "Lulus dengan fokus pada Infrastruktur Jaringan dan Administrasi Server.",
      },
    ],

    portfolio: [
      {
        title: "Neo-Amikom VR Tour",
        desc: "Aplikasi Virtual Reality untuk tur kampus interaktif. Fitur termasuk teleportasi, UI world-space, dan narasi audio otomatis.",
        tools: ["Unity", "C#", "Oculus SDK", "Blender"],
        link: "https://github.com/rosyid/vr-tour",
      },
      {
        title: "Smart City AR Simulation",
        desc: "Simulasi tata kota menggunakan Augmented Reality yang memungkinkan user memanipulasi objek gedung di atas marker.",
        tools: ["Unity", "ARFoundation", "C#"],
        link: "https://github.com/rosyid/smart-city-ar",
      },
      {
        title: "Cursed Forest: 2D Platformer",
        desc: "Game 2D dengan mekanik pertarungan menggunakan state machine. Mencapai 500+ unduhan dalam bulan pertama.",
        tools: ["Unity", "C#", "Aseprite"],
        link: "https://rosyid.itch.io/cursed-forest",
      },
    ],
    projects: [
      {
        name: "Global Game Jam 2024 Participant",
        link: "https://globalgamejam.org/",
        desc: "Berkontribusi sebagai programmer utama dalam pembuatan game bertema 'Make Me Laugh' dalam waktu 48 jam.",
      },
    ],

    licenses: [
      {
        title: "Unity Certified User: Programmer",
        provider: "Unity Technologies",
        issueDate: "Desember 2024",
        credentialId: "UC-5592-XYZ",
      },
      {
        title: "Dicoding: Menjadi Game Developer Expert",
        provider: "Dicoding Indonesia",
        issueDate: "Agustus 2023",
        credentialId: "DICODING-GD-101",
      },
    ],

    languages: [
      { name: "Bahasa Indonesia", level: "Native / Bilingual Proficiency" },
      {
        name: "English",
        level: "Professional Working Proficiency (TOEFL: 550)",
      },
      {
        name: "Japanese",
        level: "Elementary (N5 Proficiency)",
      },
    ],

    honors_awards: [
      {
        title: "Winner of Amikom Game Jam",
        issuer: "Universitas Amikom Yogyakarta",
        date: "2024",
        description:
          "Juara 1 dalam kategori Gameplay Mechanic terbaik untuk proyek game 3D Puzzle.",
      },
    ],

    volunteering: [
      {
        role: "Core Team Member",
        organization: "Google Developer Student Clubs (GDSC)",
        period: "2023 - 2024",
        desc: "Membantu koordinasi event teknis dan workshop programming di lingkungan kampus.",
      },
    ],
  },

  {
    id: 4,
    name: "Fauzan",
    username: "fauzan__",
    email: "fauzan@gmail.com",
    password: "password123",
    phone: "+6281234567890",
    role: "member",
    isActive: true,
    isPublic: true,
    isProfileVerified: true,
    isCVVerified: true,
    isIdentityVerified: true,
    ktp_url: "https://storage.amikom.ac.id/verify/ktp/rosyid-identity.jpg",
    student_card_url: "https://storage.amikom.ac.id/verify/ktm/22-11-xxxx.jpg",
    cv_url: "https://rosyid.dev/files/cv-muhammad-nur-rosyid-2026.pdf",
    verificationDate: "2026-01-05",
    role_display: "OWNER",
    headline:
      "Unity Game Developer | AR/VR Enthusiast | Specialized in Gameplay Programming & Optimization | Informatics Engineering Student",
    about:
      "Mahasiswa Teknik Informatika tahun ke-3 dengan spesialisasi pengembangan Game Engine Unity. Berpengalaman dalam membangun mekanik gameplay yang kompleks, optimasi performa pada perangkat mobile, serta pengembangan teknologi imersif (AR/VR). Memiliki antusiasme tinggi pada Clean Code (C#), Design Patterns, dan integrasi Artificial Intelligence dalam game. Terbiasa bekerja dalam tim dengan metodologi Agile/Scrum.",
    connections: 420,
    connectionList: [46, 4, 5, 42, 45, 101, 202],
    institution: "Universitas Amikom Yogyakarta",
    level: "",
    category: "",
    status: "Siap Magang",
    avatar: "/images/avatar/fatkulamri.webp",
    bannerUrl:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070",
    city: "Sleman",
    district: "Depok",
    address:
      "Jl. Ring Road Utara, Condongcatur, Kec. Depok, Kabupaten Sleman, DIY",
    updatedAt: "1 jam lalu",
    socials: {
      github: "github.com/mnurrosyid",
      linkedin: "linkedin.com/in/mnurrosyid",
      portfolio: "rosyid.dev",
      itchio: "rosyid.itch.io",
      medium: "medium.com/@mnurrosyid",
    },
    internship_activity: [],
    skills: [
      "Unity 3D/2D",
      "C# Programming",
      "Game Physics",
      "AR Foundation",
      "Virtual Reality (Meta Quest)",
      "Version Control (Git/GitHub)",
      "Firebase for Games",
      "Blender 3D Modeling",
      "Shader Graph",
      "Object-Oriented Programming (OOP)",
      "Agile/Scrum Methodology",
      "Unit Testing in Unity",
      "Mobile Optimization (Android/iOS)",
    ],
    experience: [
      {
        title: "Unity Game Programmer Intern",
        organization: "PT Orbit Nasional Edukasi (Indibiz)",
        period: "Februari 2025 - Juni 2025",
        location: "Yogyakarta (Hybrid)",
        desc: "Bertanggung jawab atas pengembangan modul edukasi interaktif berbasis VR. Mengoptimalkan aset 3D untuk performa Meta Quest 2 dan mengimplementasikan sistem interaksi SDK Oculus.",
      },
      {
        title: "Technical Game Developer Mentor",
        organization: "Amikom Computer Club (AMCC)",
        period: "Oktober 2024 - Sekarang",
        location: "Sleman, Yogyakarta",
        desc: "Menyusun silabus dan mengajar materi Unity Fundamental serta C# dasar kepada 50+ anggota komunitas.",
      },
      {
        title: "Freelance Unity Developer",
        organization: "Upwork / Self-Employed",
        period: "Januari 2024 - Sekarang",
        location: "Remote",
        desc: "Menyelesaikan lebih dari 5 proyek berskala kecil hingga menengah, termasuk game casual mobile (Android) dan simulasi arsitektur interaktif.",
      },
      {
        title: "Asisten Praktikum Pemrograman",
        organization: "Universitas Amikom Yogyakarta",
        period: "September 2023 - Januari 2024",
        location: "Yogyakarta",
        desc: "Membimbing 40+ mahasiswa dalam memahami konsep dasar logika pemrograman, struktur data, dan OOP menggunakan bahasa C++.",
      },
    ],

    education: [
      {
        school: "Universitas Amikom Yogyakarta",
        degree: "S1 Teknik Informatika",
        year: "2022 - 2026 (Expected)",
        details:
          "IPK: 3.88 / 4.00. Fokus pada mata kuliah Game Development, Computer Graphics, dan Computer Vision.",
      },
      {
        school: "Bangkit Academy by Google, GoTo, Traveloka",
        degree: "Mobile Development Path",
        year: "2024 - 2024",
        details:
          "Lulusan program MSIB dengan fokus pada pengembangan aplikasi mobile kelas industri.",
      },
      {
        school: "SMK Negeri 2 Depok Sleman (Stembayo)",
        degree: "Teknik Komputer dan Jaringan",
        year: "2019 - 2022",
        details:
          "Lulus dengan fokus pada Infrastruktur Jaringan dan Administrasi Server.",
      },
    ],

    portfolio: [
      {
        title: "Neo-Amikom VR Tour",
        desc: "Aplikasi Virtual Reality untuk tur kampus interaktif. Fitur termasuk teleportasi, UI world-space, dan narasi audio otomatis.",
        tools: ["Unity", "C#", "Oculus SDK", "Blender"],
        link: "https://github.com/rosyid/vr-tour",
      },
      {
        title: "Smart City AR Simulation",
        desc: "Simulasi tata kota menggunakan Augmented Reality yang memungkinkan user memanipulasi objek gedung di atas marker.",
        tools: ["Unity", "ARFoundation", "C#"],
        link: "https://github.com/rosyid/smart-city-ar",
      },
      {
        title: "Cursed Forest: 2D Platformer",
        desc: "Game 2D dengan mekanik pertarungan menggunakan state machine. Mencapai 500+ unduhan dalam bulan pertama.",
        tools: ["Unity", "C#", "Aseprite"],
        link: "https://rosyid.itch.io/cursed-forest",
      },
    ],
    projects: [
      {
        name: "Global Game Jam 2024 Participant",
        link: "https://globalgamejam.org/",
        desc: "Berkontribusi sebagai programmer utama dalam pembuatan game bertema 'Make Me Laugh' dalam waktu 48 jam.",
      },
    ],

    licenses: [
      {
        title: "Unity Certified User: Programmer",
        provider: "Unity Technologies",
        issueDate: "Desember 2024",
        credentialId: "UC-5592-XYZ",
      },
      {
        title: "Dicoding: Menjadi Game Developer Expert",
        provider: "Dicoding Indonesia",
        issueDate: "Agustus 2023",
        credentialId: "DICODING-GD-101",
      },
    ],

    languages: [
      { name: "Bahasa Indonesia", level: "Native / Bilingual Proficiency" },
      {
        name: "English",
        level: "Professional Working Proficiency (TOEFL: 550)",
      },
      {
        name: "Japanese",
        level: "Elementary (N5 Proficiency)",
      },
    ],

    honors_awards: [
      {
        title: "Winner of Amikom Game Jam",
        issuer: "Universitas Amikom Yogyakarta",
        date: "2024",
        description:
          "Juara 1 dalam kategori Gameplay Mechanic terbaik untuk proyek game 3D Puzzle.",
      },
    ],

    volunteering: [
      {
        role: "Core Team Member",
        organization: "Google Developer Student Clubs (GDSC)",
        period: "2023 - 2024",
        desc: "Membantu koordinasi event teknis dan workshop programming di lingkungan kampus.",
      },
    ],
  },
  {
    id: 5,
    name: "Bagus Hidayat",
    username: "devbagus",
    email: "bagus@gmail.com",
    password: "password123",
    phone: "+6281234567890",
    role: "member",
    isActive: true,
    isPublic: true,
    isProfileVerified: true,
    isCVVerified: true,
    isIdentityVerified: true,
    ktp_url: "https://storage.amikom.ac.id/verify/ktp/rosyid-identity.jpg",
    student_card_url: "https://storage.amikom.ac.id/verify/ktm/22-11-xxxx.jpg",
    cv_url: "https://rosyid.dev/files/cv-muhammad-nur-rosyid-2026.pdf",
    verificationDate: "2026-01-05",
    role_display: "OWNER",
    headline:
      "Unity Game Developer | AR/VR Enthusiast | Specialized in Gameplay Programming & Optimization | Informatics Engineering Student",
    about:
      "Mahasiswa Teknik Informatika tahun ke-3 dengan spesialisasi pengembangan Game Engine Unity. Berpengalaman dalam membangun mekanik gameplay yang kompleks, optimasi performa pada perangkat mobile, serta pengembangan teknologi imersif (AR/VR). Memiliki antusiasme tinggi pada Clean Code (C#), Design Patterns, dan integrasi Artificial Intelligence dalam game. Terbiasa bekerja dalam tim dengan metodologi Agile/Scrum.",
    connections: 420,
    connectionList: [46, 4, 5, 42, 45, 101, 202],
    institution: "Universitas Amikom Yogyakarta",
    level: "",
    category: "",
    status: "Siap Magang",
    avatar: "/images/avatar/fatkulamri.webp",
    bannerUrl:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070",
    city: "Sleman",
    district: "Depok",
    address:
      "Jl. Ring Road Utara, Condongcatur, Kec. Depok, Kabupaten Sleman, DIY",
    updatedAt: "1 jam lalu",
    socials: {
      github: "github.com/mnurrosyid",
      linkedin: "linkedin.com/in/mnurrosyid",
      portfolio: "rosyid.dev",
      itchio: "rosyid.itch.io",
      medium: "medium.com/@mnurrosyid",
    },
    internship_activity: [],
    skills: [
      "Unity 3D/2D",
      "C# Programming",
      "Game Physics",
      "AR Foundation",
      "Virtual Reality (Meta Quest)",
      "Version Control (Git/GitHub)",
      "Firebase for Games",
      "Blender 3D Modeling",
      "Shader Graph",
      "Object-Oriented Programming (OOP)",
      "Agile/Scrum Methodology",
      "Unit Testing in Unity",
      "Mobile Optimization (Android/iOS)",
    ],
    experience: [
      {
        title: "Unity Game Programmer Intern",
        organization: "PT Orbit Nasional Edukasi (Indibiz)",
        period: "Februari 2025 - Juni 2025",
        location: "Yogyakarta (Hybrid)",
        desc: "Bertanggung jawab atas pengembangan modul edukasi interaktif berbasis VR. Mengoptimalkan aset 3D untuk performa Meta Quest 2 dan mengimplementasikan sistem interaksi SDK Oculus.",
      },
      {
        title: "Technical Game Developer Mentor",
        organization: "Amikom Computer Club (AMCC)",
        period: "Oktober 2024 - Sekarang",
        location: "Sleman, Yogyakarta",
        desc: "Menyusun silabus dan mengajar materi Unity Fundamental serta C# dasar kepada 50+ anggota komunitas.",
      },
      {
        title: "Freelance Unity Developer",
        organization: "Upwork / Self-Employed",
        period: "Januari 2024 - Sekarang",
        location: "Remote",
        desc: "Menyelesaikan lebih dari 5 proyek berskala kecil hingga menengah, termasuk game casual mobile (Android) dan simulasi arsitektur interaktif.",
      },
      {
        title: "Asisten Praktikum Pemrograman",
        organization: "Universitas Amikom Yogyakarta",
        period: "September 2023 - Januari 2024",
        location: "Yogyakarta",
        desc: "Membimbing 40+ mahasiswa dalam memahami konsep dasar logika pemrograman, struktur data, dan OOP menggunakan bahasa C++.",
      },
    ],

    education: [
      {
        school: "Universitas Amikom Yogyakarta",
        degree: "S1 Teknik Informatika",
        year: "2022 - 2026 (Expected)",
        details:
          "IPK: 3.88 / 4.00. Fokus pada mata kuliah Game Development, Computer Graphics, dan Computer Vision.",
      },
      {
        school: "Bangkit Academy by Google, GoTo, Traveloka",
        degree: "Mobile Development Path",
        year: "2024 - 2024",
        details:
          "Lulusan program MSIB dengan fokus pada pengembangan aplikasi mobile kelas industri.",
      },
      {
        school: "SMK Negeri 2 Depok Sleman (Stembayo)",
        degree: "Teknik Komputer dan Jaringan",
        year: "2019 - 2022",
        details:
          "Lulus dengan fokus pada Infrastruktur Jaringan dan Administrasi Server.",
      },
    ],

    portfolio: [
      {
        title: "Neo-Amikom VR Tour",
        desc: "Aplikasi Virtual Reality untuk tur kampus interaktif. Fitur termasuk teleportasi, UI world-space, dan narasi audio otomatis.",
        tools: ["Unity", "C#", "Oculus SDK", "Blender"],
        link: "https://github.com/rosyid/vr-tour",
      },
      {
        title: "Smart City AR Simulation",
        desc: "Simulasi tata kota menggunakan Augmented Reality yang memungkinkan user memanipulasi objek gedung di atas marker.",
        tools: ["Unity", "ARFoundation", "C#"],
        link: "https://github.com/rosyid/smart-city-ar",
      },
      {
        title: "Cursed Forest: 2D Platformer",
        desc: "Game 2D dengan mekanik pertarungan menggunakan state machine. Mencapai 500+ unduhan dalam bulan pertama.",
        tools: ["Unity", "C#", "Aseprite"],
        link: "https://rosyid.itch.io/cursed-forest",
      },
    ],
    projects: [
      {
        name: "Global Game Jam 2024 Participant",
        link: "https://globalgamejam.org/",
        desc: "Berkontribusi sebagai programmer utama dalam pembuatan game bertema 'Make Me Laugh' dalam waktu 48 jam.",
      },
    ],

    licenses: [
      {
        title: "Unity Certified User: Programmer",
        provider: "Unity Technologies",
        issueDate: "Desember 2024",
        credentialId: "UC-5592-XYZ",
      },
      {
        title: "Dicoding: Menjadi Game Developer Expert",
        provider: "Dicoding Indonesia",
        issueDate: "Agustus 2023",
        credentialId: "DICODING-GD-101",
      },
    ],

    languages: [
      { name: "Bahasa Indonesia", level: "Native / Bilingual Proficiency" },
      {
        name: "English",
        level: "Professional Working Proficiency (TOEFL: 550)",
      },
      {
        name: "Japanese",
        level: "Elementary (N5 Proficiency)",
      },
    ],

    honors_awards: [
      {
        title: "Winner of Amikom Game Jam",
        issuer: "Universitas Amikom Yogyakarta",
        date: "2024",
        description:
          "Juara 1 dalam kategori Gameplay Mechanic terbaik untuk proyek game 3D Puzzle.",
      },
    ],

    volunteering: [
      {
        role: "Core Team Member",
        organization: "Google Developer Student Clubs (GDSC)",
        period: "2023 - 2024",
        desc: "Membantu koordinasi event teknis dan workshop programming di lingkungan kampus.",
      },
    ],
  },
  {
    id: 41,
    name: "Salsabila Putri",
    username: "salsaputri",
    email: "salsabila@gmail.com",
    password: "password123",
    role: ["member"],
    isActive: true,
    isPublic: false,
    role_display: "Frontend Web Engineer",
    headline:
      "React & Next.js Enthusiast | Frontend Developer Intern at Tokopedia | Informatics Student",
    about:
      "Mahasiswa tingkat akhir yang fokus pada pengembangan antarmuka web yang performan dan aksesibel. Berpengalaman dalam membangun Dashboard kompleks menggunakan React, Tailwind CSS, dan TypeScript. Senang mengeksplorasi optimasi Core Web Vitals.",
    connections: 420,
    connectionList: [1, 4, 5, 42, 45], // Terhubung dengan Rosyid, Siti Aminah, Budi, dll.
    institution: "Universitas Indonesia",
    level: "Semester 8",
    category: "Mahasiswa",
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Redux State Management",
      "Jest Testing",
    ],
    status: "Mencari Kerja",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    bannerUrl:
      "https://images.unsplash.com/photo-1517134191118-9d595e4c8c2b?q=80&w=2070",
    city: "Depok",
    district: "Beji",
    updatedAt: "15 menit lalu",
    currentOrg: {
      name: "Tokopedia",
      logo: "TKP",
      role: "Frontend Engineer Intern",
    },
    experience: [
      {
        title: "Frontend Engineer Intern",
        organization: "Tokopedia",
        period: "Mei 2024 - Sekarang",
        location: "Jakarta (Remote)",
        desc: "Mengembangkan komponen UI reusable untuk sistem desain internal. Berkolaborasi dengan tim produk untuk migrasi halaman dari React ke Next.js App Router.",
      },
    ],
    education: [
      {
        school: "Universitas Indonesia",
        degree: "S1 Teknik Informatika",
        year: "2021 - 2025",
        details: "IPK 3.92. Aktif dalam organisasi Computer Science Community.",
      },
    ],
    portfolio: [
      {
        title: "E-Commerce Dashboard",
        desc: "Dashboard admin untuk manajemen stok dan laporan penjualan real-time dengan integrasi grafik.",
        tools: ["React", "Next.js", "Recharts", "Tailwind"],
        link: "https://github.com/salsa/dash-shop",
      },
    ],
    projects: [
      {
        name: "E-Commerce Dashboard",
        link: "https://github.com/salsa/dash-shop",
        desc: "Dashboard admin untuk manajemen stok dan laporan penjualan real-time.",
      },
    ],
    licenses: [
      {
        title: "Meta Front-End Developer Professional Certificate",
        provider: "Coursera",
        issueDate: "Januari 2024",
        credentialId: "META-FRONT-99",
      },
    ],
    languages: [
      { name: "Indonesia", level: "Native" },
      { name: "English", level: "Professional" },
    ],
    socials: {
      github: "github.com/salsaputri",
      linkedin: "linkedin.com/in/salsaputri",
    },
  },

  {
    id: 42,
    name: "Aditya Pratama",
    username: "adityap",
    email: "aditya.p@gmail.com",
    password: "password123",
    role: ["member", "developer"],
    isActive: true,
    isPublic: true,
    role_display: "DevOps & Cloud Engineer",
    headline: "Cloud Architect Enthusiast | AWS Certified | Linux SysAdmin",
    about:
      "Sangat antusias dengan infrastruktur sebagai kode (IaC) dan otomatisasi CI/CD. Membantu startup dalam mengelola skalabilitas server di AWS dan Google Cloud.",
    connections: 312,
    connectionList: [3, 12, 14, 41, 46],
    institution: "Institut Teknologi Bandung",
    level: "Semester 6",
    category: "Mahasiswa",
    skills: [
      "Docker",
      "Kubernetes",
      "AWS",
      "Terraform",
      "Nginx",
      "CI/CD Jenkins",
    ],
    status: "Siap Magang",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
    bannerUrl:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072",
    city: "Bandung",
    district: "Coblong",
    updatedAt: "30 menit lalu",
    currentOrg: {
      name: "ITB Cloud Computing Club",
      logo: "ITB",
      role: "Lead Infrastructure",
    },
    experience: [
      {
        title: "Cloud Intern",
        organization: "Gojek",
        period: "Februari 2025 - Juni 2025",
        location: "Jakarta",
        desc: "Mengelola monitoring cluster Kubernetes menggunakan Prometheus dan Grafana.",
      },
    ],
    education: [
      {
        school: "ITB",
        degree: "S1 Teknik Elektro",
        year: "2022 - 2026",
        details: "Fokus pada Sistem Komputer dan Jaringan.",
      },
    ],
    portfolio: [
      {
        title: "Auto-Deploy Script",
        desc: "Bash script untuk automasi deployment aplikasi Node.js ke VPS Linux dengan Docker Compose.",
        tools: ["Bash", "Docker", "Linux", "CI/CD"],
        link: "https://github.com/adit/deployer",
      },
    ],
    projects: [
      {
        name: "Auto-Deploy Script",
        link: "https://github.com/adit/deployer",
        desc: "Bash script untuk automasi deployment aplikasi Node.js ke VPS.",
      },
    ],
    licenses: [
      {
        title: "AWS Certified Cloud Practitioner",
        provider: "Amazon Web Services",
        issueDate: "Maret 2024",
        credentialId: "AWS-CCP-123",
      },
    ],
    languages: [
      { name: "Indonesia", level: "Native" },
      { name: "English", level: "Professional" },
    ],
    socials: {
      github: "github.com/adityap",
      linkedin: "linkedin.com/in/adityap",
    },
  },

  {
    id: 43,
    name: "Dian Sastro",
    username: "diansastro",
    email: "dian.s@gmail.com",
    password: "password123",
    role: ["member"],
    isActive: true,
    isPublic: true,
    role_display: "UX Researcher",
    headline: "User Research | Psychology Student | Empathizing with Users",
    about:
      "Menjembatani kebutuhan pengguna dengan tujuan bisnis melalui riset kualitatif dan kuantitatif. Berpengalaman dalam melakukan usability testing dan interview mendalam.",
    connections: 245,
    connectionList: [4, 7, 15, 41, 49],
    institution: "Universitas Gadjah Mada",
    level: "Semester 7",
    category: "Mahasiswa",
    skills: [
      "User Interview",
      "Usability Testing",
      "Survey Design",
      "Data Analysis",
      "Figma",
    ],
    status: "Siap Magang",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400",
    city: "Yogyakarta",
    district: "Depok",
    updatedAt: "1 jam lalu",
    currentOrg: {
      name: "UGM UX Society",
      logo: "UGM",
      role: "Head of Research",
    },
    experience: [
      {
        title: "UX Research Intern",
        organization: "Traveloka",
        period: "Agustus 2024 - Januari 2025",
        location: "Jakarta (Hybrid)",
        desc: "Melakukan user testing untuk fitur baru di aplikasi Traveloka Eat.",
      },
    ],
    education: [
      {
        school: "UGM",
        degree: "S1 Psikologi",
        year: "2021 - 2025",
        details:
          "Menerapkan prinsip psikologi kognitif ke dalam desain antarmuka.",
      },
    ],
    portfolio: [
      {
        title: "Mental Health App Research",
        desc: "Riset mendalam mengenai pola interaksi pengguna pada aplikasi kesehatan mental menggunakan metode usability testing.",
        tools: ["Figma", "Maze", "Google Forms", "NVivo"],
        link: "#",
      },
    ],
    projects: [
      {
        name: "Mental Health App Research",
        link: "#",
        desc: "Riset mendalam mengenai pola interaksi pengguna pada aplikasi kesehatan mental.",
      },
    ],
    licenses: [
      {
        title: "Google UX Design",
        provider: "Coursera",
        issueDate: "2023",
        credentialId: "G-UX-001",
      },
    ],
    languages: [
      { name: "Indonesia", level: "Native" },
      { name: "English", level: "Fluent" },
    ],
    socials: {
      linkedin: "linkedin.com/in/diansastro",
    },
  },

  {
    id: 44,
    name: "Bagas Kara",
    username: "bagaskara",
    email: "bagas@gmail.com",
    password: "password123",
    role: ["member"],
    isActive: true,
    isPublic: true,
    role_display: "Android Developer",
    headline: "Native Android Enthusiast | Kotlin & Jetpack Compose",
    about:
      "Siswa SMK yang fokus pada mobile development. Senang membangun aplikasi yang bersih dan mudah digunakan dengan tren teknologi Android terbaru.",
    connections: 88,
    connectionList: [2, 5, 6, 10, 50],
    institution: "SMK Negeri 2 Surakarta",
    level: "Kelas 12",
    category: "Siswa",
    skills: [
      "Kotlin",
      "Android Studio",
      "Jetpack Compose",
      "Retrofit",
      "MVVM Architecture",
    ],
    status: "Siap Magang (PKL)",
    avatar:
      "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400",
    city: "Surakarta",
    district: "Banjarsari",
    updatedAt: "2 jam lalu",
    currentOrg: {
      name: "SMKN 2 Tech Club",
      logo: "SMK",
      role: "Mobile Lead",
    },
    experience: [
      {
        title: "Freelance Android Dev",
        organization: "Local Client",
        period: "2024",
        location: "Surakarta",
        desc: "Membuat aplikasi manajemen inventaris untuk UMKM lokal.",
      },
    ],
    education: [
      {
        school: "SMK Negeri 2 Surakarta",
        degree: "Rekayasa Perangkat Lunak",
        year: "2022 - 2025",
        details: "Peringkat 3 paralel di jurusan RPL.",
      },
    ],
    portfolio: [
      {
        title: "School Attendance App",
        desc: "Aplikasi absensi siswa berbasis koordinat GPS dan scan barcode untuk keamanan data presensi.",
        tools: ["Kotlin", "Firebase", "Google Maps API"],
        link: "github.com/bagas/absen",
      },
    ],
    projects: [
      {
        name: "School Attendance App",
        link: "github.com/bagas/absen",
        desc: "Aplikasi absensi siswa berbasis koordinat GPS.",
      },
    ],
    licenses: [
      {
        title: "Android Dasar",
        provider: "Dicoding",
        issueDate: "2023",
        credentialId: "DIC-AND-1",
      },
    ],
    languages: [{ name: "Indonesia", level: "Native" }],
    socials: {
      github: "github.com/bagaskara",
    },
  },

  {
    id: 45,
    name: "Fitriani",
    username: "fitriani",
    email: "fitri@gmail.com",
    password: "password123",
    role: ["member"],
    isActive: true,
    isPublic: true,
    role_display: "Data Scientist",
    headline: "Data Science Student | Python, R & Machine Learning Specialist",
    about:
      "Mahasiswa Statistika yang beralih ke dunia Data Science. Fokus pada analisis prediktif dan visualisasi data untuk pengambilan keputusan.",
    connections: 189,
    connectionList: [8, 9, 41, 48],
    institution: "IPB University",
    level: "Semester 6",
    category: "Mahasiswa",
    skills: [
      "Python",
      "R Programming",
      "Scikit-Learn",
      "Tableau",
      "Statistical Analysis",
    ],
    status: "Siap Magang",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400",
    city: "Bogor",
    district: "Dramaga",
    updatedAt: "5 jam lalu",
    currentOrg: {
      name: "IPB Data Lab",
      logo: "IPB",
      role: "Research Assistant",
    },
    experience: [
      {
        title: "Data Analyst Intern",
        organization: "BPS (Badan Pusat Statistik)",
        period: "Juni 2024 - Agustus 2024",
        location: "Jakarta",
        desc: "Membantu cleaning data sensus ekonomi dan memvisualisasikan tren tahunan.",
      },
    ],
    education: [
      {
        school: "IPB University",
        degree: "S1 Statistika dan Sains Data",
        year: "2022 - 2026",
        details: "Mendalami statistik bayesian dan komputasi modern.",
      },
    ],
    portfolio: [
      {
        title: "Agriculture Yield Prediction",
        desc: "Model Machine Learning untuk memprediksi hasil panen berdasarkan curah hujan dan kadar hara tanah.",
        tools: ["Python", "Scikit-Learn", "Pandas", "Matplotlib"],
        link: "#",
      },
    ],
    projects: [
      {
        name: "Agriculture Yield Prediction",
        link: "#",
        desc: "Model ML untuk memprediksi hasil panen berdasarkan curah hujan.",
      },
    ],
    licenses: [
      {
        title: "Data Science Specialization",
        provider: "Johns Hopkins University",
        issueDate: "2024",
        credentialId: "JH-DS-442",
      },
    ],
    languages: [
      { name: "Indonesia", level: "Native" },
      { name: "English", level: "Intermediate" },
    ],
    socials: {
      linkedin: "linkedin.com/in/fitriani",
    },
  },

  {
    id: 46,
    name: "Eko Prasetyo",
    username: "ekopras",
    email: "eko@gmail.com",
    password: "password123",
    role: ["member"],
    isActive: true,
    isPublic: true,
    role_display: "Fullstack Developer",
    headline:
      "Building Scalable Apps with Laravel & Vue.js | Open Source Contributor",
    about:
      "Developer yang senang bekerja di seluruh lapisan aplikasi. Fokus utama pada performa backend namun tetap memperhatikan detail di frontend.",
    connections: 560,
    connectionList: [3, 5, 10, 42, 47, 50],
    institution: "Universitas Bina Nusantara",
    level: "Semester 7",
    category: "Mahasiswa",
    skills: ["Laravel", "Vue.js", "MySQL", "Redis", "Tailwind CSS", "Git"],
    status: "Mencari Kerja",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
    city: "Jakarta Barat",
    district: "Palmerah",
    updatedAt: "10 menit lalu",
    currentOrg: {
      name: "Binus Tech",
      logo: "BINUS",
      role: "Senior Developer",
    },
    experience: [
      {
        title: "Fullstack Web Developer",
        organization: "Digital Agency Jakarta",
        period: "2023 - Sekarang",
        location: "Jakarta",
        desc: "Membangun sistem CMS kustom untuk berbagai klien korporat.",
      },
    ],
    education: [
      {
        school: "Binus University",
        degree: "S1 Sistem Informasi",
        year: "2021 - 2025",
        details: "Spesialisasi Enterprise Systems.",
      },
    ],
    portfolio: [
      {
        title: "Koperasi Online",
        desc: "Sistem simpan pinjam digital dengan audit trail lengkap dan dashboard keuangan otomatis.",
        tools: ["Laravel", "Vue.js", "MySQL", "Tailwind"],
        link: "github.com/eko/koperasi",
      },
    ],
    projects: [
      {
        name: "Koperasi Online",
        link: "github.com/eko/koperasi",
        desc: "Sistem simpan pinjam digital dengan audit trail lengkap.",
      },
    ],
    licenses: [
      {
        title: "Laravel Advanced",
        provider: "Laracasts",
        issueDate: "2023",
        credentialId: "LC-889",
      },
    ],
    languages: [
      { name: "Indonesia", level: "Native" },
      { name: "English", level: "Fluent" },
    ],
    socials: {
      github: "github.com/ekopras",
      linkedin: "linkedin.com/in/ekopras",
    },
  },

  {
    id: 47,
    name: "Maya Sari",
    username: "mayasari",
    email: "maya@gmail.com",
    password: "password123",
    role: ["member"],
    isActive: true,
    isPublic: true,
    role_display: "Cyber Security Analyst",
    headline: "Ethical Hacker | CompTIA Security+ Certified | IT Student",
    about:
      "Berfokus pada keamanan web dan penetration testing. Membantu organisasi menemukan celah sebelum pihak tidak bertanggung jawab melakukannya.",
    connections: 156,
    connectionList: [12, 14, 42, 46],
    institution: "Institut Teknologi Sepuluh Nopember",
    level: "Semester 5",
    category: "Mahasiswa",
    skills: [
      "Ethical Hacking",
      "Burp Suite",
      "Metasploit",
      "Python Security",
      "Network Security",
    ],
    status: "Siap Magang",
    avatar: "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=400",
    city: "Surabaya",
    district: "Sukolilo",
    updatedAt: "1 jam lalu",
    currentOrg: {
      name: "ITS Cyber Security Team",
      logo: "ITS",
      role: "Member",
    },
    experience: [
      {
        title: "Bug Bounty Hunter",
        organization: "HackerOne",
        period: "2023 - Sekarang",
        location: "Remote",
        desc: "Melaporkan kerentanan XSS dan SQL Injection di platform publik.",
      },
    ],
    education: [
      {
        school: "ITS Surabaya",
        degree: "S1 Teknologi Informasi",
        year: "2022 - 2026",
        details: "Fokus pada Keamanan Siber dan Forensik Digital.",
      },
    ],
    portfolio: [
      {
        title: "HoneyPot Script",
        desc: "Script berbasis Python untuk mendeteksi upaya login SSH yang mencurigakan dan mencatat log penyerang.",
        tools: ["Python", "Linux", "Networking"],
        link: "github.com/maya/honeypot",
      },
    ],
    projects: [
      {
        name: "HoneyPot Script",
        link: "github.com/maya/honeypot",
        desc: "Script sederhana untuk mendeteksi upaya login SSH yang mencurigakan.",
      },
    ],
    licenses: [
      {
        title: "CompTIA Security+",
        provider: "CompTIA",
        issueDate: "2024",
        credentialId: "SEC-PLUS-ABC",
      },
    ],
    languages: [
      { name: "Indonesia", level: "Native" },
      { name: "English", level: "Professional" },
    ],
    socials: {
      linkedin: "linkedin.com/in/mayasari",
    },
  },

  {
    id: 48,
    name: "Rizky Ramadhan",
    username: "rizkyr",
    email: "rizky.r@gmail.com",
    password: "password123",
    role: ["member"],
    isActive: true,
    isPublic: true,
    role_display: "AI/ML Engineer",
    headline:
      "Machine Learning Enthusiast | Computer Vision Specialist | Amikom Student",
    about:
      "Mempelajari bagaimana AI dapat membantu kehidupan manusia sehari-hari, terutama melalui pemrosesan gambar dan video.",
    connections: 320,
    connectionList: [1, 9, 45], // Terhubung dengan Rosyid (Amikom)
    institution: "Universitas Amikom Yogyakarta",
    level: "Semester 6",
    category: "Mahasiswa",
    skills: ["PyTorch", "OpenCV", "FastAPI", "Numpy", "Deep Learning"],
    status: "Siap Magang",
    avatar:
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400",
    city: "Yogyakarta",
    district: "Sleman",
    updatedAt: "Baru saja",
    currentOrg: {
      name: "AI Research Lab Amikom",
      logo: "AMK",
      role: "Lead Researcher",
    },
    experience: [
      {
        title: "AI Project Lead",
        organization: "Amikom Project",
        period: "2024",
        location: "Yogyakarta",
        desc: "Mengembangkan sistem pengenalan wajah untuk akses pintu laboratorium.",
      },
    ],
    education: [
      {
        school: "Universitas Amikom Yogyakarta",
        degree: "S1 Informatika",
        year: "2022 - 2026",
        details: "IPK 3.85. Aktif di komunitas riset AI.",
      },
    ],
    portfolio: [
      {
        title: "Traffic Counter AI",
        desc: "Sistem penghitung jumlah kendaraan secara real-time menggunakan model YOLOv8 untuk manajemen lalu lintas.",
        tools: ["Python", "YOLOv8", "OpenCV", "FastAPI"],
        link: "#",
      },
    ],
    projects: [
      {
        name: "Traffic Counter AI",
        link: "#",
        desc: "Sistem penghitung jumlah kendaraan secara real-time menggunakan YOLOv8.",
      },
    ],
    licenses: [
      {
        title: "TensorFlow Developer",
        provider: "DeepLearning.AI",
        issueDate: "2024",
        credentialId: "TF-CERT-1",
      },
    ],
    languages: [
      { name: "Indonesia", level: "Native" },
      { name: "English", level: "Intermediate" },
    ],
    socials: {
      github: "github.com/rizkyr",
    },
  },

  {
    id: 49,
    name: "Indah Permata",
    username: "indahp",
    email: "indah@gmail.com",
    password: "password123",
    role: ["member"],
    isActive: true,
    isPublic: true,
    role_display: "Game Designer",
    headline:
      "Narrative Designer | Indie Game Enthusiast | ISI Yogyakarta Student",
    about:
      "Percaya bahwa game adalah medium bercerita yang paling kuat. Fokus pada world-building dan mekanik gameplay yang mendukung narasi.",
    connections: 112,
    connectionList: [1, 13, 43],
    institution: "ISI Yogyakarta",
    level: "Semester 8",
    category: "Mahasiswa",
    skills: [
      "Game Design Document (GDD)",
      "Unity Basic",
      "Twine",
      "Narrative Writing",
      "Adobe Photoshop",
    ],
    status: "Mencari Kerja",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
    city: "Bantul",
    district: "Sewon",
    updatedAt: "3 jam lalu",
    currentOrg: {
      name: "Indie Game Studio",
      logo: "IGS",
      role: "Narrative Lead",
    },
    experience: [
      {
        title: "Junior Designer",
        organization: "Digital Creative Lab",
        period: "2023 - 2024",
        location: "Yogyakarta",
        desc: "Menyusun skenario untuk game edukasi sejarah Indonesia.",
      },
    ],
    education: [
      {
        school: "ISI Yogyakarta",
        degree: "S1 Desain Komunikasi Visual",
        year: "2020 - 2024",
        details: "Fokus pada Media Baru dan Interaktivitas.",
      },
    ],
    portfolio: [
      {
        title: "The Silent Forest",
        desc: "Game petualangan naratif dengan fokus pada atmosfer dan teka-teki lingkungan.",
        tools: ["Unity", "Twine", "Photoshop"],
        link: "itch.io/silent-forest",
      },
    ],
    projects: [
      {
        name: "The Silent Forest",
        link: "itch.io/silent-forest",
        desc: "Game petualangan naratif dengan fokus pada atmosfer dan teka-teki.",
      },
    ],
    licenses: [
      {
        title: "Game Design Foundations",
        provider: "Coursera",
        issueDate: "2022",
        credentialId: "GD-ISI-1",
      },
    ],
    languages: [
      { name: "Indonesia", level: "Native" },
      { name: "English", level: "Professional" },
    ],
    socials: {
      itchio: "indah.itch.io",
      linkedin: "linkedin.com/in/indahp",
    },
  },
  {
    id: 50,
    name: "Taufik Hidayat",
    username: "taufikh",
    email: "taufik@gmail.com",
    password: "password123",
    role: ["member"],
    isActive: true,
    isPublic: true,
    role_display: "Backend Engineer",
    headline: "Node.js & Go Developer | Microservices Enthusiast",
    about:
      "Menyukai tantangan dalam mengoptimalkan query database dan membangun sistem yang tahan banting terhadap traffic tinggi.",
    connections: 278,
    connectionList: [3, 42, 44, 46],
    institution: "Universitas Airlangga",
    level: "Semester 6",
    category: "Mahasiswa",
    skills: [
      "Node.js",
      "Golang",
      "PostgreSQL",
      "RabbitMQ",
      "GraphQL",
      "Docker",
    ],
    status: "Siap Magang",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400",
    city: "Surabaya",
    district: "Gubeng",
    updatedAt: "12 jam lalu",
    currentOrg: {
      name: "Unair Tech Community",
      logo: "UNAIR",
      role: "Core Member",
    },
    experience: [
      {
        title: "Backend Intern",
        organization: "Fintech Startup",
        period: "Februari 2025 - Sekarang",
        location: "Remote",
        desc: "Mengimplementasikan sistem payment gateway menggunakan Stripe API.",
      },
    ],
    education: [
      {
        school: "Universitas Airlangga",
        degree: "S1 Teknologi Informasi",
        year: "2022 - 2026",
        details: "Fokus pada Rekayasa Perangkat Lunak.",
      },
    ],
    portfolio: [
      {
        title: "Microservice Boilerplate",
        desc: "Template backend menggunakan Go dengan prinsip Clean Architecture dan integrasi Docker.",
        tools: ["Golang", "Docker", "PostgreSQL", "Redis"],
        link: "github.com/taufik/go-base",
      },
    ],
    projects: [
      {
        name: "Microservice Boilerplate",
        link: "github.com/taufik/go-base",
        desc: "Template backend menggunakan Go dengan prinsip Clean Architecture.",
      },
    ],
    licenses: [
      {
        title: "Backend Development",
        provider: "Dicoding",
        issueDate: "2024",
        credentialId: "DIC-BACK-9",
      },
    ],
    languages: [
      { name: "Indonesia", level: "Native" },
      { name: "English", level: "Professional" },
    ],
    socials: {
      github: "github.com/taufikh",
      linkedin: "linkedin.com/in/taufikh",
    },
  },
];

export const checkAccess = (allowedRoles, userRole) => {
  if (!allowedRoles) return true;
  if (allowedRoles.includes("all")) return true;
  if (Array.isArray(userRole)) {
    return userRole.some((role) => allowedRoles.includes(role));
  }
  return allowedRoles.includes(userRole);
};
