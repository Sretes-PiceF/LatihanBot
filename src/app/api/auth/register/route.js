import { users, getNewId } from "../../../../data/users";

export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method Not Allowed" });
  }

  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Semua field wajib diisi!" });
  }

  const exist = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase()
  );

  if (exist) {
    return res.status(400).json({ message: "Email sudah digunakan" });
  }

  const newUser = {
    id: getNewId(),
    name,
    email,
    password,
    role: ["member"],
    isActive: true,
  };

  users.push(newUser);

  return res.status(201).json({
    message: "Registrasi berhasil",
    user: {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
    },
  });
}
