// src/data/messages.js
import { organizations } from "./organizations"; 

export const chats = [
  {
    id: 101,
    orgId: 1, // Relasi ke TechNusa Solutions (ID 1 di organizations.js)
    recruiterName: "Budi Santoso",
    role: "Senior HRD",
    avatar: "https://i.pravatar.cc/150?u=budi",
    status: "online",
    lastMessage: "Selamat pagi, apakah Anda bersedia untuk teknikal tes besok?",
    timestamp: "10:30",
    unreadCount: 2,
    messages: [
      { 
        id: 1, 
        sender: "me", 
        text: "Halo Pak Budi, pendaftaran saya untuk posisi Frontend sudah dikirim ya.", 
        time: "09:00", 
        status: "read" 
      },
      { 
        id: 2, 
        sender: "other", 
        text: "Halo Mas, berkas CV dan Portofolio sudah kami terima dan review.", 
        time: "09:15", 
        status: "read" 
      },
      { 
        id: 3, 
        sender: "other", 
        text: "Kualifikasi Anda cocok dengan kebutuhan kami.", 
        time: "10:29", 
        status: "read" 
      },
      { 
        id: 4, 
        sender: "other", 
        text: "Selamat pagi, apakah Anda bersedia untuk teknikal tes besok jam 10.00 WIB?", 
        time: "10:30", 
        status: "delivered" 
      },
    ]
  },
  {
    id: 102,
    orgId: 2, // Relasi ke Universitas Andalas
    recruiterName: "Dr. Siti Aminah",
    role: "Kepala Laboratorium",
    avatar: "https://i.pravatar.cc/150?u=siti",
    status: "offline",
    lastMessage: "Terima kasih atas partisipasinya dalam webinar kemarin.",
    timestamp: "Kemarin",
    unreadCount: 0,
    messages: [
      { 
        id: 1, 
        sender: "other", 
        text: "Selamat siang, berikut kami lampirkan link sertifikat webinar.", 
        time: "Kemarin", 
        status: "read" 
      },
      { 
        id: 2, 
        sender: "me", 
        text: "Baik Bu, sudah saya terima dan download. Terima kasih banyak.", 
        time: "Kemarin", 
        status: "read" 
      },
      { 
        id: 3, 
        sender: "other", 
        text: "Terima kasih atas partisipasinya dalam webinar kemarin. Ditunggu di event selanjutnya.", 
        time: "Kemarin", 
        status: "read" 
      },
    ]
  },
  {
    id: 103,
    orgId: 3, // Relasi ke LPK Kreatif
    recruiterName: "Admin LPK",
    role: "Customer Service",
    avatar: "https://i.pravatar.cc/150?u=admin", 
    status: "online",
    lastMessage: "Baik kak, pendaftaran bootcamp batch 5 sudah dibuka.",
    timestamp: "Senin",
    unreadCount: 5,
    messages: [
      { 
        id: 1, 
        sender: "me", 
        text: "Halo, min. Mau tanya untuk bootcamp UI/UX batch selanjutnya kapan dibuka lagi?", 
        time: "Senin", 
        status: "read" 
      },
      { 
        id: 2, 
        sender: "other", 
        text: "Halo kak Luqman. Terima kasih sudah menghubungi kami.", 
        time: "Senin", 
        status: "read" 
      },
      { 
        id: 3, 
        sender: "other", 
        text: "Untuk Batch 4 sudah full seat kak.", 
        time: "Senin", 
        status: "delivered" 
      },
      { 
        id: 4, 
        sender: "other", 
        text: "Tapi jangan khawatir, Batch 5 akan mulai bulan depan.", 
        time: "Senin", 
        status: "delivered" 
      },
      { 
        id: 5, 
        sender: "other", 
        text: "Baik kak, pendaftaran bootcamp batch 5 sudah dibuka mulai hari ini di website ya.", 
        time: "Senin", 
        status: "delivered" 
      },
    ]
  },
  {
    id: 104,
    orgId: 1, // Relasi ke TechNusa lagi (Recruiter berbeda)
    recruiterName: "Rani Wijaya",
    role: "Tech Recruiter",
    avatar: "https://i.pravatar.cc/150?u=rani",
    status: "offline",
    lastMessage: "Sama-sama, sukses untuk karir kedepannya.",
    timestamp: "Minggu Lalu",
    unreadCount: 0,
    messages: [
      { 
        id: 1, 
        sender: "other", 
        text: "Halo Luqman, terima kasih sudah mendaftar di TechNusa.", 
        time: "Minggu Lalu", 
        status: "read" 
      },
      { 
        id: 2, 
        sender: "other", 
        text: "Mohon maaf, untuk posisi Backend Developer saat ini kami sudah proceed dengan kandidat lain.", 
        time: "Minggu Lalu", 
        status: "read" 
      },
      { 
        id: 3, 
        sender: "me", 
        text: "Baik mbak Rani, terima kasih informasinya.", 
        time: "Minggu Lalu", 
        status: "read" 
      },
      { 
        id: 4, 
        sender: "other", 
        text: "Sama-sama, sukses untuk karir kedepannya.", 
        time: "Minggu Lalu", 
        status: "read" 
      },
    ]
  },
];

// Helper Function: Menggabungkan data chat dengan data organisasi
// Fungsi ini yang akan dipanggil di halaman UI
export function getChatsWithOrganizations() {
  return chats.map(chat => {
    // Mencari data organisasi berdasarkan orgId
    const org = organizations.find(o => o.id === chat.orgId);
    return { ...chat, organization: org };
  });
}