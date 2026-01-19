import { NextResponse } from "next/server";
import { applications } from "@/data/applications";

// UPDATE (Edit Cover Letter / Resume)
export async function PATCH(request, { params }) {
  const { id } = params;
  const body = await request.json();

  const index = applications.findIndex((app) => app.id === parseInt(id));

  if (index === -1) {
    return NextResponse.json({ message: "Not Found" }, { status: 404 });
  }

  // Update data di memory
  applications[index] = { ...applications[index], ...body };

  return NextResponse.json(applications[index]);
}

// DELETE (Batalkan Pengajuan)
export async function DELETE(request, { params }) {
  const { id } = params;
  const index = applications.findIndex((app) => app.id === parseInt(id));

  if (index === -1) {
    return NextResponse.json({ message: "Not Found" }, { status: 404 });
  }

  applications.splice(index, 1);
  return NextResponse.json({ message: "Application deleted" });
}
