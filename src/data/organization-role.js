// data/organization-role.js
export const organizationRoles = [
  {
    id: 1,
    userId: 1, // Merujuk ke ID di data/users.js
    organizationId: 1,
    role: "OWNER",
    joined_at: "2023-01-15T08:00:00Z",
  },
  {
    id: 2,
    userId: 1,
    organizationId: 2,
    role: "Mentor",
    joined_at: "2023-05-20T10:00:00Z",
  },
  {
    id: 3,
    userId: 1,
    organizationId: 3,
    role: "Member",
    joined_at: "2023-02-10T09:30:00Z",
  },
  {
    id: 4,
    userId: 3,
    organizationId: 1,
    role: "Owner",
    joined_at: "2023-11-12T14:20:00Z",
  },
  {
    id: 5,
    userId: 1,
    organizationId: 42,
    role: "Owner",
    joined_at: "2023-08-05T11:15:00Z",
  },
  {
    id: 5,
    userId: 1,
    organizationId: 42,
    role: "Mentor",
    joined_at: "2023-08-05T11:15:00Z",
  },
  {
    id: 5,
    userId: 1,
    organizationId: 44,
    role: "Owner",
    joined_at: "2023-08-05T11:15:00Z",
  },
  {
    id: 5,
    userId: 1,
    organizationId: 44,
    role: "Wali-kelas",
    joined_at: "2023-08-05T11:15:00Z",
  },
];
