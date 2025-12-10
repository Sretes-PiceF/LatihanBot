
import { NextResponse } from "next/server";
import { internships } from "../../../data/internships"; // Pastikan path ini benar

// =======================
// 🔵 GET BY ID
// =======================
export async function GET(request, { params }) {
  // Ambil ID dari URL params
  const { id } = params;
  const internshipId = parseInt(id);

  const internship = internships.find((i) => i.id === internshipId);

  if (!internship) {
    return NextResponse.json(
      { message: "Internship tidak ditemukan!" },
      { status: 404 }
    );
  }

  return NextResponse.json(internship, { status: 200 });
}

// =======================
// 🟠 PATCH (UPDATE)
// =======================
export async function PATCH(request, { params }) {
  const { id } = params;
  const internshipId = parseInt(id);

  // Cari index data
  const internship = internships.find((i) => i.id === internshipId);

  if (!internship) {
    return NextResponse.json(
      { message: "Internship tidak ditemukan!" },
      { status: 404 }
    );
  }

  // Di App Router, kita harus parse body secara manual
  const body = await request.json();
  const { title, type, stipend, status, description, location, requirements } =
    body;

  // Update field
  if (title !== undefined) internship.title = title;
  if (type !== undefined) internship.type = type;
  if (stipend !== undefined) internship.stipend = stipend;
  if (status !== undefined) internship.status = status;
  if (description !== undefined) internship.description = description;
  if (location !== undefined) internship.location = location;
  if (requirements !== undefined) internship.requirements = requirements;

  return NextResponse.json({
    message: "Internship berhasil diperbarui",
    data: internship,
  });
}

// =======================
// 🔴 DELETE
// =======================
export async function DELETE(request, { params }) {
  const { id } = params;
  const internshipId = parseInt(id);

  const index = internships.findIndex((i) => i.id === internshipId);

  if (index === -1) {
    return NextResponse.json(
      { message: "Internship tidak ditemukan!" },
      { status: 404 }
    );
  }

  // Hapus data dari array
  internships.splice(index, 1);

  return NextResponse.json({ message: "Internship berhasil dihapus" });
}
