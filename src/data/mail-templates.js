export const templates = [
  {
    id: 1,
    name: "Surat Pengajuan Magang",
    subject: "Permohonan Magang - {{university_name}}",
    description: `
      <div style="font-family: 'Times New Roman', serif; line-height: 1.6; color: #000;">
        <p>Yth. Pimpinan <strong>{{target_org_name}}</strong>,</p>
        <p>Dengan hormat, kami dari <strong>{{university_name}}</strong> bermaksud mengajukan permohonan magang untuk mahasiswa kami:</p>
        <ul style="list-style-type: none;">
          <li><strong>Nama:</strong> {{student_name}}</li>
          <li><strong>Jurusan:</strong> {{major}}</li>
          <li><strong>Durasi:</strong> {{duration}} bulan</li>
        </ul>
        <p>Mahasiswa tersebut bermaksud untuk mempelajari praktik kerja nyata di perusahaan yang Bapak/Ibu pimpin. Besar harapan kami agar permohonan ini dapat diterima.</p>
        <p>Atas perhatian dan kerja samanya, kami ucapkan terima kasih.</p>
        <br>
        <p>Hormat kami,<br><strong>{{sender_org_name}}</strong></p>
      </div>
    `,
    format: "html",
    fields: [
      "target_org_name",
      "university_name",
      "student_name",
      "major",
      "duration",
      "sender_org_name",
    ],
    created_by: null,
    created_at: "2026-02-26T08:00:00",
  },
  {
    id: 2,
    name: "Konfirmasi Penerimaan Magang",
    subject: "Konfirmasi Penerimaan Magang - {{company_name}}",
    description: `
      <div style="font-family: sans-serif; line-height: 1.6; color: #334155;">
        <p>Halo <strong>{{university_name}}</strong>,</p>
        <p>Berkenaan dengan surat permohonan magang yang kami terima, dengan ini kami sampaikan bahwa mahasiswa berikut:</p>
        <table style="width: 100%; border-collapse: collapse; margin: 15px 0;">
          <tr style="background: #f8fafc;">
            <td style="padding: 8px; border: 1px solid #e2e8f0;">Nama Mahasiswa</td>
            <td style="padding: 8px; border: 1px solid #e2e8f0;"><strong>{{student_name}}</strong></td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #e2e8f0;">Posisi Magang</td>
            <td style="padding: 8px; border: 1px solid #e2e8f0;">{{position}}</td>
          </tr>
          <tr style="background: #f8fafc;">
            <td style="padding: 8px; border: 1px solid #e2e8f0;">Tanggal Mulai</td>
            <td style="padding: 8px; border: 1px solid #e2e8f0;">{{start_date}}</td>
          </tr>
        </table>
        <p>Dinyatakan <strong>DITERIMA</strong> untuk melaksanakan program magang di <strong>{{company_name}}</strong>. Mohon mahasiswa yang bersangkutan dapat hadir pada hari pertama untuk sesi <em>onboarding</em>.</p>
        <p>Salam hangat,<br><strong>HR Department {{company_name}}</strong></p>
      </div>
    `,
    format: "html",
    fields: [
      "university_name",
      "student_name",
      "position",
      "start_date",
      "company_name",
    ],
    created_by: null,
    created_at: "2026-02-27T10:00:00",
  },
  {
    id: 3,
    name: "Surat Penarikan Mahasiswa PKL",
    subject: "Penarikan Kembali Mahasiswa PKL - {{university_name}}",
    description: `
      <div style="font-family: serif; line-height: 1.5;">
        <p>Yth. HRD <strong>{{target_org_name}}</strong>,</p>
        <p>Dengan hormat,</p>
        <p>Sehubungan dengan berakhirnya masa praktik kerja lapangan (PKL) periode {{period}}, maka kami dari <strong>{{university_name}}</strong> bermaksud menarik kembali mahasiswa kami atas nama:</p>
        <p style="padding-left: 20px;"><strong>{{student_names}}</strong></p>
        <p>Kami mengucapkan terima kasih sebesar-besarnya atas bimbingan dan kesempatan yang diberikan kepada mahasiswa kami selama belajar di <strong>{{target_org_name}}</strong>. Mohon agar nilai evaluasi dan sertifikat dapat diserahkan melalui sistem atau mahasiswa terkait.</p>
        <p>Demikian surat ini kami sampaikan. Terima kasih.</p>
        <br>
        <p>Salam hormat,<br>Kepala Bagian Kerjasama<br><strong>{{sender_org_name}}</strong></p>
      </div>
    `,
    format: "html",
    fields: [
      "target_org_name",
      "period",
      "university_name",
      "student_names",
      "sender_org_name",
    ],
    created_by: null,
    created_at: "2026-02-28T09:00:00",
  },
  {
    id: 4,
    name: "Undangan Wawancara Magang",
    subject: "Undangan Interview Magang: {{position}} - {{company_name}}",
    description: `
      <div style="font-family: sans-serif; line-height: 1.6;">
        <p>Yth. {{student_name}},</p>
        <p>Terima kasih telah melamar posisi magang <strong>{{position}}</strong> di <strong>{{company_name}}</strong>. Kami telah meninjau profil Anda dan ingin mengundang Anda untuk sesi wawancara daring.</p>
        <div style="background: #f1f5f9; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <p style="margin: 5px 0;"><strong>Hari/Tanggal:</strong> {{interview_date}}</p>
          <p style="margin: 5px 0;"><strong>Waktu:</strong> {{interview_time}} WIB</p>
          <p style="margin: 5px 0;"><strong>Tautan Meeting:</strong> <a href="{{meeting_link}}">{{meeting_link}}</a></p>
        </div>
        <p>Mohon konfirmasi kehadiran Anda dengan membalas pesan ini sesegera mungkin. Terima kasih.</p>
        <p>Best regards,<br><strong>{{interviewer_name}}</strong><br>{{company_name}}</p>
      </div>
    `,
    format: "html",
    fields: [
      "student_name",
      "position",
      "company_name",
      "interview_date",
      "interview_time",
      "meeting_link",
      "interviewer_name",
    ],
    created_by: null,
    created_at: "2026-03-01T14:00:00",
  },
  {
    id: 5,
    name: "Sertifikat Selesai Magang",
    subject: "Surat Keterangan Selesai Magang - {{student_name}}",
    description: `
      <div style="text-align: center; border: 5px double #e2e8f0; padding: 40px; font-family: 'Georgia', serif;">
        <h1 style="margin-bottom: 5px;">SURAT KETERANGAN</h1>
        <p style="margin-top: 0;">Nomor: {{document_number}}</p>
        <br>
        <p>Manajemen <strong>{{company_name}}</strong> menerangkan bahwa:</p>
        <h2 style="text-transform: uppercase;">{{student_name}}</h2>
        <p>Telah berhasil menyelesaikan program magang industri pada departemen <strong>{{department}}</strong> sejak {{start_date}} hingga {{end_date}} dengan hasil yang <strong>{{grade}}</strong>.</p>
        <p>Kami memberikan apresiasi atas dedikasi dan kontribusi yang telah diberikan selama masa magang.</p>
        <br><br>
        <p>{{location}}, {{current_date}}</p>
        <p><strong>{{manager_name}}</strong><br>HR Manager {{company_name}}</p>
      </div>
    `,
    format: "html",
    fields: [
      "document_number",
      "company_name",
      "student_name",
      "department",
      "start_date",
      "end_date",
      "grade",
      "location",
      "current_date",
      "manager_name",
    ],
    created_by: null,
    created_at: "2026-03-02T11:30:00",
  },
  {
    id: 6,
    name: "Penolakan Permohonan Magang",
    subject: "Update Status Permohonan Magang - {{company_name}}",
    description: `
      <div style="font-family: sans-serif; line-height: 1.6; color: #334155;">
        <p>Yth. Bagian Kerjasama <strong>{{university_name}}</strong>,</p>
        <p>Terima kasih atas minat mahasiswa Anda untuk bergabung dalam program magang di <strong>{{company_name}}</strong>. Kami telah meninjau permohonan untuk mahasiswa atas nama <strong>{{student_name}}</strong>.</p>
        <p>Mohon maaf, saat ini kami belum dapat menerima permohonan tersebut dikarenakan <strong>{{reason}}</strong>. Kami akan menyimpan data ini untuk pertimbangan di periode mendatang jika terdapat posisi yang sesuai.</p>
        <p>Demikian informasi ini kami sampaikan. Terima kasih atas pengertiannya.</p>
        <p>Salam,<br><strong>Talent Acquisition {{company_name}}</strong></p>
      </div>
    `,
    format: "html",
    fields: ["university_name", "company_name", "student_name", "reason"],
    created_by: null,
    created_at: "2026-03-03T16:45:00",
  },
  {
    id: 7,
    name: "Permohonan Izin Kunjungan Industri",
    subject: "Permohonan Kunjungan Industri - {{university_name}}",
    description: `
      <div style="font-family: serif; line-height: 1.6;">
        <p>Yth. Manajer Operasional <strong>{{target_org_name}}</strong>,</p>
        <p>Kami dari <strong>{{university_name}}</strong> bermaksud mengajukan permohonan kunjungan industri bagi mahasiswa kami dari jurusan <strong>{{major}}</strong>.</p>
        <p>Tujuan kunjungan ini adalah untuk memberikan wawasan lapangan mengenai {{study_focus}}. Kunjungan direncanakan pada:</p>
        <ul>
          <li><strong>Tanggal:</strong> {{visit_date}}</li>
          <li><strong>Peserta:</strong> {{total_students}} Mahasiswa</li>
        </ul>
        <p>Besar harapan kami Bapak/Ibu dapat memberikan izin atas permohonan ini.</p>
        <p>Terima kasih,<br><strong>{{sender_org_name}}</strong></p>
      </div>
    `,
    format: "html",
    fields: [
      "target_org_name",
      "university_name",
      "major",
      "study_focus",
      "visit_date",
      "total_students",
      "sender_org_name",
    ],
    created_by: null,
    created_at: "2026-03-04T08:20:00",
  },
];
