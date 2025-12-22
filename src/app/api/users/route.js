// app/api/users/route.js
import { users } from "@/data/users";
import { NextResponse } from "next/server";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);

    // Ambil parameter filter dari URL
    const role = searchParams.get("role");
    const name = searchParams.get("name");
    const category = searchParams.get("category");
    const publicOnly = searchParams.get("publicOnly");

    let filteredUsers = [...users];

    // 1. Filter berdasarkan Role (member, admin, industri)
    if (role) {
      filteredUsers = filteredUsers.filter((user) =>
        user.role.includes(role.toLowerCase())
      );
    }

    // 2. Filter berdasarkan Nama (Search)
    if (name) {
      const searchName = name.toLowerCase();
      filteredUsers = filteredUsers.filter((user) =>
        user.name.toLowerCase().includes(searchName)
      );
    }

    // 3. Filter berdasarkan Kategori (Mahasiswa, Siswa, Umum, dll)
    if (category) {
      filteredUsers = filteredUsers.filter(
        (user) => user.category === category
      );
    }

    // 4. Filter isPublic (Secara default tampilkan yang public saja jika diminta)
    if (publicOnly === "true") {
      filteredUsers = filteredUsers.filter((user) => user.isPublic === true);
    }

    // --- KEAMANAN ---
    // Jangan pernah mengirimkan 'password' ke client melalui API
    const safeUsers = filteredUsers.map((user) => {
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    });

    return NextResponse.json(
      {
        status: "success",
        total: safeUsers.length,
        data: safeUsers,
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        status: "error",
        message: "Terjadi kesalahan saat mengambil data",
      },
      { status: 500 }
    );
  }
}
