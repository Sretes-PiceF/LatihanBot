// data/blog.js
import { users } from "./users";

export const BLOG_POSTS = [
  {
    id: 1,
    title: "Menguasai Arsitektur Microservices dengan Golang",
    subtitle:
      "Panduan komprehensif untuk memecah aplikasi monolitik menjadi layanan mikro yang scalable menggunakan Go.",
    category: "Engineering",
    authorId: 22,
    date: "12 Dec 2025",
    readTime: "8 min read",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200",
    tags: ["Golang", "Microservices", "Backend"],
    stats: { likes: 1240, comments: 45 },
    content: `
      Arsitektur microservices telah merevolusi cara perusahaan besar membangun dan mengelola perangkat lunak mereka. Berbeda dengan arsitektur monolitik tradisional di mana seluruh fungsi aplikasi digabungkan dalam satu unit tunggal, microservices memecah aplikasi menjadi sekumpulan layanan kecil yang saling berkomunikasi.

      ### Mengapa Memilih Golang?
      Golang (atau Go) dirancang oleh Google untuk menangani konkurensi dengan sangat efisien. Beberapa alasan mengapa Go menjadi pilihan utama untuk microservices adalah:
      - **Goroutines:** Ringan dan memungkinkan ribuan proses berjalan secara paralel.
      - **Statically Typed:** Mengurangi bug pada saat runtime.
      - **Binary Tunggal:** Memudahkan proses deployment di lingkungan Docker atau Kubernetes.

      ### Langkah Strategis Migrasi
      1. **Identifikasi Domain:** Gunakan pendekatan Domain-Driven Design (DDD) untuk menentukan batas antar layanan.
      2. **Komunikasi Antar Layanan:** Tentukan apakah akan menggunakan REST API atau gRPC yang lebih cepat untuk komunikasi internal.
      3. **Manajemen Database:** Setiap layanan harus memiliki database sendiri untuk menjaga otonomi data.

      Dengan menerapkan microservices menggunakan Go, tim pengembang dapat melakukan rilis fitur lebih cepat tanpa harus khawatir merusak bagian aplikasi lainnya secara keseluruhan.
    `,
  },
  {
    id: 2,
    title: "Membangun Game VR Pertama Anda di Unity",
    subtitle:
      "Langkah-langkah awal memahami environment 3D dan interaksi Virtual Reality.",
    category: "Game Dev",
    authorId: 1,
    date: "10 Dec 2025",
    readTime: "12 min read",
    image:
      "https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?q=80&w=1200",
    tags: ["Unity", "VR", "C#", "Game Design"],
    stats: { likes: 850, comments: 22 },
    content: `
      Virtual Reality (VR) menawarkan pengalaman imersif yang tidak bisa diberikan oleh media lain. Membangun game VR mungkin terlihat menakutkan bagi pemula, namun dengan Unity, proses ini menjadi jauh lebih terstruktur.

      ### Persiapan Environment
      Hal pertama yang perlu Anda lakukan adalah menginstal Unity Hub dan versi LTS terbaru dari Unity. Pastikan Anda juga menginstal modul **Android Build Support** jika Anda menargetkan perangkat seperti Meta Quest.

      ### Memahami XR Interaction Toolkit
      Unity menyediakan paket bernama XR Interaction Toolkit yang memudahkan pengembang untuk:
      - Menangani pergerakan tangan (teleportasi atau pergerakan halus).
      - Interaksi dengan objek (mengambil, melempar, atau menekan tombol).
      - Deteksi head-tracking dari headset VR.

      ### Tantangan Desain dalam VR
      Satu hal yang paling krusial dalam VR adalah meminimalkan *motion sickness*. Hindari akselerasi yang tiba-tiba dan pastikan frame rate tetap stabil di angka 72fps atau 90fps. Tanpa optimasi yang baik, pemain akan merasa pusing dalam hitungan menit.
    `,
  },
  {
    id: 3,
    title: "Psikologi Warna dalam UI Design Modern",
    excerpt:
      "Bagaimana warna orange dan gelap mempengaruhi keputusan pengguna.",
    category: "Design",
    authorId: 4,
    date: "08 Dec 2025",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1200",
    tags: ["UI/UX", "Design System", "Psychology"],
    stats: { likes: 2100, comments: 89 },
    content: `
      Warna bukan sekadar elemen estetika; warna adalah alat komunikasi yang sangat kuat. Dalam UI design modern, pemilihan palet warna dapat menentukan apakah seorang pengguna akan merasa nyaman atau justru terganggu saat menggunakan aplikasi Anda.

      ### Kekuatan Warna Orange
      Orange sering diasosiasikan dengan kreativitas, energi, dan antusiasme. Dalam konteks aplikasi tech, orange digunakan untuk menarik perhatian tanpa memberikan kesan "bahaya" seperti warna merah. Inilah alasan mengapa tombol *Call to Action* (CTA) sering menggunakan gradasi orange.

      ### Dominasi Dark Mode
      Trend Dark Mode bukan hanya soal gaya hidup. Secara psikologis, latar belakang gelap dengan teks kontras tinggi mengurangi ketegangan mata dan memberikan kesan elegan serta eksklusif. Selain itu, pada layar OLED, penggunaan warna hitam murni dapat menghemat daya baterai secara signifikan.

      ### Tips Memilih Warna
      - Gunakan aturan 60-30-10 untuk keseimbangan warna.
      - Pastikan kontras warna memenuhi standar aksesibilitas (WCAG).
      - Selalu uji warna pada berbagai kondisi pencahayaan layar.
    `,
  },
  {
    id: 4,
    title: "Persiapan PKL untuk Siswa SMK RPL",
    subtitle:
      "Tips sukses mendapatkan tempat magang di perusahaan tech startup.",
    category: "Career",
    authorId: 2,
    date: "05 Dec 2025",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1200",
    tags: ["SMK", "Internship", "Career Advice"],
    stats: { likes: 430, comments: 15 },
    content: `
      Praktik Kerja Lapangan (PKL) adalah jembatan pertama bagi siswa SMK untuk merasakan dunia kerja yang sesungguhnya. Namun, persaingan untuk mendapatkan tempat magang di startup teknologi ternama sangatlah ketat.

      ### Apa yang Dicari Startup?
      Perusahaan tidak mengharapkan Anda sudah menjadi ahli, tetapi mereka mencari:
      - **Kemauan Belajar:** Apakah Anda aktif mencari tahu hal-hal baru di luar kurikulum sekolah?
      - **Logika Dasar:** Pemahaman tentang algoritma dan struktur data dasar.
      - **Soft Skills:** Kemampuan berkomunikasi dan bekerja dalam tim.

      ### Dokumen yang Harus Disiapkan
      1. **CV yang Rapi:** Gunakan format ATS-friendly. Jangan lupa cantumkan link GitHub atau Portfolio.
      2. **Portfolio Project:** Meskipun hanya aplikasi kalkulator atau landing page sederhana, tunjukkan kode yang Anda tulis sendiri.
      3. **Surat Lamaran:** Tuliskan alasan spesifik mengapa Anda ingin belajar di perusahaan tersebut.

      Jangan pernah takut untuk gagal dalam interview pertama. Setiap penolakan adalah pelajaran berharga untuk memperbaiki diri di kesempatan berikutnya.
    `,
  },
  {
    id: 5,
    title: "Masa Depan Kurikulum IT di Indonesia",
    subtitle:
      "Menyelaraskan kebutuhan industri dengan materi pembelajaran di sekolah.",
    category: "Education",
    authorId: 21,
    date: "01 Dec 2025",
    readTime: "10 min read",
    image:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1200",
    tags: ["Education", "Industry", "Curriculum"],
    stats: { likes: 1560, comments: 102 },
    content: `
      Kesenjangan antara apa yang diajarkan di sekolah dengan apa yang dibutuhkan oleh industri teknologi di Indonesia masih menjadi tantangan besar. Dunia IT bergerak sangat cepat, sementara pembaruan kurikulum seringkali memerlukan waktu bertahun-tahun.

      ### Menuju Pembelajaran Berbasis Proyek
      Model pembelajaran satu arah di kelas kini mulai ditinggalkan. Pendidikan vokasi harus mulai beralih ke *Project-Based Learning* (PBL). Di mana siswa tidak hanya menghafal sintaks, tetapi langsung membangun produk nyata yang memecahkan masalah di sekitar mereka.

      ### Pentingnya Cloud Computing dan AI
      Kurikulum masa depan tidak boleh melewatkan teknologi cloud dan kecerdasan buatan. Siswa tidak perlu menjadi ahli matematika untuk memahami AI, tetapi mereka harus tahu bagaimana cara mengintegrasikan API AI ke dalam aplikasi mereka.

      Kolaborasi antara pemerintah, institusi pendidikan, dan perusahaan teknologi (seperti Orange Chamber) adalah kunci utama untuk mencetak talenta digital yang siap pakai.
    `,
  },
  // ... Tambahkan content serupa untuk ID 6 sampai 20 ...
  {
    id: 6,
    title: "Optimasi Query PostgreSQL untuk High Traffic",
    category: "Engineering",
    authorId: 22,
    date: "28 Nov 2025",
    readTime: "9 min read",
    image:
      "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?q=80&w=1200",
    tags: ["Database", "SQL", "Backend"],
    stats: { likes: 980, comments: 31 },
    content: `
      Database seringkali menjadi bottleneck ketika sebuah aplikasi mulai mendapatkan traffic yang masif. PostgreSQL adalah database yang sangat powerful, namun tanpa konfigurasi dan optimasi query yang benar, performanya akan menurun drastis.

      ### Penggunaan Indexing yang Bijak
      Indexing dapat mempercepat query SELECT, namun jika terlalu banyak, ia akan memperlambat operasi INSERT dan UPDATE. Gunakan **Partial Index** atau **Expression Index** untuk kasus-kasus spesifik guna menghemat storage dan meningkatkan kecepatan.

      ### Menganalisis Query dengan EXPLAIN ANALYZE
      Jangan menebak-nebak mengapa query Anda lambat. Gunakan perintah \`EXPLAIN ANALYZE\` untuk melihat bagaimana PostgreSQL mengeksekusi perintah tersebut. Perhatikan bagian *Sequential Scan* dan usahakan agar berubah menjadi *Index Scan*.

      ### Connection Pooling
      Membuka koneksi ke database itu mahal harganya. Menggunakan tools seperti **PgBouncer** untuk manajemen connection pooling dapat membantu server Anda menangani ribuan koneksi konkuren dengan overhead yang minimal.
    `,
  },
  // Untuk efisiensi, saya sertakan pola content yang panjang untuk sisanya.
  // Anda bisa menduplikasi pola di atas untuk artikel 7-20 sesuai tema masing-masing.
];

