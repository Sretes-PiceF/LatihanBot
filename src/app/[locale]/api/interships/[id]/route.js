import { NextResponse } from "next/server";
import { internships } from "@/data/interships";
import { organizations } from "@/data/organizations";

// --- GET: Ambil Detail 1 Lowongan berdasarkan ID ---
export async function GET(req, { params }) {
  try {
    // PERBAIKAN 1: Await params (Wajib di Next.js versi baru/15+)
    const resolvedParams = await params;
    const { id } = resolvedParams;

    // PERBAIKAN 2: Pakai parseInt biar String URL cocok sama Number Database
    const job = internships.find((item) => item.id === parseInt(id));

    if (!job) {
      return NextResponse.json(
        { message: "Lowongan tidak ditemukan" },
        { status: 404 },
      );
    }

    // 2. Gabungkan (JOIN)
    const org = organizations.find(
      (o) => o.id === parseInt(job.organization_id),
    );

    const detailedJob = {
      ...job,
      company_name: org ? org.name : "Unknown Company",
      company_logo: org ? org.logo : null,
      company_type: org ? org.type : null,
    };

    return NextResponse.json(detailedJob, { status: 200 });
  } catch (error) {
    console.error("API GET Detail Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}

// --- DELETE ---
export async function DELETE(req, { params }) {
  try {
    const resolvedParams = await params; // Tambahkan await
    const { id } = resolvedParams;

    const index = internships.findIndex((item) => item.id === parseInt(id));

    if (index === -1) {
      return NextResponse.json(
        { message: "Lowongan tidak ditemukan untuk dihapus" },
        { status: 404 },
      );
    }

    internships.splice(index, 1);

    return NextResponse.json(
      { message: "Lowongan berhasil dihapus" },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Gagal menghapus data" },
      { status: 500 },
    );
  }
}

// --- PUT ---
export async function PUT(req, { params }) {
  try {
    const resolvedParams = await params; // Tambahkan await
    const { id } = resolvedParams;
    const body = await req.json();

    const index = internships.findIndex((item) => item.id === parseInt(id));

    if (index === -1) {
      return NextResponse.json(
        { message: "Lowongan tidak ditemukan" },
        { status: 404 },
      );
    }

    if (body.organization_id) {
      const orgExists = organizations.find(
        (o) => o.id === parseInt(body.organization_id),
      );
      if (!orgExists) {
        return NextResponse.json(
          { message: "Organization ID tidak valid" },
          { status: 400 },
        );
      }
    }

    internships[index] = {
      ...internships[index],
      ...body,
      id: parseInt(id),
    };

    return NextResponse.json(
      { message: "Lowongan berhasil diupdate", data: internships[index] },
      { status: 200 },
    );
  } catch (error) {
    console.error("API PUT Error:", error);
    return NextResponse.json({ error: "Gagal update data" }, { status: 500 });
  }
}
