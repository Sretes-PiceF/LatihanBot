import { users } from "../../../data/users";

export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method Not Allowed" });
  }

  const { email, password } = req.body;

  const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

  if (!user) {
    return res.status(404).json({ message: "Email tidak ditemukan" });
  }

  if (user.password !== password) {
    return res.status(400).json({ message: "Password salah" });
  }

  if (!user.isActive) {
    return res.status(403).json({ message: "Akun tidak aktif" });
  }

  return res.status(200).json({
    message: "Login sukses",
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
}
