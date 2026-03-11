export const templates = [
  {
    id: 1,
    name: "Surat Pengajuan Magang",
    subject: "Permohonan Magang - {{my_org.name}}",
    description: `
      <div style="font-family: 'Times New Roman', serif; line-height: 1.6; color: #000;">
        <p>Yth. Pimpinan <strong>{{org.name}}</strong>,</p>
        <p>Dengan hormat, kami dari <strong>{{my_org.name}}</strong> mengajukan permohonan magang untuk mahasiswa kami dengan rincian sebagai berikut:</p>
        
        <table style="width: 100%; border-collapse: collapse; margin: 15px 0; border: 1px solid #000;">
          <thead>
            <tr style="background-color: #f2f2f2;">
              <th style="border: 1px solid #000; padding: 8px; text-align: left;">Nama Mahasiswa</th>
              <th style="border: 1px solid #000; padding: 8px; text-align: left;">Jurusan/Prodi</th>
              <th style="border: 1px solid #000; padding: 8px; text-align: left;">Durasi</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="border: 1px solid #000; padding: 8px;">{{member}}</td>
              <td style="border: 1px solid #000; padding: 8px;">{{group.name}}</td>
              <td style="border: 1px solid #000; padding: 8px;">{{duration}} Bulan</td>
            </tr>
          </tbody>
        </table>

        <p>Besar harapan kami agar permohonan ini dapat diterima. Atas perhatian dan kerja samanya, kami ucapkan terima kasih.</p>
        <br>
        <p>Hormat kami,<br><strong>{{my_org.name}}</strong></p>
      </div>
    `,
    fields: ["org.name", "my_org.name", "member", "group.name", "duration"],
    created_by: 44,
    created_at: "2026-02-26T08:00:00",
  },
  {
    id: 2,
    name: "Konfirmasi Penerimaan Magang",
    subject: "Konfirmasi Penerimaan Magang - {{org.name}}",
    description: `
      <div style="font-family: sans-serif; line-height: 1.6; color: #334155;">
        <p>Halo <strong>{{my_org.name}}</strong>,</p>
        <p>Dengan ini <strong>{{org.name}}</strong> menyampaikan bahwa mahasiswa berikut dinyatakan <strong>DITERIMA</strong>:</p>
        
        <table style="width: 100%; border-collapse: collapse; margin: 15px 0; border: 1px solid #e2e8f0;">
          <thead>
            <tr style="background-color: #f8fafc;">
              <th style="border: 1px solid #e2e8f0; padding: 10px; text-align: left;">Nama Mahasiswa</th>
              <th style="border: 1px solid #e2e8f0; padding: 10px; text-align: left;">Posisi</th>
              <th style="border: 1px solid #e2e8f0; padding: 10px; text-align: left;">Tanggal Mulai</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="border: 1px solid #e2e8f0; padding: 10px;">{{member}}</td>
              <td style="border: 1px solid #e2e8f0; padding: 10px;">{{position}}</td>
              <td style="border: 1px solid #e2e8f0; padding: 10px;">{{start_date}}</td>
            </tr>
          </tbody>
        </table>

        <p>Mohon mahasiswa terkait dapat hadir tepat waktu. Terima kasih.</p>
        <p>Salam hangat,<br><strong>HR Department {{org.name}}</strong></p>
      </div>
    `,
    fields: ["my_org.name", "org.name", "member", "position", "start_date"],
    created_by: 1,
    created_at: "2026-02-27T10:00:00",
  },
  {
    id: 3,
    name: "Surat Penarikan Mahasiswa PKL",
    subject: "Penarikan Kembali Mahasiswa PKL - {{org.name}}",
    description: `
      <div style="font-family: serif; line-height: 1.5;">
        <p>Yth. HRD <strong>{{org.name}}</strong>,</p>
        <p>Sehubungan dengan berakhirnya masa PKL periode {{period}}, maka <strong>{{my_org.name}}</strong> menarik kembali mahasiswa kami:</p>
        
        <table style="width: 100%; border-collapse: collapse; margin: 15px 0; border: 1px solid #000;">
          <thead>
            <tr style="background-color: #f3f4f6;">
              <th style="border: 1px solid #000; padding: 8px; text-align: left;">Nama Mahasiswa</th>
              <th style="border: 1px solid #000; padding: 8px; text-align: left;">Program Studi</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="border: 1px solid #000; padding: 8px;">{{member}}</td>
              <td style="border: 1px solid #000; padding: 8px;">{{group.name}}</td>
            </tr>
          </tbody>
        </table>

        <p>Terima kasih atas bimbingan yang diberikan selama di <strong>{{org.name}}</strong>.</p>
        <br>
        <p>Salam hormat,<br><strong>{{my_org.name}}</strong></p>
      </div>
    `,
    fields: ["org.name", "period", "my_org.name", "member", "group.name"],
    created_by: null,
    created_at: "2026-02-28T09:00:00",
  },
  {
    id: 4,
    name: "Undangan Wawancara Magang",
    subject: "Undangan Interview: {{position}} - {{org.name}}",
    description: `
      <div style="font-family: sans-serif; line-height: 1.6;">
        <p>Yth. <strong>{{member}}</strong>,</p>
        <p>Kami mengundang Anda untuk mengikuti sesi wawancara daring di <strong>{{org.name}}</strong> dengan jadwal berikut:</p>
        
        <table style="width: 100%; border-collapse: collapse; margin: 15px 0; border: 1px solid #cbd5e1;">
          <thead>
            <tr style="background-color: #f1f5f9;">
              <th style="border: 1px solid #cbd5e1; padding: 10px; text-align: left;">Posisi</th>
              <th style="border: 1px solid #cbd5e1; padding: 10px; text-align: left;">Hari/Tanggal</th>
              <th style="border: 1px solid #cbd5e1; padding: 10px; text-align: left;">Waktu</th>
              <th style="border: 1px solid #cbd5e1; padding: 10px; text-align: left;">Tautan Meeting</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="border: 1px solid #cbd5e1; padding: 10px;">{{position}}</td>
              <td style="border: 1px solid #cbd5e1; padding: 10px;">{{interview_date}}</td>
              <td style="border: 1px solid #cbd5e1; padding: 10px;">{{interview_time}} WIB</td>
              <td style="border: 1px solid #cbd5e1; padding: 10px;"><a href="{{meeting_link}}">Klik Di Sini</a></td>
            </tr>
          </tbody>
        </table>

        <p>Best regards,<br><strong>{{interviewer_name}}</strong><br>{{org.name}}</p>
      </div>
    `,
    fields: [
      "member",
      "org.name",
      "position",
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
    subject: "Sertifikat Magang - {{member}}",
    description: `
      <div style="text-align: center; border: 5px double #e2e8f0; padding: 40px; font-family: 'Georgia', serif;">
        <h1>SURAT KETERANGAN SELESAI MAGANG</h1>
        <p>Nomor: {{document_number}}</p>
        <br>
        <p>Manajemen <strong>{{org.name}}</strong> menerangkan bahwa:</p>
        
        <table style="width: 100%; border-collapse: collapse; margin: 20px 0; border: 1px solid #000; text-align: left;">
          <thead>
            <tr style="background-color: #f9fafb;">
              <th style="border: 1px solid #000; padding: 8px;">Nama Lengkap</th>
              <th style="border: 1px solid #000; padding: 8px;">Asal Instansi</th>
              <th style="border: 1px solid #000; padding: 8px;">Departemen</th>
              <th style="border: 1px solid #000; padding: 8px;">Predikat</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="border: 1px solid #000; padding: 8px;"><strong>{{member}}</strong></td>
              <td style="border: 1px solid #000; padding: 8px;">{{my_org.name}}</td>
              <td style="border: 1px solid #000; padding: 8px;">{{group.name}}</td>
              <td style="border: 1px solid #000; padding: 8px;">{{grade}}</td>
            </tr>
          </tbody>
        </table>

        <p>Telah menyelesaikan program magang dari {{start_date}} hingga {{end_date}}.</p>
        <br>
        <p>{{location}}, {{current_date}}</p>
        <p><strong>{{manager_name}}</strong><br>HR Manager {{org.name}}</p>
      </div>
    `,
    fields: [
      "document_number",
      "org.name",
      "member",
      "my_org.name",
      "group.name",
      "grade",
      "start_date",
      "end_date",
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
    subject: "Update Status Permohonan Magang - {{org.name}}",
    description: `
      <div style="font-family: sans-serif; line-height: 1.6; color: #334155;">
        <p>Yth. Bagian Kerjasama <strong>{{my_org.name}}</strong>,</p>
        <p>Kami telah meninjau permohonan magang untuk mahasiswa berikut:</p>
        
        <table style="width: 100%; border-collapse: collapse; margin: 15px 0; border: 1px solid #fee2e2;">
          <thead>
            <tr style="background-color: #fef2f2;">
              <th style="border: 1px solid #fecaca; padding: 10px; text-align: left;">Nama Mahasiswa</th>
              <th style="border: 1px solid #fecaca; padding: 10px; text-align: left;">Alasan Penolakan</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="border: 1px solid #fecaca; padding: 10px;">{{member}}</td>
              <td style="border: 1px solid #fecaca; padding: 10px;">{{reason}}</td>
            </tr>
          </tbody>
        </table>

        <p>Mohon maaf, saat ini <strong>{{org.name}}</strong> belum dapat menerima permohonan tersebut. Terima kasih.</p>
        <p>Salam,<br><strong>Talent Acquisition {{org.name}}</strong></p>
      </div>
    `,
    fields: ["my_org.name", "member", "reason", "org.name"],
    created_by: null,
    created_at: "2026-03-03T16:45:00",
  },
  {
    id: 7,
    name: "Permohonan Izin Kunjungan Industri",
    subject: "Permohonan Kunjungan Industri - {{my_org.name}}",
    description: `
      <div style="font-family: serif; line-height: 1.6;">
        <p>Yth. Manajer Operasional <strong>{{org.name}}</strong>,</p>
        <p>Kami dari <strong>{{my_org.name}}</strong> mengajukan kunjungan industri dengan rincian:</p>
        
        <table style="width: 100%; border-collapse: collapse; margin: 15px 0; border: 1px solid #cbd5e1;">
          <thead>
            <tr style="background-color: #f8fafc;">
              <th style="border: 1px solid #cbd5e1; padding: 8px; text-align: left;">Program Studi</th>
              <th style="border: 1px solid #cbd5e1; padding: 8px; text-align: left;">Fokus Studi</th>
              <th style="border: 1px solid #cbd5e1; padding: 8px; text-align: left;">Rencana Tanggal</th>
              <th style="border: 1px solid #cbd5e1; padding: 8px; text-align: left;">Jumlah Peserta</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="border: 1px solid #cbd5e1; padding: 8px;">{{group.name}}</td>
              <td style="border: 1px solid #cbd5e1; padding: 8px;">{{study_focus}}</td>
              <td style="border: 1px solid #cbd5e1; padding: 8px;">{{visit_date}}</td>
              <td style="border: 1px solid #cbd5e1; padding: 8px;">{{total_students}} Mahasiswa</td>
            </tr>
          </tbody>
        </table>

        <p>Terima kasih,<br><strong>{{my_org.name}}</strong></p>
      </div>
    `,
    fields: [
      "org.name",
      "my_org.name",
      "group.name",
      "study_focus",
      "visit_date",
      "total_students",
    ],
    created_by: null,
    created_at: "2026-03-04T08:20:00",
  },
];
