// src/data/users.js

export const users = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice@gmail.com",
    password: "alice123",
    role: ["member"], 
    avatar: "/images/avatar-1.png", // Tambahkan avatar dummy jika perlu
    isActive: true,
  },
  {
    id: 2,
    name: "Daffa Ryadi",
    email: "daffa@gmail.com",
    password: "password123",
    role: ["admin"], 
    avatar: "/images/avatar-placeholder.png",
    isActive: true,
  },
  {
    id: 3,
    name: "Aziz Muhammad",
    email: "aziz@gmail.com",
    password: "password123",
    role: ["industri"], 
    avatar: "/images/avatar-placeholder.png",
    isActive: true,
  },
  {
    id: 4,
    name: "Ghafar Maulana",
    email: "ghafar@gmail.com",
    password: "password123",
    role: ["member"],
    avatar: "/images/avatar-placeholder.png",
    isActive: true,
  },
];

// Helper roles (tetap dipertahankan)
export const checkAccess = (allowedRoles, userRole) => {
  if (!allowedRoles) return true;
  if (allowedRoles.includes("all")) return true;
  if (Array.isArray(userRole)) {
    return userRole.some((role) => allowedRoles.includes(role));
  }
  return allowedRoles.includes(userRole);
};