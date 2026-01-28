import { NextResponse } from "next/server";
import { MOCK_REPORTS } from "@/data/reports";

// GET: Ambil daftar laporan
export async function GET() {
  return NextResponse.json(MOCK_REPORTS);
}

// POST: Tambah laporan baru
export async function POST(request) {
  try {
    const body = await request.json(); // Data dari 'entries' di frontend

    // Mapping data dari format frontend ke format data dummy
    const newEntries = body.map((d) => ({
      id: (Date.now() + Math.random()).toString(),
      date: new Date().toISOString(),
      project: d.projectName,
      projectId: d.groupId,
      screenshots: d.previews,
      tasks: d.tasks.split("\n").filter((t) => t.trim() !== ""),
    }));

    // Di simulasi ini kita cuma push ke array (di real app pake DB)
    MOCK_REPORTS.push(...newEntries);

    return NextResponse.json(
      { message: "Success", data: newEntries },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Gagal simpan laporan" },
      { status: 500 },
    );
  }
}
