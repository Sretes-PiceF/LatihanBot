// data/blog.js
import { users } from "./users";

export const BLOG_POSTS = [
  {
    id: 1,
    title: "Menguasai Arsitektur Microservices dengan Golang",
    subtitle:
      "Panduan komprehensif memecah monolitik menjadi layanan mikro yang scalable.",
    category: "Engineering",
    authorId: 3,
    date: "2025-12-25T10:00:00",
    readTime: "8 min read",
    status: "public",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200",
    tags: ["Golang", "Microservices", "Backend"],
    stats: { likes: 1240, comments: 45 },
    content: `
      Arsitektur microservices telah merevolusi cara perusahaan besar membangun dan mengelola perangkat lunak mereka. Berbeda dengan arsitektur monolitik tradisional di mana seluruh fungsi aplikasi digabungkan dalam satu unit tunggal, microservices memecah aplikasi menjadi sekumpulan layanan kecil yang saling berkomunikasi.

      ### Mengapa Memilih Golang?
      Golang (atau Go) dirancang oleh Google untuk menangani konkurensi dengan sangat efisien. Beberapa alasan mengapa Go menjadi pilihan utama untuk microservices adalah:
      - **Goroutines:** Ringan dan memungkinkan ribuan proses berjalan secara paralel.
      - **Statically Typed:** Mengurangi bug pada saat runtime karena pengecekan tipe data yang ketat.
      - **Binary Tunggal:** Memudahkan proses deployment di lingkungan Docker atau Kubernetes tanpa dependensi eksternal yang rumit.

      ### Langkah Strategis Migrasi
      1. **Identifikasi Domain:** Gunakan pendekatan Domain-Driven Design (DDD) untuk menentukan batas antar layanan agar tidak terjadi ketergantungan yang tumpang tindih.
      2. **Komunikasi Antar Layanan:** Tentukan apakah akan menggunakan REST API untuk kemudahan atau gRPC yang jauh lebih cepat untuk komunikasi internal tim.
      3. **Manajemen Database:** Setiap layanan harus memiliki database sendiri untuk menjaga otonomi data dan menghindari single point of failure.

      Dengan menerapkan microservices menggunakan Go, tim pengembang dapat melakukan rilis fitur lebih cepat tanpa harus khawatir merusak bagian aplikasi lainnya secara keseluruhan.
    `,
  },
  {
    id: 2,
    title: "Membangun Game VR Pertama Anda di Unity",
    subtitle:
      "Langkah awal memahami environment 3D dan interaksi Virtual Reality.",
    category: "Game Dev",
    authorId: 1,
    date: "2025-12-24T14:30:00",
    readTime: "12 min read",
    status: "public",
    image:
      "https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?q=80&w=1200",
    tags: ["Unity", "VR", "C#"],
    stats: { likes: 850, comments: 22 },
    content: `
      Virtual Reality (VR) menawarkan pengalaman imersif yang tidak bisa diberikan oleh media lain. Membangun game VR mungkin terlihat menakutkan bagi pemula, namun dengan Unity, proses ini menjadi jauh lebih terstruktur melalui XR Interaction Toolkit.

      ### Persiapan Environment
      Hal pertama yang perlu Anda lakukan adalah menginstal Unity Hub dan versi LTS terbaru. Pastikan Anda juga menginstal modul **Android Build Support** jika Anda menargetkan perangkat mandiri seperti Meta Quest 2 atau 3.

      ### Memahami XR Interaction Toolkit
      Unity menyediakan paket bernama XR Interaction Toolkit yang memudahkan pengembang untuk:
      - **Locomotion:** Menangani pergerakan pemain seperti teleportasi atau pergerakan halus menggunakan joystick.
      - **Interactables:** Membuat objek yang bisa diambil, dilempar, atau diputar oleh tangan virtual pemain.
      - **Vision Tracking:** Deteksi posisi kepala pemain untuk menyesuaikan sudut pandang kamera secara real-time.

      ### Tantangan Desain dalam VR
      Satu hal yang paling krusial dalam VR adalah meminimalkan *motion sickness*. Hindari akselerasi kamera yang tiba-tiba dan pastikan frame rate tetap stabil di angka minimum 72fps. Tanpa optimasi yang baik, pemain akan merasa pusing hanya dalam hitungan menit penggunaan.
    `,
  },
  {
    id: 3,
    title: "Psikologi Warna dalam UI Design Modern",
    subtitle:
      "Bagaimana warna orange dan gelap mempengaruhi keputusan pengguna.",
    category: "Design",
    authorId: 4,
    date: "2025-12-23T09:15:00",
    readTime: "5 min read",
    status: "public",
    image:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1200",
    tags: ["UI/UX", "Design", "Psychology"],
    stats: { likes: 2100, comments: 89 },
    content: `
      Warna bukan sekadar elemen estetika; warna adalah alat komunikasi bawah sadar yang sangat kuat. Dalam UI design modern, pemilihan palet warna dapat menentukan keberhasilan konversi sebuah aplikasi.

      ### Kekuatan Warna Orange
      Orange sering diasosiasikan dengan kreativitas, energi, dan keramahan. Dalam konteks aplikasi teknologi, orange digunakan untuk menarik perhatian (Call to Action) tanpa memberikan kesan "peringatan keras" seperti warna merah. Ini menciptakan rasa urgensi yang positif bagi pengguna.

      ### Dominasi Dark Mode
      Trend Dark Mode bukan hanya soal gaya. Secara psikologis, latar belakang gelap mengurangi kelelahan mata (eye strain) dan memberikan kesan eksklusif serta profesional. Dari sisi teknis, pada layar OLED, penggunaan warna hitam murni dapat menghemat daya baterai secara signifikan karena pixel yang benar-benar mati.

      ### Tips Menentukan Palet
      Selalu gunakan aturan 60-30-10: 60% warna dominan, 30% warna sekunder, dan 10% warna aksen (seperti orange). Pastikan juga kontras warna Anda memenuhi standar WCAG agar aplikasi dapat digunakan oleh orang dengan gangguan penglihatan warna.
    `,
  },
  {
    id: 4,
    title: "Persiapan PKL untuk Siswa SMK RPL",
    subtitle:
      "Tips sukses mendapatkan tempat magang di perusahaan tech startup.",
    category: "Career",
    authorId: 2,
    date: "2025-12-22T16:45:00",
    readTime: "6 min read",
    status: "public",
    image:
      "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1200",
    tags: ["SMK", "Internship", "Career"],
    stats: { likes: 430, comments: 15 },
    content: `
      Praktik Kerja Lapangan (PKL) adalah jembatan pertama bagi siswa SMK untuk merasakan dunia kerja yang sesungguhnya. Bagi siswa Rekayasa Perangkat Lunak (RPL), mendapatkan tempat di startup adalah impian sekaligus tantangan besar.

      ### Apa yang Dicari Startup?
      Perusahaan tech tidak mengharapkan Anda sudah menjadi senior, tetapi mereka sangat menghargai:
      - **Kemauan Belajar:** Apakah Anda punya proyek sampingan di luar tugas sekolah?
      - **Logika Dasar:** Penguasaan algoritma dasar jauh lebih penting daripada sekadar hafal sintaks satu bahasa pemrograman.
      - **Etika Komunikasi:** Kemampuan bertanya yang efektif dan menerima feedback adalah kunci sukses selama magang.

      ### Dokumen Penting
      Pastikan CV Anda mencantumkan link **GitHub** yang aktif. Startup ingin melihat bagaimana Anda menulis kode, bukan hanya daftar nilai di sekolah. Sertakan juga portfolio project meskipun itu hanya aplikasi sederhana seperti kalkulator atau landing page responsif.

      Jangan pernah takut mengirim pendaftaran ke banyak tempat. Setiap interview adalah sarana latihan untuk memperkuat kepercayaan diri Anda di depan recruiter.
    `,
  },
  {
    id: 5,
    title: "Optimasi Query PostgreSQL untuk High Traffic",
    subtitle:
      "Teknik indexing dan connection pooling untuk backend yang handal.",
    category: "Engineering",
    authorId: 3,
    date: "2025-12-21T08:20:00",
    readTime: "9 min read",
    status: "public",
    image:
      "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?q=80&w=1200",
    tags: ["Database", "SQL", "Backend"],
    stats: { likes: 980, comments: 31 },
    content: `
      Database seringkali menjadi titik lemah (bottleneck) ketika aplikasi mulai mendapatkan lonjakan traffic. PostgreSQL adalah database yang sangat handal, namun membutuhkan optimasi khusus untuk menangani ribuan request per detik.

      ### Penggunaan Indexing yang Bijak
      Indexing adalah cara tercepat untuk mempercepat pencarian data. Namun, terlalu banyak index akan memperlambat proses penulisan data (INSERT/UPDATE). Gunakan **Partial Index** untuk kolom yang sering dicari dengan nilai tertentu guna menghemat ukuran penyimpanan.

      ### Connection Pooling dengan PgBouncer
      Membuka koneksi baru ke database membutuhkan sumber daya CPU yang besar. Dengan menggunakan **PgBouncer**, Anda dapat mengelola ribuan koneksi dari aplikasi ke database dengan menggunakan kumpulan koneksi (pool) yang sudah ada, sehingga beban server tetap stabil.

      ### Menganalisis Query dengan EXPLAIN
      Selalu gunakan perintah \`EXPLAIN ANALYZE\` sebelum merilis query baru ke produksi. Ini membantu Anda memahami apakah PostgreSQL melakukan "Sequential Scan" (lambat) atau "Index Scan" (cepat). Optimasi query di level database seringkali memberikan dampak performa yang lebih besar daripada optimasi kode aplikasi.
    `,
  },
  {
    id: 6,
    title: "Memulai Flutter untuk Aplikasi Cross-Platform",
    subtitle: "Mengapa Flutter menjadi pilihan utama mobile developer di 2025.",
    category: "Mobile",
    authorId: 6,
    date: "2025-12-20T11:00:00",
    readTime: "7 min read",
    status: "public",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1200",
    tags: ["Flutter", "Dart", "Mobile"],
    stats: { likes: 560, comments: 18 },
    content: `
      Flutter telah mengubah cara kita membangun aplikasi mobile. Dikembangkan oleh Google, framework ini memungkinkan satu codebase untuk berjalan di Android, iOS, web, bahkan desktop dengan performa yang sangat mulus.

      ### Keunggulan Utama
      - **Hot Reload:** Anda dapat melihat perubahan kode secara instan tanpa harus mengulang proses kompilasi dari awal.
      - **Widget-Based UI:** Segalanya di Flutter adalah widget. Ini memberikan fleksibilitas tanpa batas dalam mendesain antarmuka yang kompleks dan cantik.
      - **Performa Native:** Flutter menggunakan engine rendering Skia/Impeller sendiri, sehingga aplikasi terasa sangat responsif dibandingkan framework berbasis web-view.

      ### Belajar Dart
      Dart adalah bahasa di balik Flutter yang sangat mudah dipelajari bagi mereka yang sudah mengenal Java, C#, atau JavaScript. Dengan fitur seperti **Null Safety**, Dart membantu pengembang menghindari error umum yang sering menyebabkan aplikasi crash di tangan pengguna.
    `,
  },
  {
    id: 7,
    title: "Branding Digital untuk Kreator Pemula",
    subtitle: "Membangun identitas visual yang konsisten di media sosial.",
    category: "Design",
    authorId: 7,
    date: "2025-12-19T13:00:00",
    readTime: "6 min read",
    status: "public",
    image:
      "https://images.unsplash.com/photo-1557838923-2985c318be48?q=80&w=1200",
    tags: ["Branding", "Creative", "SocialMedia"],
    stats: { likes: 320, comments: 12 },
    content: `
      Banyak kreator pemula mengira branding hanya soal logo. Padahal, branding digital adalah tentang persepsi dan konsistensi. Bagaimana orang lain merasakan "kehadiran" Anda saat melihat konten Anda di feed mereka?

      ### Elemen Kunci Branding
      1. **Palet Warna:** Tentukan 2-3 warna utama yang akan selalu muncul di setiap aset visual Anda.
      2. **Tipografi:** Pilih font yang mencerminkan kepribadian Anda (misal: Serif untuk kesan formal, Sans Serif untuk kesan modern).
      3. **Tone of Voice:** Apakah cara bicara Anda santai, edukatif, atau provokatif? Konsistensi dalam tulisan (copywriting) sama pentingnya dengan visual.

      Branding yang kuat akan membuat audiens langsung mengenali konten Anda bahkan sebelum mereka melihat nama akun Anda. Ini adalah langkah pertama membangun komunitas yang setia di dunia digital.
    `,
  },
  {
    id: 8,
    title: "Analisis Data Menggunakan Python",
    subtitle: "Panduan library Pandas dan NumPy untuk pembersihan data.",
    category: "Data",
    authorId: 8,
    date: "2025-12-18T10:30:00",
    readTime: "10 min read",
    status: "public",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200",
    tags: ["Python", "DataScience", "Pandas"],
    stats: { likes: 890, comments: 25 },
    content: `
      Python telah menjadi bahasa standar dalam dunia data science. Dua library yang wajib dikuasai oleh setiap calon Data Analyst adalah **NumPy** dan **Pandas**.

      ### NumPy untuk Komputasi Numerik
      NumPy memungkinkan kita memproses array multidimensi dengan kecepatan tinggi. Ini jauh lebih efisien dibandingkan menggunakan list standar Python saat kita harus melakukan perhitungan matematika pada jutaan data sekaligus.

      ### Pandas untuk Manipulasi Data
      Pandas menyediakan struktur data bernama **DataFrame**. Dengan DataFrame, kita bisa melakukan operasi layaknya di Excel namun secara otomatis melalui kode. Kita bisa memfilter data, menangani nilai yang kosong (missing values), hingga menggabungkan beberapa tabel data dengan satu baris perintah.

      Dunia data bukan soal coding semata, tapi soal bagaimana Anda bisa bercerita melalui data (data storytelling) untuk membantu perusahaan mengambil keputusan bisnis yang tepat.
    `,
  },
  {
    id: 9,
    title: "Masa Depan AI: Computer Vision di 2026",
    subtitle: "Bagaimana mesin melihat dan memahami dunia layaknya manusia.",
    category: "Engineering",
    authorId: 9,
    date: "2025-12-17T15:20:00",
    readTime: "11 min read",
    status: "public",
    image:
      "https://images.unsplash.com/photo-1507146426996-ef05306b995a?q=80&w=1200",
    tags: ["AI", "ComputerVision", "Tech"],
    stats: { likes: 1420, comments: 64 },
    content: `
      Computer Vision adalah cabang AI yang fokus pada cara mesin mengenali objek dalam gambar atau video. Di tahun 2026, teknologi ini akan semakin terintegrasi dalam kehidupan kita, mulai dari mobil otonom hingga asisten kesehatan berbasis visual.

      ### Evolusi Arsitektur
      Dari CNN (Convolutional Neural Networks) tradisional, kini kita beralih ke **Vision Transformers (ViT)** yang memungkinkan pemrosesan gambar secara global dengan akurasi yang lebih tinggi. Ini memungkinkan AI tidak hanya mengenali "apa" objeknya, tetapi juga "konteks" di sekitar objek tersebut.

      ### Etika dan Privasi
      Seiring dengan kemajuan teknologi pengenalan wajah (face recognition), tantangan privasi menjadi isu utama. Pengembang AI masa depan harus mampu menyeimbangkan antara inovasi fungsional dengan perlindungan data pribadi pengguna agar teknologi ini tetap bermanfaat tanpa merugikan masyarakat.
    `,
  },
  {
    id: 10,
    title: "Modern Laravel: Implementasi Clean Architecture",
    subtitle: "Menjaga kode tetap rapi dengan Service Pattern dan Repository.",
    category: "Engineering",
    authorId: 10,
    date: "2025-12-16T09:00:00",
    readTime: "8 min read",
    status: "public",
    image:
      "https://images.unsplash.com/photo-1537432376769-00f5c2f4c8d2?q=80&w=1200",
    tags: ["Laravel", "PHP", "CleanCode"],
    stats: { likes: 670, comments: 21 },
    content: `
      Laravel adalah framework yang sangat ramah pemula, namun seringkali proyek Laravel menjadi berantakan (spaghetti code) seiring bertambahnya fitur. Clean Architecture hadir sebagai solusi agar kode Anda tetap mudah dirawat.

      ### Menghindari Fat Controller
      Controller seharusnya hanya bertugas menerima request dan mengembalikan response. Seluruh logika bisnis harus dipindahkan ke dalam **Service Classes**. Ini membuat kode Anda menjadi reusable (bisa digunakan kembali) dan lebih mudah untuk di-unit test.

      ### Repository Pattern
      Gunakan Repository Pattern untuk memisahkan logika pengambilan data (database) dari logika bisnis. Dengan cara ini, jika suatu hari Anda ingin mengganti database atau menggunakan API eksternal, Anda hanya perlu mengubah satu file repository tanpa harus menyentuh logika utama aplikasi Anda.
    `,
  },
  {
    id: 11,
    title: "Seni Menulis Copy yang Menjual",
    subtitle: "Teknik AIDA untuk meningkatkan konversi landing page Anda.",
    category: "Career",
    authorId: 11,
    date: "2025-12-15T14:10:00",
    readTime: "5 min read",
    status: "public",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=1200",
    tags: ["Copywriting", "Marketing", "SEO"],
    stats: { likes: 410, comments: 9 },
    content: `
      Copywriting bukan sekadar menulis kalimat indah, melainkan tentang mempengaruhi psikologi pembaca agar melakukan tindakan tertentu. Salah satu formula yang paling efektif adalah **AIDA**.

      ### Membedah AIDA
      - **Attention:** Gunakan headline yang mencolok untuk menarik perhatian dalam 3 detik pertama.
      - **Interest:** Sajikan data atau fakta menarik yang membuat mereka ingin terus membaca.
      - **Desire:** Bangun keinginan mereka dengan menunjukkan manfaat (benefit) dari produk Anda, bukan hanya fiturnya.
      - **Action:** Berikan instruksi yang jelas (CTA) seperti "Daftar Sekarang" atau "Coba Gratis".

      Ingat, orang tidak membeli produk, mereka membeli solusi untuk masalah mereka. Fokuslah pada bagaimana produk Anda mengubah hidup mereka menjadi lebih baik.
    `,
  },
  {
    id: 12,
    title: "Mengenal Dasar Cyber Security",
    subtitle: "Langkah pertama melindungi sistem dari serangan SQL Injection.",
    category: "Engineering",
    authorId: 12,
    date: "2025-12-14T11:45:00",
    readTime: "9 min read",
    status: "public",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200",
    tags: ["CyberSecurity", "Networking", "Web"],
    stats: { likes: 780, comments: 34 },
    content: `
      Keamanan siber bukan lagi pilihan, melainkan keharusan bagi setiap developer. Salah satu celah keamanan paling tua namun masih sering terjadi adalah **SQL Injection**.

      ### Bagaimana SQLi Bekerja?
      SQL Injection terjadi ketika input dari pengguna langsung dimasukkan ke dalam query database tanpa validasi. Penyerang bisa memasukkan perintah SQL berbahaya untuk mencuri data sensitif seperti password atau bahkan menghapus seluruh database Anda.

      ### Cara Mencegahnya
      Gunakan **Prepared Statements** atau **Parameterized Queries**. Dengan teknik ini, input pengguna akan diperlakukan sebagai data biasa, bukan sebagai bagian dari perintah SQL. Hampir semua framework modern (Laravel, Django, Express) sudah menyediakan fitur keamanan ini secara default, namun Anda harus tetap waspada saat menulis query manual.
    `,
  },
  {
    id: 13,
    title: "Low Poly Modeling untuk Game Mobile",
    subtitle: "Tips efisiensi polygon agar game ringan di perangkat low-end.",
    category: "Game Dev",
    authorId: 13,
    date: "2025-12-13T16:00:00",
    readTime: "7 min read",
    status: "public",
    image:
      "https://images.unsplash.com/photo-1616440802322-b1ef32a81968?q=80&w=1200",
    tags: ["3D", "Blender", "GameDev"],
    stats: { likes: 520, comments: 14 },
    content: `
      Dalam pengembangan game mobile, optimasi aset 3D adalah kunci agar game Anda tidak lag. Teknik **Low Poly** bukan hanya soal gaya visual minimalis, tetapi juga soal performa teknis.

      ### Retopology yang Benar
      Pastikan setiap edge dan vertex yang Anda buat memang berkontribusi pada bentuk objek. Hapus bagian yang tidak terlihat oleh kamera. Gunakan teknik **Normal Mapping** untuk memberikan kesan detail tinggi pada objek yang sebenarnya memiliki jumlah polygon rendah.

      ### Penggunaan Texture Atlas
      Alih-alih memberikan satu material untuk setiap objek, gabungkan banyak texture ke dalam satu gambar besar (Texture Atlas). Ini akan mengurangi jumlah "Draw Calls" pada CPU, yang merupakan salah satu penyebab utama penurunan performa pada perangkat mobile kelas bawah.
    `,
  },
  {
    id: 14,
    title: "Eksplorasi AWS: Deployment Docker Container",
    subtitle: "Menggunakan Elastic Beanstalk untuk skala aplikasi otomatis.",
    category: "Engineering",
    authorId: 14,
    date: "2025-12-12T08:50:00",
    readTime: "10 min read",
    status: "public",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072",
    tags: ["Cloud", "AWS", "Docker"],
    stats: { likes: 630, comments: 19 },
    content: `
      Cloud computing telah mengubah cara kita mengelola infrastruktur. Amazon Web Services (AWS) menyediakan layanan bernama **Elastic Beanstalk** yang sangat memudahkan deployment aplikasi berbasis Docker.

      ### Mengapa Containerization?
      Dengan Docker, Anda memastikan aplikasi berjalan dengan lingkungan yang sama persis di laptop Anda maupun di server produksi. Tidak ada lagi masalah "it works on my machine".

      ### Keuntungan Elastic Beanstalk
      Elastic Beanstalk secara otomatis menangani load balancing, kapasitas monitoring, hingga **Auto Scaling**. Jika traffic aplikasi Anda naik secara mendadak, AWS akan otomatis menambah jumlah server untuk menanganinya, dan menguranginya kembali saat traffic turun untuk menghemat biaya operasional Anda.
    `,
  },
  {
    id: 15,
    title: "Otomasi Testing dengan Selenium",
    subtitle: "Mengurangi human error dengan skrip testing otomatis.",
    category: "Engineering",
    authorId: 15,
    date: "2025-12-11T13:20:00",
    readTime: "8 min read",
    status: "public",
    image:
      "https://images.unsplash.com/photo-1516116216624-53e697fedbea?q=80&w=1200",
    tags: ["QA", "Testing", "Automation"],
    stats: { likes: 480, comments: 11 },
    content: `
      Testing manual sangat membosankan dan rentan terhadap kesalahan manusia. Sebagai seorang Quality Assurance (QA) engineer, menguasai **Selenium** akan meningkatkan produktivitas Anda berkali-kali lipat.

      ### Bagaimana Selenium Membantu?
      Selenium memungkinkan Anda menulis skrip yang bisa mengontrol browser secara otomatis. Anda bisa memerintahkan skrip untuk login, mengisi form, hingga menekan tombol checkout, lalu mengecek apakah hasilnya sudah sesuai dengan yang diharapkan.

      ### Regression Testing
      Kekuatan utama otomatisasi ada pada **Regression Testing**. Setiap kali developer menambahkan fitur baru, Anda bisa menjalankan seluruh skrip testing yang sudah ada untuk memastikan fitur baru tersebut tidak merusak fitur-fitur lama yang sudah berjalan dengan baik.
    `,
  },
  {
    id: 16,
    title: "React Hooks: Kapan Harus Pakai useMemo?",
    subtitle:
      "Optimasi performa komponen React agar tidak re-render berlebihan.",
    category: "Engineering",
    authorId: 16,
    date: "2025-12-10T10:00:00",
    readTime: "6 min read",
    status: "public",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=1200",
    tags: ["React", "JavaScript", "Frontend"],
    stats: { likes: 920, comments: 28 },
    content: `
      React adalah framework yang sangat cerdas dalam mengelola update UI, namun kadang ia melakukan render ulang (re-render) lebih sering dari yang dibutuhkan. Di sinilah **useMemo** berperan.

      ### Cara Kerja useMemo
      useMemo akan menyimpan hasil kalkulasi dari sebuah fungsi di memori. Selama dependensi (input) dari fungsi tersebut tidak berubah, React akan mengambil hasil dari memori alih-alih melakukan kalkulasi ulang yang berat.

      ### Gunakan dengan Bijak
      Hati-hati, jangan gunakan useMemo untuk semua hal. Menyimpan sesuatu di memori juga memiliki biaya (overhead). Gunakan useMemo hanya jika Anda melakukan perhitungan matematika yang rumit atau memproses array data yang sangat besar yang sering memicu penurunan performa pada browser pengguna.
    `,
  },
  {
    id: 17,
    title: "Desain Ikon yang Konsisten di Figma",
    subtitle: "Menggunakan Boolean Operation dan Component Properties.",
    category: "Design",
    authorId: 17,
    date: "2025-12-09T15:40:00",
    readTime: "5 min read",
    status: "public",
    image:
      "https://images.unsplash.com/photo-1541462608141-ad511a7ee5f1?q=80&w=1200",
    tags: ["Figma", "DesignSystem", "Icons"],
    stats: { likes: 310, comments: 7 },
    content: `
      Ikon adalah bahasa visual yang membantu navigasi pengguna. Ikon yang tidak konsisten (beda ketebalan garis, beda sudut lengkungan) akan membuat desain aplikasi terlihat amatir.

      ### Rahasia Konsistensi
      Gunakan **Grid System** di Figma (biasanya 24x24 px). Pastikan semua ikon memiliki "bounding box" yang sama agar saat diganti dalam komponen, posisinya tidak bergeser.

      ### Memanfaatkan Boolean Operations
      Alih-alih menggambar bentuk rumit secara manual, gunakan operasi **Union, Subtract, Intersect,** dan **Exclude** untuk menggabungkan bentuk dasar (lingkaran, kotak) menjadi ikon yang bersih dan presisi. Jangan lupa untuk melakukan "Outline Stroke" sebelum menyerahkan desain kepada developer agar ikon tidak berubah saat diubah ukurannya.
    `,
  },
  {
    id: 18,
    title: "Introduction to Machine Learning with Python",
    subtitle: "Mengenal Supervised vs Unsupervised Learning secara praktis.",
    category: "Data",
    authorId: 18,
    date: "2025-12-08T11:15:00",
    readTime: "12 min read",
    status: "public",
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1200",
    tags: ["AI", "MachineLearning", "Python"],
    stats: { likes: 1100, comments: 42 },
    content: `
      Machine Learning (ML) adalah inti dari kecerdasan buatan masa kini. Menggunakan Python dan library **Scikit-Learn**, siapa pun bisa mulai membangun model prediksi sederhana.

      ### Supervised Learning
      Ini adalah teknik di mana kita "melatih" mesin menggunakan data yang sudah ada labelnya. Contohnya, kita memberikan ribuan email yang sudah ditandai sebagai "spam" atau "bukan spam". Mesin akan belajar polanya sehingga saat ada email baru masuk, ia bisa memprediksi kategori email tersebut dengan akurat.

      ### Unsupervised Learning
      Berbeda dengan sebelumnya, di sini data tidak memiliki label. Mesin bertugas mencari pola atau kelompok (clustering) sendiri. Contoh aplikasinya adalah rekomendasi produk di e-commerce, di mana mesin mengelompokkan pelanggan berdasarkan kemiripan pola belanja mereka tanpa kita beri tahu kategori pelanggannya secara manual.
    `,
  },
  {
    id: 19,
    title: "Manajemen Server Linux untuk Pemula",
    subtitle: "Perintah CLI dasar yang wajib dikuasai sysadmin.",
    category: "Engineering",
    authorId: 19,
    date: "2025-12-07T09:45:00",
    readTime: "9 min read",
    status: "public",
    image:
      "https://images.unsplash.com/photo-1629654297299-c8506221ca97?q=80&w=1200",
    tags: ["Linux", "SysAdmin", "DevOps"],
    stats: { likes: 640, comments: 16 },
    content: `
      Bagi banyak developer, terminal (CLI) Linux terlihat menakutkan. Padahal, terminal adalah alat yang paling efisien untuk mengelola server produksi.

      ### Navigasi dan Manajemen File
      Kuasai perintah dasar seperti \`cd\` (pindah folder), \`ls\` (melihat isi folder), dan \`nano/vim\` untuk mengedit file konfigurasi langsung di server. Jangan lupakan perintah \`sudo\`, yang memberikan Anda akses administrator untuk menginstal paket software baru menggunakan \`apt\` atau \`yum\`.

      ### Monitoring Server
      Selalu cek kesehatan server Anda menggunakan perintah \`top\` atau \`htop\`. Perintah ini menunjukkan proses mana yang paling banyak memakan RAM dan CPU. Jika server terasa lambat, Anda bisa menemukan penyebabnya dan melakukan tindakan seperti menghentikan proses yang macet menggunakan perintah \`kill\`.
    `,
  },
  {
    id: 20,
    title: "Strategi Digital Marketing di 2026",
    subtitle: "Memanfaatkan Video Short untuk menjangkau audiens Gen-Z.",
    category: "Career",
    authorId: 20,
    date: "2025-12-06T14:55:00",
    readTime: "7 min read",
    status: "public",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200",
    tags: ["Marketing", "Digital", "Trends"],
    stats: { likes: 530, comments: 24 },
    content: `
      Dunia pemasaran digital berubah sangat cepat. Di tahun 2026, konten berbasis video pendek (TikTok, Reels, Shorts) masih akan mendominasi perhatian konsumen, terutama generasi muda.

      ### Hook, Value, CTA
      Dalam video berdurasi 60 detik, Anda tidak punya banyak waktu. 
      - **Hook:** 3 detik pertama harus mampu menghentikan scrolling audiens. 
      - **Value:** Berikan informasi atau hiburan yang bermanfaat di tengah video. 
      - **CTA:** Jangan lupa ajak mereka berinteraksi di akhir video.

      ### Personalisasi dengan AI
      Gunakan data untuk melakukan personalisasi iklan. Algoritma saat ini jauh lebih pintar dalam mencocokkan konten Anda dengan audiens yang tepat. Fokuslah pada membangun **User-Generated Content (UGC)** di mana pelanggan Anda sendiri yang membuat konten tentang produk Anda, karena ini jauh lebih dipercaya oleh calon pembeli dibandingkan iklan konvensional.
    `,
  },
];

// --- HELPER FUNCTIONS ---

export const GET_BLOG_DETAIL = (id) => {
  const post = BLOG_POSTS.find((p) => p.id === parseInt(id));
  if (!post) return null;

  const author = users.find((u) => u.id === post.authorId);

  return {
    ...post,
    author: author
      ? {
          name: author.name,
          role: author.role_display || author.headline,
          avatar: author.avatar,
          bio: author.about,
        }
      : {
          name: "Unknown Author",
          role: "Contributor",
          avatar: "https://github.com/shadcn.png",
          bio: "Penulis kontributor yang berfokus pada ekosistem IT.",
        },
  };
};

export const GET_RELATED_POSTS = (currentId, category) => {
  return BLOG_POSTS.filter(
    (p) => p.category === category && p.id !== parseInt(currentId),
  )
    .slice(0, 3)
    .map((p) => ({
      id: p.id,
      title: p.title,
      date: p.date,
      image: p.image,
      readTime: p.readTime,
    }));
};
