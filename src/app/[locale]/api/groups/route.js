import { NextResponse } from "next/server";
import { groups } from "@/data/groups";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);

    // PERBAIKAN: Ambil "orgId" sesuai dengan yang dikirim Frontend
    // Kita buat fleksibel: cek "orgId" atau "organizationId"
    const orgId =
      searchParams.get("orgId") || searchParams.get("organizationId");

    if (orgId) {
      // Pastikan tipe datanya sama (parseInt) karena ID di data biasanya Number
      const filtered = groups.filter(
        (g) => String(g.organizationId) === String(orgId),
      );

      console.log(
        `DEBUG: Memfilter untuk OrgID ${orgId}. Ketemu: ${filtered.length} data`,
      );
      return NextResponse.json(filtered);
    }

    // Jika data ternyata kosong dari import
    if (!groups || groups.length === 0) {
      return NextResponse.json(
        { error: "Data kosong! Cek file data/groups.js Anda" },
        { status: 500 },
      );
    }

    // Jika tidak ada filter, tampilkan semua (atau bisa balikkan [] tergantung kebutuhan)
    return NextResponse.json(groups);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
