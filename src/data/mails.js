// lib/data.js (atau tempat kamu menyimpan data mails)

export const mails = [
  // ==========================================
  // EMAIL MASUK (INBOX) - Target 'to: 1'
  // ==========================================
  {
    id: "1",
    from: 44, // Sistem Keamanan
    to: 1, // Glints
    subject: "Peringatan keamanan baru",
    description:
      "<h1>Peringatan Keamanan</h1><p>Ada upaya login baru di perangkat Windows dari IP 192.168.1.14. Jika ini bukan Anda, segera ubah kata sandi akun organisasi Anda untuk mencegah akses yang tidak sah.</p>",
    file: null,
    date: "10:45 AM",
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
        <tr>
          <td style="text-align: center;">1</td>
          <td>Budi Santoso</td>
          <td>12345678</td>
          <td>XII RPL 1</td>
        </tr>
        <tr>
          <td style="text-align: center;">2</td>
          <td>Siti Aminah</td>
          <td>87654321</td>
          <td>XII RPL 2</td>
        </tr>
      </tbody>
    </table>

    <p>Kami mengucapkan terima kasih yang sebesar-besarnya atas bimbingan, ilmu, dan kesempatan yang telah diberikan kepada siswa-siswi kami selama berada di lingkungan kerja Bapak/Ibu. Kami berharap kerja sama antara instansi pendidikan dan dunia industri ini dapat terus terjalin dengan baik di masa mendatang.</p>
    <p>Demikian surat ini kami sampaikan, atas perhatian dan kerja samanya kami ucapkan terima kasih.</p>
  `,
    date: "24 Februari 2026",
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
      "<p>Selamat Pagi,</p><p>Kami dari Tech Corp ingin mengundang perwakilan tim Anda untuk mendiskusikan peluang kerja sama strategis di kuartal kedua tahun 2026.</p><p>Apakah ada waktu luang di hari Jumat minggu ini?</p><br/><p>Salam hangat,<br/>Tim Partnership Tech Corp</p>",
    file: "<h1>Peringatan Keamanan</h1><p>Ada upaya login baru di perangkat Windows dari IP 192.168.1.14. Jika ini bukan Anda, segera ubah kata sandi akun organisasi Anda untuk mencegah akses yang tidak sah.</p>",
    date: "Feb 23",
    isArchived: false,
    read: false,
  },
  {
    id: "4",
    from: 3,
    to: 1,
    subject: "Update Sistem v2.4 Selesai",
    description:
      "<h3 style='color: #2563eb;'>Pembaruan Sistem Berhasil</h3><p>Sistem telah berhasil diperbarui ke versi 2.4. Waktu *downtime* hanya berlangsung selama 15 menit. Semua layanan sekarang beroperasi dengan normal.</p><p>Fitur baru yang ditambahkan:</p><ul><li>Dashboard Analytics</li><li>Export to CSV</li></ul>",
    file: "<h1>Peringatan Keamanan</h1><p>Ada upaya login baru di perangkat Windows dari IP 192.168.1.14. Jika ini bukan Anda, segera ubah kata sandi akun organisasi Anda untuk mencegah akses yang tidak sah.</p>",
    date: "Feb 21",
    isArchived: false,
    read: true,
  },
  {
    id: "5",
    from: 4, // Anggap ada orgId 4 (Misal: Universitas/Kampus Mitra)
    to: 1,
    subject: "Pengajuan Program Magang Mahasiswa",
    description:
      "<p>Yth. HRD Glints,</p><p>Bersama email ini, kami dari Universitas Teknologi Nusantara bermaksud mengajukan proposal program magang untuk 15 mahasiswa kami dari program studi Teknik Informatika.</p><p>Kurikulum dan profil mahasiswa telah kami lampirkan.</p>",
    file: "<h1>Peringatan Keamanan</h1><p>Ada upaya login baru di perangkat Windows dari IP 192.168.1.14. Jika ini bukan Anda, segera ubah kata sandi akun organisasi Anda untuk mencegah akses yang tidak sah.</p>",
    date: "Feb 20",
    isArchived: false,
    read: false,
  },
  {
    id: "6",
    from: 2,
    to: 1,
    subject: "Invoice Layanan Server Cloud - Februari",
    description:
      "<p>Halo,</p><p>Terlampir tagihan / invoice untuk layanan server cloud periode bulan Februari 2026.</p><p>Mohon dapat melakukan pembayaran sebelum tanggal jatuh tempo (5 Maret 2026).</p><p>Terima kasih atas kerja sama Anda.</p>",
    file: "<h1>Peringatan Keamanan</h1><p>Ada upaya login baru di perangkat Windows dari IP 192.168.1.14. Jika ini bukan Anda, segera ubah kata sandi akun organisasi Anda untuk mencegah akses yang tidak sah.</p>",
    date: "Feb 18",
    isArchived: false,
    read: true,
  },
  {
    id: "7",
    from: 3,
    to: 1,
    subject: "Tindakan Diperlukan: Verifikasi 2FA",
    description:
      "<p>Sistem kami mendeteksi bahwa akun admin Anda belum mengaktifkan <strong>Two-Factor Authentication (2FA)</strong>.</p><p>Berdasarkan kebijakan keamanan terbaru, semua pemegang akses HR/Admin diwajibkan mengaktifkan 2FA paling lambat akhir bulan ini.</p><a href='#' style='color: blue;'>Klik di sini untuk mengatur 2FA</a>",
    file: "<h1>Peringatan Keamanan</h1><p>Ada upaya login baru di perangkat Windows dari IP 192.168.1.14. Jika ini bukan Anda, segera ubah kata sandi akun organisasi Anda untuk mencegah akses yang tidak sah.</p>",
    date: "Feb 15",
    isArchived: false,
    read: true,
  },

  // ==========================================
  // EMAIL KELUAR (SENT) - Dari 'from: 1'
  // ==========================================
  {
    id: "8",
    from: 1, // Glints (Sebagai Pengirim)
    to: 2, // Tech Corp (Sebagai Penerima)
    subject: "Re: Undangan Diskusi Kolaborasi Partnership 2026",
    description:
      "<p>Halo Tim Partnership Tech Corp,</p><p>Terima kasih atas undangannya. Kami sangat antusias dengan tawaran kerja sama ini.</p><p>Kami tersedia di hari Jumat pukul 14:00 WIB. Apakah kita bisa menggunakan platform Zoom untuk meeting tersebut?</p><p>Salam,<br/>Tim Glints</p>",
    file: "<h1>Peringatan Keamanan</h1><p>Ada upaya login baru di perangkat Windows dari IP 192.168.1.14. Jika ini bukan Anda, segera ubah kata sandi akun organisasi Anda untuk mencegah akses yang tidak sah.</p>",
    date: "09:15 AM",
    isArchived: false,
    read: true,
  },
  {
    id: "9",
    from: 1,
    to: 3,
    subject: "Permintaan Penambahan Kuota Storage",
    description:
      "<p>Halo Tim Keamanan & Sistem,</p><p>Karena jumlah kandidat dan berkas lamaran yang masuk semakin banyak, kami memohon untuk penambahan kapasitas *storage* sistem HR dari 50GB menjadi 200GB.</p><p>Mohon arahannya untuk prosedur upgrade kapasitas ini.</p>",
    file: "<h1>Peringatan Keamanan</h1><p>Ada upaya login baru di perangkat Windows dari IP 192.168.1.14. Jika ini bukan Anda, segera ubah kata sandi akun organisasi Anda untuk mencegah akses yang tidak sah.</p>",
    date: "Feb 24",
    isArchived: false,
    read: true,
  },
  {
    id: "10",
    from: 1,
    to: 4,
    subject: "Penerimaan Proposal Program Magang",
    description:
      "<p>Yth. Pihak Universitas Teknologi Nusantara,</p><p>Kami telah menerima dan meninjau proposal magang yang diajukan. Kami dengan senang hati menyetujui program magang untuk 15 mahasiswa tersebut.</p><p>Terlampir adalah dokumen MoU yang perlu ditandatangani oleh perwakilan kampus.</p><p>Terima kasih.</p>",
    file: "<h1>Peringatan Keamanan</h1><p>Ada upaya login baru di perangkat Windows dari IP 192.168.1.14. Jika ini bukan Anda, segera ubah kata sandi akun organisasi Anda untuk mencegah akses yang tidak sah.</p>",
    date: "Feb 22",
    isArchived: false,
    read: true,
  },
];
