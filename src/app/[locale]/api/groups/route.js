import { NextResponse } from "next/server";
import { groups } from "@/data/groups"; // Pastikan path ini benar (cek folder src jika ada)

// PAKSA Next.js untuk tidak melakukan caching
export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET(request) {
  try {
    // DEBUG: Cek di TERMINAL (bukan browser), data muncul atau tidak?
    console.log("DEBUG: Data yang diimport adalah:", groups);

    const { searchParams } = new URL(request.url);
    const orgId = searchParams.get("organizationId");

    // Jika ada filter organizationId
    if (orgId) {
      const filtered = groups.filter(
        (g) => g.organizationId === parseInt(orgId),
      );
      return NextResponse.json(filtered);
    }

    // Jika data ternyata kosong dari import, kita kirim status 500 supaya ketahuan
    if (!groups || groups.length === 0) {
      return NextResponse.json(
        {
          error: "Data kosong! Cek file data/groups.js Anda",
          path: "@/data/groups",
        },
        { status: 500 },
      );
    }

    return NextResponse.json(groups);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
