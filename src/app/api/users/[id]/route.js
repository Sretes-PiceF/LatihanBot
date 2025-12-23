// app/api/users/[id]/route.js
import { users } from "@/data/users";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const user = users.find((u) => u.id === parseInt(id));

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
    return NextResponse.json(
      { status: "error", message: "Server Error" },
      { status: 500 }
    );
  }
}
