export let users = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice@gmail.com",
    password: "alice123",
    role: ["member"],
    isActive: true,
  },
  {
    id: 2,
    name: "Daffa Ryadi",
    email: "daffa@gmail.com",
    password: "password123",
    role: ["member"],
    isActive: true,
  },
  {
    id: 3,
    name: "Aziz Muhammad",
    email: "AzizM@gmail.com",
    password: "password123",
    role: ["member"],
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
