// src/data/users.js

export let users = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice@gmail.com",
    password: "alice123",
    role: ["member"], // Perhatikan ini array
    isActive: true,
  },
  {
    id: 2,
    name: "Daffa Ryadi",
    email: "daffa@gmail.com",
    password: "password123",
    role: ["admin"], // Saya ubah jadi admin untuk tes sidebar admin
    isActive: true,
  },
  {
    id: 3,
    name: "Aziz Muhammad",
    email: "AzizM@gmail.com",
    password: "password123",
    role: ["industri"], // Saya ubah untuk tes sidebar industri
    isActive: true,
  },
  {
    id: 4,
    name: "Ghafar Maulana",
    email: "Ghana@gmail.com",
    password: "password123",
    role: ["member"],
    isActive: true,
  },
];

export function getNewId() {
  return users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1;
}

// --- TAMBAHAN PENTING (Agar Error Hilang) ---

// 1. Simulasi User yang sedang Login (Ambil salah satu dari array users)
// Ganti index [1] ke [0], [2], dll untuk mengetes role yang berbeda tanpa login logout
export const currentUser = {
  ...users[0], // Menggunakan Daffa (Admin) sebagai contoh login
  avatar: "/images/avatar-placeholder.png", // Dummy avatar
  // Normalisasi role: Sidebar biasanya butuh string tunggal untuk display sederhana, 
  // tapi logika checkAccess di bawah sudah support array.
};

// 2. Fungsi Helper untuk Cek Role (Ini yang dicari oleh Sidebar)
export const checkAccess = (allowedRoles, userRole) => {
  // Jika tidak ada batasan role, izinkan
  if (!allowedRoles) return true;
  
  // Jika menu diizinkan untuk "all", return true
  if (allowedRoles.includes("all")) return true;

  // Jika userRole adalah Array (seperti di data Anda: ["member"])
  if (Array.isArray(userRole)) {
    // Cek apakah SALAH SATU role user ada di daftar allowedRoles
    return userRole.some((role) => allowedRoles.includes(role));
  }

  // Jika userRole adalah String biasa
  return allowedRoles.includes(userRole);
};