export const templates = [
  {
    id: 1,
    name: "Surat Pengajuan Magang",
    subject: "Permohonan Magang - {{university_name}}",
    html: `
      <div style="font-family: sans-serif; line-height: 1.6;">
        <p>Yth. Pimpinan <strong>{{target_org_name}}</strong>,</p>
        <p>Dengan hormat, kami dari <strong>{{university_name}}</strong> bermaksud mengajukan permohonan magang untuk mahasiswa kami:</p>
        <ul>
          <li><strong>Nama:</strong> {{student_name}}</li>
          <li><strong>Jurusan:</strong> {{major}}</li>
          <li><strong>Durasi:</strong> {{duration}} bulan</li>
        </ul>
        <p>Besar harapan kami agar permohonan ini dapat diterima. Atas perhatiannya kami ucapkan terima kasih.</p>
        <p>Hormat kami,<br><strong>{{sender_org_name}}</strong></p>
      </div>
    `,
    fields: ["university_name", "student_name", "major", "duration"],
  },
];
