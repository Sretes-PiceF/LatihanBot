// data/organization-role.js
export const organizationRoles = [
  {
    id: 1,
    userId: 2,
    organizationId: 1,
    role: "owner",
    joined_at: "2025-01-10T08:00:00",

    // Data Tambahan (Durasi: 1 Tahun)
    internship_id: 1,
    applied_at: "2025-01-10T08:00:00",
    status: "active",
    active_at: "2025-01-15T09:00:00",
    ended_at: "2026-01-15T17:00:00",
  },
  {
    id: 2,
    userId: 1,
    organizationId: 2,
    role: "member",
    joined_at: "2025-03-01T10:00:00",

    // Data Tambahan (Durasi: 6 Bulan)
    internship_id: 2,
    applied_at: "2025-01-10T08:00:00",
    status: "completed",
    active_at: "2025-03-05T08:30:00",
    ended_at: "2025-09-05T17:00:00",
  },
  {
    id: 3,
    userId: 1,
    organizationId: 3,
    role: "member",
    joined_at: "2025-02-10T09:30:00",

    // Data Tambahan (Durasi: 10 Bulan)
    internship_id: 3,
    applied_at: "2025-01-10T08:00:00",
    status: "completed",
    active_at: "2025-02-15T09:00:00",
    ended_at: "2025-12-15T17:00:00",
  },
  {
    id: 4,
    userId: 1,
    organizationId: 1,
    role: "member",
    joined_at: "2025-10-01T14:20:00",

    // Data Tambahan (Durasi: 6 Bulan - Lintas Tahun)
    internship_id: 4,
    applied_at: "2025-01-10T08:00:00",
    status: "active",
    active_at: "2025-10-05T08:00:00",
    ended_at: "2026-04-05T17:00:00",
  },
  {
    id: 5,
    userId: 1,
    organizationId: 42,
    role: "owner",
    joined_at: "2025-08-01T11:15:00",

    // Data Tambahan (Durasi: 1 Tahun)
    internship_id: 5,
    applied_at: "2025-08-01T11:15:00",
    status: "active", // Masih berjalan jika asumsi sekarang pertengahan 2026
    active_at: "2025-08-10T09:00:00",
    ended_at: "2026-08-10T17:00:00",
  },
  {
    id: 6,
    userId: 3,
    organizationId: 44,
    role: "owner",
    joined_at: "2026-01-15T11:15:00",

    // Data Tambahan (Durasi: 6 Bulan)
    internship_id: 6,
    applied_at: "2026-01-15T11:15:00",
    status: "active",
    active_at: "2026-01-20T10:00:00",
    ended_at: "2026-07-20T17:00:00",
  },
  {
    id: 7,
    userId: 1,
    organizationId: 47,
    role: "member",
    joined_at: "2025-09-01T11:15:00",

    // Data Tambahan (Durasi: 10 Bulan)
    internship_id: 7,
    applied_at: "2025-09-01T11:15:00",
    status: "active",
    active_at: "2025-09-05T08:00:00",
    ended_at: "2026-07-05T17:00:00",
  },
  {
    id: 8,
    userId: 1,
    organizationId: 50,
    role: "admin",
    joined_at: "2025-12-01T09:00:00",

    // Data Tambahan (Durasi: 6 Bulan)
    internship_id: 8,
    applied_at: "2025-12-01T09:00:00",
    status: "completed",
    active_at: "2025-12-05T09:00:00",
    ended_at: "2026-06-05T17:00:00",
  },
  {
    id: 9,
    userId: 4,
    organizationId: 1,
    role: "admin",
    joined_at: "2025-12-01T09:00:00",

    // Data Tambahan (Durasi: 6 Bulan)
    internship_id: null,
    applied_at: null,
    status: null,
    active_at: null,
    ended_at: null,
  },
  {
    id: 10,
    userId: 5,
    organizationId: 1,
    role: "staff",
    joined_at: "2025-12-01T09:00:00",

    // Data Tambahan (Durasi: 6 Bulan)
    internship_id: null,
    applied_at: null,
    status: null,
    active_at: null,
    ended_at: null,
  },
];
