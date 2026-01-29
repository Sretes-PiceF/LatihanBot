import { NextResponse } from "next/server";
import { MOCK_REPORTS } from "@/data/reports";

// GET: Ambil daftar laporan dengan filter Range Tanggal
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const startDateParam = searchParams.get("startDate");
  const endDateParam = searchParams.get("endDate");

  let filteredData = [...MOCK_REPORTS];

  // Logika Filter
  if (startDateParam || endDateParam) {
    filteredData = filteredData.filter((report) => {
      const reportDate = new Date(report.date).getTime();

      // 1. Tentukan batas bawah (Start Date)
      // Jika tidak ada startDate, anggap dari awal waktu (-Infinity)
      // Set ke 00:00:00 agar mencakup laporan di hari yang sama mulai pagi
      let start = -Infinity;
      if (startDateParam) {
        const startObj = new Date(startDateParam);
        startObj.setHours(0, 0, 0, 0);
        start = startObj.getTime();
      }

      // 2. Tentukan batas atas (End Date)
      // Jika tidak ada endDate, anggap sampai akhir zaman (Infinity)
      // Set ke 23:59:59 agar laporan yang dibuat malam hari tetap masuk
      let end = Infinity;
      if (endDateParam) {
        const endObj = new Date(endDateParam);
        endObj.setHours(23, 59, 59, 999);
        end = endObj.getTime();
      }

      return reportDate >= start && reportDate <= end;
    });
  }

  // Opsional: Urutkan dari yang terbaru
  filteredData.sort((a, b) => new Date(b.date) - new Date(a.date));

  return NextResponse.json(filteredData);
}

// POST: Tambah laporan baru
export async function POST(request) {
  try {
    const body = await request.json(); // Data dari frontend

    const newEntries = body.map((d) => ({
      id: (Date.now() + Math.random()).toString(),
      // Gunakan ISO String agar konsisten dengan filter tanggal
      date: new Date().toISOString(),
      orgId: 47, // Default atau ambil dari body jika ada
      groupId: d.groupId || 11, // Default jika kosong
      project: d.projectName || "Project Tanpa Nama",
      tasks: Array.isArray(d.tasks)
        ? d.tasks // Jika dikirim sebagai array
        : d.tasks.split("\n").filter((t) => t.trim() !== ""), // Jika string multiline
      description: "Laporan harian baru",
      files: d.previews || [],
      created_by: 101, // Mock User ID
      created_at: new Date().toISOString(),
      updated_by: null,
      updated_at: null,
      ver1: false,
      ver2: false,
    }));

    // Push ke array in-memory (Data akan reset jika server restart)
    MOCK_REPORTS.push(...newEntries);

    return NextResponse.json(
      { message: "Success", data: newEntries },
      { status: 201 },
    );
  } catch (error) {
    console.error("Error creating report:", error);
    return NextResponse.json(
      { error: "Gagal simpan laporan" },
      { status: 500 },
    );
  }
}
