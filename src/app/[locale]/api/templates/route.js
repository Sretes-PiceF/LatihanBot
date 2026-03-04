import { NextResponse } from "next/server";
import { templates } from "@/data/mail-templates";

// GET ALL TEMPLATES
export async function GET() {
  return NextResponse.json(templates);
}

// CREATE NEW TEMPLATE
export async function POST(request) {
  try {
    const body = await request.json();

    const newTemplate = {
      id: Math.random().toString(36).substr(2, 9), // Generate ID acak
      name: body.name || "Template Tanpa Nama",
      subject: body.subject || "",
      html: body.html || "",
      created_by: body.created_by || "1", // Mock user ID
      created_at: new Date().toISOString(),
      fields: body.fields || [],
    };

    templates.push(newTemplate);
    return NextResponse.json(newTemplate, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Gagal membuat template" },
      { status: 500 },
    );
  }
}
