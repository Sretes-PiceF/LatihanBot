import { users } from "@/data/users";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  try {
    const { id } = await params; // 'id' di sini bisa berisi angka ID atau string Username

    // Cari user yang id-nya cocok (diubah ke string) ATAU username-nya cocok
    const user = users.find(
      (u) =>
        String(u.id) === id ||
        (u.username && u.username.toLowerCase() === id.toLowerCase())
    );

    if (!user) {
      return NextResponse.json(
        { status: "error", message: "User tidak ditemukan" },
        { status: 404 }
      );
    }

    // Keamanan: Hapus password sebelum dikirim
    const { password, ...safeUser } = user;

    return NextResponse.json(
      {
        status: "success",
        data: safeUser,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { status: "error", message: "Server Error" },
      { status: 500 }
    );
  }
}
