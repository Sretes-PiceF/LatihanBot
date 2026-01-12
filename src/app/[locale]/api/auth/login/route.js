import { users } from "@/data/users";
import { NextResponse } from "next/server";

export async function POST(req) {
  const { email, password } = await req.json();

  const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

  if (!user) {
    return NextResponse.json(
      { message: "Email tidak ditemukan" },
      { status: 404 }
    );
  }

  if (user.password !== password) {
    return NextResponse.json({ message: "Password salah" }, { status: 400 });
  }

  if (!user.isActive) {
    return NextResponse.json({ message: "Akun tidak aktif" }, { status: 403 });
  }

  return NextResponse.json({
    message: "Login sukses",
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
}
