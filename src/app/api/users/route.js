import { users } from "@/data/users";
import { organizationRoles } from "@/data/organization-role"; // 1. Import data relasi
import { NextResponse } from "next/server";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);

    const role = searchParams.get("role");
    const name = searchParams.get("name");
    const category = searchParams.get("category");
    const publicOnly = searchParams.get("publicOnly");

    let filteredUsers = [...users];

    // --- FILTERING LOGIC (Tetap sama) ---
    if (role) {
      filteredUsers = filteredUsers.filter((user) =>
        user.role.includes(role.toLowerCase())
      );
    }

    if (name) {
      const searchName = name.toLowerCase();
      filteredUsers = filteredUsers.filter((user) =>
        user.name.toLowerCase().includes(searchName)
      );
    }

    if (category) {
      filteredUsers = filteredUsers.filter(
        (user) => user.category === category
      );
    }

    if (publicOnly === "true") {
      filteredUsers = filteredUsers.filter((user) => user.isPublic === true);
    }

    // --- LOGIC RELASI (JOINING DATA) ---
    const safeUsers = filteredUsers.map((user) => {
      // Hapus password demi keamanan
      const { password, ...userWithoutPassword } = user;

      // Cari data organisasi yang memiliki userId yang sama dengan user.id
      const userOrganizations = organizationRoles.filter(
        (orgRole) => orgRole.userId === user.id
      );

      // Gabungkan data user dengan daftar organisasinya
      return {
        ...userWithoutPassword,
        organizations: userOrganizations, // Field baru hasil relasi
      };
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
    console.error(error);
    return NextResponse.json(
      {
        status: "error",
        message: "Terjadi kesalahan saat mengambil data",
      },
      { status: 500 }
    );
  }
}
