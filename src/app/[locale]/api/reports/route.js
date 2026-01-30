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
    const filterStart = startDateParam
      ? new Date(startDateParam).setHours(0, 0, 0, 0)
      : -Infinity;

    const filterEnd = endDateParam
      ? new Date(endDateParam).setHours(23, 59, 59, 999)
      : Infinity;

    filteredData = filteredData.filter((report) => {
      // Menggunakan startDate dan endDate dari model data baru
      const reportStart = new Date(report.startDate).getTime();
      const reportEnd = new Date(report.endDate || report.startDate).getTime();

      /**
       * Logika Overlap:
       * Laporan ditampilkan jika rentang laporan bersinggungan dengan rentang filter.
       * Rumus: (ReportStart <= FilterEnd) DAN (ReportEnd >= FilterStart)
       */
      return reportStart <= filterEnd && reportEnd >= filterStart;
    });
  }

  // Urutkan dari startDate terbaru
  filteredData.sort((a, b) => new Date(b.startDate) - new Date(a.startDate));

  return NextResponse.json(filteredData);
}

// POST: Tambah laporan baru
export async function POST(request) {
  try {
    const body = await request.json(); // Data array dari frontend

    const newEntries = body.map((d) => {
      // Pastikan format tanggal YYYY-MM-DD
      const todayStr = new Date().toISOString().split("T")[0];

      return {
        id: Math.floor(Math.random() * 100000), // Mock ID numerik
        // Jika dari UI mengirim rentang, gunakan itu. Jika tidak, default hari ini.
        startDate: d.startDate || todayStr,
        endDate: d.endDate || d.startDate || todayStr,
        orgId: d.orgId || 47,
        groupId: d.groupId || 11,
        tasks: Array.isArray(d.tasks)
          ? d.tasks
          : d.tasks.split("\n").filter((t) => t.trim() !== ""),
        description: d.description || "Laporan baru",
        files: d.files || d.previews || [],
        created_by: d.userId || 101,
        created_at: new Date().toISOString(),
        updated_by: null,
        updated_at: null,
        ver1: false,
        ver1_at: null,
        ver1_by: null,
        ver2: false,
        ver2_at: "",
        ver2_by: null,
      };
    });

    // Push ke array in-memory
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
