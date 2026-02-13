import { NextResponse } from "next/server";
import { organizations } from "@/data/organizations";

// --- GET: Ambil Detail 1 Organisasi berdasarkan ID ---
export async function GET(req, { params }) {
  try {
    // Di Next.js terbaru (App Router), params harus di-await
    const resolvedParams = await params;
    const { id } = resolvedParams;

    // Cari organisasi
    // Gunakan == agar cocok baik string "1" maupun number 1
    const org = organizations.find((o) => o.id == id);

    if (!org) {
      return NextResponse.json(
        { message: "Organization tidak ditemukan" },
        { status: 404 },
      );
    }

    return NextResponse.json(org, { status: 200 });
  } catch (error) {
    console.error("API GET Organization Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}

// --- PUT: Update Data Organisasi ---
export async function PUT(req, { params }) {
  try {
    const resolvedParams = await params;
    const { id } = resolvedParams;
    const body = await req.json();

    // Cari index organisasi di array
    const index = organizations.findIndex((o) => o.id == id);

    if (index === -1) {
      return NextResponse.json(
        { message: "Organization tidak ditemukan" },
        { status: 404 },
      );
    }

    // Update data (Merge data lama dengan data baru)
    // Field 'id' dijaga agar tidak berubah
    organizations[index] = {
      ...organizations[index],
      ...body,
      id: organizations[index].id, // Pastikan ID tetap sama
    };

    return NextResponse.json(
      {
        message: "Organization berhasil diupdate",
        data: organizations[index],
      },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json({ error: "Gagal update data" }, { status: 500 });
  }
}

// --- DELETE: Hapus Organisasi ---
export async function DELETE(req, { params }) {
  try {
    const resolvedParams = await params;
    const { id } = resolvedParams;

    const index = organizations.findIndex((o) => o.id == id);

    if (index === -1) {
      return NextResponse.json(
        { message: "Organization tidak ditemukan" },
        { status: 404 },
      );
    }

    // Hapus dari array
    organizations.splice(index, 1);

    return NextResponse.json(
      { message: "Organization berhasil dihapus" },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Gagal menghapus data" },
      { status: 500 },
    );
  }
}