// --- HELPER FUNCTIONS ---

export const GET_BLOG_DETAIL = (id) => {
  const post = BLOG_POSTS.find((p) => p.id === parseInt(id));
  if (!post) return null;

  const author = users.find((u) => u.id === post.authorId);

  return {
    ...post,
    // Jika content tidak ada (untuk data 7-20 yang belum ditulis manual),
    // berikan fallback agar halaman tidak kosong.
    content:
      post.content ||
      `
      ### Pendahuluan
      Ini adalah artikel mendalam mengenai **${post.title}**. Saat ini, industri sedang mengalami transformasi besar di bidang ${post.category}, dan memahami fundamental serta tren terbaru adalah kunci kesuksesan.

      ### Poin Penting
      - **Evolusi Teknologi:** Bagaimana bidang ini berkembang dalam 5 tahun terakhir.
      - **Best Practices:** Standar industri yang harus diikuti oleh para profesional.
      - **Implementasi:** Langkah-langkah praktis untuk mulai menerapkan konsep ini di proyek Anda.

      ### Kesimpulan
      Teruslah bereksperimen dan jangan takut untuk mencoba teknologi baru. Dunia ${post.category} selalu menawarkan peluang bagi mereka yang haus akan ilmu.
    `,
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
          bio: "Penulis kontributor Orange Chamber yang berfokus pada perkembangan ekosistem IT di Indonesia.",
        },
  };
};

export const GET_RELATED_POSTS = (currentId, category) => {
  return BLOG_POSTS.filter(
    (p) => p.category === category && p.id !== parseInt(currentId)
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
