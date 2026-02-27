// lib/data.js

export const mails = [
  // ==========================================
  // EMAIL MASUK (INBOX) - Target 'to: 1'
  // ==========================================
  {
    id: "1",
    from: 44, // Sistem Keamanan
    to: 1, // Glints
    subject: "Laporan Peringatan Keamanan Akses Ilegal",
    description: "Deteksi adanya upaya login mencurigakan pada sistem admin.",
    file: `
      <p>Dengan hormat,</p>
      <p>Melalui surat elektronik ini, Tim Keamanan Sistem menginformasikan bahwa telah terdeteksi adanya upaya akses tidak sah ke akun organisasi Anda pada sistem pusat.</p>
      <p>Adapun detail percobaan akses adalah sebagai berikut:</p>
      <table>
        <tr><td><b>Perangkat</b></td><td>Windows 11 - Chrome Browser</td></tr>
        <tr><td><b>Alamat IP</b></td><td>192.168.1.14 (Jakarta, Indonesia)</td></tr>
        <tr><td><b>Waktu Deteksi</b></td><td>27 Februari 2026, 10:45 WIB</td></tr>
        <tr><td><b>Status</b></td><td>DIBLOKIR OTOMATIS</td></tr>
      </table>
      <p>Demi menjaga keamanan data organisasi, kami sangat menyarankan Anda untuk segera melakukan pembaruan kata sandi dan memastikan fitur Two-Factor Authentication (2FA) telah aktif.</p>
      <p>Jika ini bukan aktivitas Anda, mohon segera hubungi helpdesk IT untuk tindakan preventif lebih lanjut.</p>
      <p>Demikian informasi ini kami sampaikan agar menjadi perhatian. Terima kasih.</p>
    `,
    date: "2026-02-27T10:45:00",
    location: "DKI Jakarta",
    isArchived: true,
    read: false,
  },
  {
    id: "2",
    from: 44,
    to: 1,
    subject: "Penarikan Siswa Praktik Kerja Lapangan (PKL)",
    description: "Surat resmi penarikan siswa PKL periode 2025/2026.",
    file: `
      <p>Dengan hormat,</p>
      <p>Sehubungan dengan telah berakhirnya masa Praktik Kerja Lapangan (PKL) bagi siswa kami di instansi Bapak/Ibu, maka bersama ini kami bermaksud untuk menarik kembali siswa-siswi kami yang telah melaksanakan praktik selama 3 (tiga) bulan di <b>PT. Glints</b>.</p>
      <p>Adapun data siswa yang dimaksud adalah sebagai berikut:</p>
      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Nama Siswa</th>
            <th>NIS</th>
            <th>Kelas</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style="text-align: center;">1</td><td>Budi Santoso</td><td>12345678</td><td>XII RPL 1</td></tr>
          <tr><td style="text-align: center;">2</td><td>Siti Aminah</td><td>87654321</td><td>XII RPL 2</td></tr>
        </tbody>
      </table>
      <p>Kami mengucapkan terima kasih yang sebesar-besarnya atas bimbingan, ilmu, dan kesempatan yang telah diberikan kepada siswa-siswi kami selama berada di lingkungan kerja Bapak/Ibu.</p>
      <p>Demikian surat ini kami sampaikan, atas perhatian dan kerja samanya kami ucapkan terima kasih.</p>
    `,
    date: "2026-02-24T09:00:00",
    location: "DKI Jakarta",
    isArchived: false,
    read: true,
  },
  {
    id: "3",
    from: 44,
    to: 1,
    subject: "Undangan Diskusi Kolaborasi Partnership 2026",
    description:
      "Permohonan diskusi rencana kerja sama strategis kuartal kedua.",
    file: `
      <p>Dengan hormat,</p>
      <p>Kami dari Manajemen Tech Corp bermaksud menyampaikan apresiasi atas reputasi PT. Glints dalam mengelola talenta digital di Asia Tenggara. Berkenaan dengan hal tersebut, kami ingin mengundang tim Anda untuk mendiskusikan peluang kerja sama strategis.</p>
      <p>Adapun poin-poin yang ingin kami diskusikan meliputi:</p>
      <ul>
        <li>Penyaluran lulusan pelatihan tech ke jejaring mitra kami.</li>
        <li>Integrasi sistem rekrutmen berbasis AI.</li>
        <li>Rencana program beasiswa talenta berbakat.</li>
      </ul>
      <p>Kami mengusulkan pertemuan daring via Zoom pada:</p>
      <table>
        <tr><td><b>Hari/Tanggal</b></td><td>Jumat, 28 Februari 2026</td></tr>
        <tr><td><b>Waktu</b></td><td>10:00 - 11:30 WIB</td></tr>
      </table>
      <p>Besar harapan kami Bapak/Ibu dapat mengonfirmasi kesediaan waktu tersebut. Terima kasih.</p>
    `,
    date: "2026-02-23T10:00:00",
    location: "Bandung",
    isArchived: false,
    read: false,
  },
  {
    id: "4",
    from: 3,
    to: 1,
    subject: "Laporan Hasil Pembaruan Sistem v2.4",
    description:
      "Sistem telah diperbarui. Dashboard Analytics dan fitur ekspor kini tersedia.",
    file: `
      <p>Kepada Pengguna Sistem,</p>
      <p>Kami informasikan bahwa proses pemeliharaan dan pemutakhiran sistem ke versi 2.4 telah selesai dilaksanakan tanpa kendala teknis yang berarti.</p>
      <p>Berikut adalah catatan perubahan (changelog) pada versi ini:</p>
      <table>
        <tr><th>Fitur</th><th>Keterangan</th></tr>
        <tr><td>Dashboard Analytics</td><td>Visualisasi data rekrutmen secara real-time.</td></tr>
        <tr><td>Export CSV/Excel</td><td>Kemampuan mengunduh data laporan pelamar.</td></tr>
        <tr><td>Patch Keamanan</td><td>Perbaikan pada enkripsi basis data pelamar.</td></tr>
      </table>
      <p>Saat ini seluruh layanan sudah dapat diakses kembali secara normal. Jika Anda menemukan bug atau kendala akses, mohon segera melaporkannya melalui portal tiket bantuan IT.</p>
      <p>Hormat kami,<br/>Divisi Infrastruktur IT</p>
    `,
    date: "2026-02-21T15:30:00",
    location: "DKI Jakarta",
    isArchived: false,
    read: true,
  },
  {
    id: "5",
    from: 4,
    to: 1,
    subject: "Pengajuan Proposal Program Magang Industri",
    description:
      "Permohonan penempatan 15 mahasiswa magang prodi Teknik Informatika.",
    file: `
      <p>Yth. Manajer HRD PT. Glints,</p>
      <p>Dalam rangka implementasi kurikulum Merdeka Belajar Kampus Merdeka (MBKM), kami dari Universitas Teknologi Nusantara bermaksud mengajukan kerja sama penempatan mahasiswa magang di perusahaan Bapak/Ibu.</p>
      <p>Kami telah melakukan seleksi internal dan merekomendasikan mahasiswa dengan kompetensi berikut:</p>
      <table>
        <tr><th>Keahlian</th><th>Jumlah Mahasiswa</th></tr>
        <tr><td>Frontend (React/Next.js)</td><td>6 Orang</td></tr>
        <tr><td>Backend (Node.js/Go)</td><td>5 Orang</td></tr>
        <tr><td>UI/UX Designer</td><td>4 Orang</td></tr>
      </table>
      <p>Terlampir dalam sistem kami adalah proposal lengkap, kurikulum vitae, dan portofolio masing-masing mahasiswa untuk Bapak/Ibu tinjau lebih lanjut.</p>
      <p>Besar harapan kami mahasiswa kami dapat berkontribusi di PT. Glints. Atas perhatiannya kami ucapkan terima kasih.</p>
    `,
    date: "2026-02-20T08:15:00",
    location: "Yogyakarta",
    isArchived: false,
    read: false,
  },
  {
    id: "6",
    from: 2,
    to: 1,
    subject: "Invoice Tagihan Layanan Server Cloud - Februari 2026",
    description: "Pemberitahuan tagihan jatuh tempo pada 5 Maret 2026.",
    file: `
      <p>Pelanggan yang terhormat,</p>
      <p>Terima kasih telah menggunakan layanan Cloud Infrastruktur dari Mitra Tech Corp. Berikut adalah rincian tagihan pemakaian sumber daya server Anda untuk periode 1 - 28 Februari 2026.</p>
      <table>
        <tr><th>Deskripsi Layanan</th><th>Biaya (IDR)</th></tr>
        <tr><td>Compute Engine Cluster A1</td><td>4.500.000</td></tr>
        <tr><td>Object Storage 1TB</td><td>1.200.000</td></tr>
        <tr><td>Bandwidth Egress (Intl)</td><td>850.000</td></tr>
        <tr><td><b>Total Tagihan</b></td><td><b>6.550.000</b></td></tr>
      </table>
      <p>Pembayaran paling lambat diterima pada tanggal <b>5 Maret 2026</b>. Mohon abaikan pesan ini jika Bapak/Ibu sudah melakukan pembayaran melalui Virtual Account.</p>
      <p>Hormat kami,<br/>Billing Department</p>
    `,
    date: "2026-02-18T11:00:00",
    location: "DKI Jakarta",
    isArchived: false,
    read: true,
  },
  {
    id: "7",
    from: 3,
    to: 1,
    subject: "Instruksi Wajib: Verifikasi Keamanan 2FA",
    description:
      "Kewajiban aktivasi 2FA bagi seluruh akun tingkat administratif.",
    file: `
      <p>Halo Admin,</p>
      <p>Berdasarkan audit keamanan berkala yang dilakukan oleh tim audit eksternal, ditemukan bahwa akun Anda belum mengaktifkan fitur <b>Multi-Factor Authentication</b>.</p>
      <p>Sesuai dengan SOP Keamanan Data Organisasi Pasal 4, seluruh pemegang akses database dan data pelamar diwajibkan untuk:</p>
      <ol>
        <li>Mengunduh aplikasi autentikator (Google Authenticator/Microsoft Authenticator).</li>
        <li>Menautkan akun kerja ke aplikasi tersebut.</li>
        <li>Melakukan login verifikasi minimal sekali setiap 24 jam.</li>
      </ol>
      <p>Kegagalan dalam mengikuti instruksi ini hingga akhir bulan akan mengakibatkan penangguhan akun sementara (suspend) demi keamanan sistem.</p>
      <p>Terima kasih atas kerja samanya.</p>
    `,
    date: "2026-02-15T14:20:00",
    location: "DKI Jakarta",
    isArchived: false,
    read: true,
  },

  // ==========================================
  // EMAIL KELUAR (SENT) - Dari 'from: 1'
  // ==========================================
  {
    id: "8",
    from: 1,
    to: 2,
    subject: "Konfirmasi Kehadiran Diskusi Partnership 2026",
    description: "Persetujuan jadwal diskusi meeting partnership via Zoom.",
    file: `
      <p>Yth. Tim Partnership Tech Corp,</p>
      <p>Terima kasih atas surat undangan yang dikirimkan sebelumnya. Kami menyambut baik rencana kolaborasi strategis ini untuk memperkuat ekosistem digital di Indonesia.</p>
      <p>Dengan ini kami mengonfirmasi kehadiran tim kami pada:</p>
      <table>
        <tr><td><b>Hari/Tanggal</b></td><td>Jumat, 28 Februari 2026</td></tr>
        <tr><td><b>Waktu</b></td><td>10:00 WIB</td></tr>
        <tr><td><b>Peserta</b></td><td>Direktur Kemitraan & Manajer Produk</td></tr>
      </table>
      <p>Mohon dapat dikirimkan tautan Zoom Meeting 15 menit sebelum acara dimulai. Terima kasih.</p>
      <p>Hormat kami,<br/><b>Tim Glints Indonesia</b></p>
    `,
    date: "2026-02-23T11:15:00",
    location: "DKI Jakarta",
    isArchived: false,
    read: true,
  },
  {
    id: "9",
    from: 1,
    to: 3,
    subject: "Permohonan Penambahan Kapasitas Penyimpanan Cloud",
    description:
      "Pengajuan upgrade storage dari 50GB ke 200GB untuk dokumen pelamar.",
    file: `
      <p>Kepada Tim Infrastruktur,</p>
      <p>Sehubungan dengan meningkatnya volume pendaftaran pada program "Global Talent Recruitment" bulan ini, kapasitas penyimpanan (storage) pada server HR saat ini telah mencapai ambang batas 95%.</p>
      <p>Kami mengajukan permohonan upgrade kapasitas sebagai berikut:</p>
      <ul>
        <li>Kapasitas Saat Ini: 50 GB</li>
        <li>Kapasitas yang Diajukan: 200 GB</li>
        <li>Alasan: Penyimpanan berkas PDF portofolio pelamar yang berukuran besar.</li>
      </ul>
      <p>Mohon bantuan untuk melakukan penambahan kuota secepatnya agar sistem pendaftaran tidak terganggu.</p>
      <p>Terima kasih.</p>
    `,
    date: "2026-02-24T16:00:00",
    location: "DKI Jakarta",
    isArchived: false,
    read: true,
  },
  {
    id: "10",
    from: 1,
    to: 4,
    subject: "Persetujuan Penerimaan Program Magang Mahasiswa",
    description:
      "Selamat, 15 mahasiswa UTN disetujui untuk magang di PT. Glints.",
    file: `
      <p>Yth. Pihak Universitas Teknologi Nusantara,</p>
      <p>Berdasarkan hasil peninjauan proposal dan portofolio mahasiswa yang dikirimkan, dengan ini PT. Glints menyatakan <b>MENYETUJUI</b> permohonan magang untuk 15 mahasiswa Teknik Informatika tersebut.</p>
      <p>Langkah selanjutnya adalah sebagai berikut:</p>
      <ol>
        <li>Penandatanganan dokumen MoU digital (terlampir link di dashboard).</li>
        <li>Sesi onboarding daring pada tanggal 1 Maret 2026.</li>
        <li>Pembagian mentor untuk masing-masing bidang keahlian.</li>
      </ol>
      <p>Kami berharap para mahasiswa dapat memaksimalkan kesempatan ini untuk belajar langsung di industri. Sampai jumpa di hari pertama magang!</p>
      <p>Salam hangat,<br/>Talent Acquisition PT. Glints</p>
    `,
    date: "2026-02-22T13:00:00",
    location: "DKI Jakarta",
    isArchived: false,
    read: true,
  },
];
