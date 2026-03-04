import { NextResponse } from "next/server";
import { templates } from "@/data/mail-templates";

// GET DETAIL
export async function GET(request, { params }) {
  // Await params untuk Next.js 15+
  const { id } = await params;

  // Gunakan toString() agar perbandingan ID string vs number tetap cocok
  const template = templates.find((t) => t.id.toString() === id.toString());

  if (!template) {
    return NextResponse.json({ error: "Not Found" }, { status: 404 });
  }

  return NextResponse.json(template);
}

// UPDATE TEMPLATE
export async function PUT(request, { params }) {
  const { id } = await params;
  const body = await request.json();

  // Gunakan toString() untuk mencari index
  const index = templates.findIndex((t) => t.id.toString() === id.toString());

  if (index === -1) {
    return NextResponse.json({ error: "Not Found" }, { status: 404 });
  }

  // Proteksi: Jangan biarkan template sistem diupdate
  if (templates[index].created_by === null) {
    return NextResponse.json(
      { error: "Template sistem tidak boleh diubah" },
      { status: 403 },
    );
  }

  templates[index] = {
    ...templates[index],
    name: body.name || templates[index].name,
    subject: body.subject || templates[index].subject,
    html: body.html || templates[index].html,
    fields: body.fields || templates[index].fields,
  };

  return NextResponse.json(templates[index]);
}

// DELETE TEMPLATE
export async function DELETE(request, { params }) {
  const { id } = await params;

  // Gunakan toString() untuk mencari index
  const index = templates.findIndex((t) => t.id.toString() === id.toString());

  if (index === -1) {
    return NextResponse.json({ error: "Not Found" }, { status: 404 });
  }

  // Proteksi: Jangan biarkan template sistem dihapus
  if (templates[index].created_by === null) {
    return NextResponse.json(
      { error: "Template sistem tidak boleh dihapus" },
      { status: 403 },
    );
  }

  templates.splice(index, 1);
  return NextResponse.json({ message: "Berhasil dihapus" });
}
