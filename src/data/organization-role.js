// data/organization-role.js
export const organizationRoles = [
  {
    id: 1,
    userId: 1, // Merujuk ke ID di data/users.js
    organizationId: 1,
    role: "OWNER",
    joined_at: "2023-01-15T08:00:00",
    ended_at: null, // Masih aktif
  },
  {
    id: 2,
    userId: 1,
    organizationId: 2,
    role: "Mentor",
    joined_at: "2023-05-20T10:00:00",
    ended_at: "2023-11-20T17:00:00", // Sudah selesai
  },
  {
    id: 3,
    userId: 1,
    organizationId: 3,
    role: "Member",
    joined_at: "2023-02-10T09:30:00",
    ended_at: null, // Masih aktif
  },
  {
    id: 4,
    userId: 3,
    organizationId: 1,
    role: "Owner",
    joined_at: "2023-11-12T14:20:00",
    ended_at: null,
  },
  {
    id: 5,
    userId: 1,
    organizationId: 42,
    role: "Owner",
    joined_at: "2023-08-05T11:15:00",
    ended_at: null,
  },
  {
    id: 6,
    userId: 1,
    organizationId: 44,
    role: "Owner",
    joined_at: "2023-08-05T11:15:00",
    ended_at: null,
  },
  {
    id: 7,
    userId: 1,
    organizationId: 47,
    role: "member",
    joined_at: "2023-08-05T11:15:00",
    ended_at: "2024-08-05T11:15:00", // Selesai setelah 1 tahun
  },
  {
    id: 8,
    userId: 1,
    organizationId: 50,
    role: "Admin",
    joined_at: "2025-11-20T09:00:00",
    ended_at: null,
  },
];
