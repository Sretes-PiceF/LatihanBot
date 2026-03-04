import { NextResponse } from "next/server";
import { templates } from "@/data/templates";

// GET DETAIL
export async function GET(request, { params }) {
  const { id } = await params;
  const template = templates.find((t) => t.id === id);

  if (!template) {
    return NextResponse.json({ error: "Not Found" }, { status: 404 });
  }

  return NextResponse.json(template);
}

// UPDATE TEMPLATE
export async function PUT(request, { params }) {
  const { id } = await params;
  const body = await request.json();
  const index = templates.findIndex((t) => t.id === id);

  if (index === -1) {
    return NextResponse.json({ error: "Not Found" }, { status: 404 });
  }

  // Proteksi: Jangan biarkan template sistem diupdate lewat API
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
  const index = templates.findIndex((t) => t.id === id);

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
