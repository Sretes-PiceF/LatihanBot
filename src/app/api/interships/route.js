import { NextResponse } from "next/server";
import { internships, getNewInternshipId } from "@/data/interships";
import { organizations } from "@/data/organizations";

// GET All + Filtering by organization_id
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const organization_id = searchParams.get("organization_id");

    if (organization_id) {
      const filtered = internships.filter(
        (i) => i.organization_id === parseInt(organization_id)
      );
      return NextResponse.json(filtered, { status: 200 });
    }

    return NextResponse.json(internships, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}

// POST Create Internship
export async function POST(req) {
  try {
    const body = await req.json();
    const { organization_id, title, type } = body;

    if (!organization_id || !title || !type) {
      return NextResponse.json(
        { message: "Organization ID, Judul, dan Tipe wajib diisi!" },
        { status: 400 }
      );
    }

    const org = organizations.find((o) => o.id === parseInt(organization_id));
    if (!org) {
      return NextResponse.json(
        { message: "Organization tidak ditemukan!" },
        { status: 404 }
      );
    }

    if (org.type !== "company") {
      return NextResponse.json(
        { message: "Internship hanya untuk organization bertipe 'company'!" },
        { status: 400 }
      );
    }

    const newInternship = {
      id: getNewInternshipId(),
      organization_id: parseInt(organization_id),
      title,
      type,
      posted_at: new Date().toISOString().split("T")[0],
    };

    internships.push(newInternship);

    return NextResponse.json(
      { message: "Lowongan berhasil diterbitkan", data: newInternship },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
