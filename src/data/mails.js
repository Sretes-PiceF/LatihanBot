// lib/data.js
export const mails = [
  {
    id: "1",
    from: 3, // orgId (number)
    to: 1,
    subject: "Peringatan keamanan baru",
    description:
      "<h1>Peringatan Keamanan</h1><p>Ada upaya login baru di perangkat Windows...</p>",
    file: null,
    date: "10:45 AM",
    read: false,
  },
  {
    id: "2",
    from: 2, // orgId (number)
    to: 1,
    subject: "Laporan Bulanan",
    description:
      "<p>Halo, berikut adalah laporan bulanan organisasi Anda.</p><ul><li>User aktif: 50</li><li>Project: 12</li></ul>",
    file: "report.pdf",
    date: "Feb 24",
    read: true,
  },
];
