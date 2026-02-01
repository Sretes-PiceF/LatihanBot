import { NextResponse } from "next/server";
import { MOCK_REPORTS } from "@/data/reports";

// GET: Ambil daftar laporan dengan filter OrgId, UserId, dan Range Tanggal
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const startDateParam = searchParams.get("startDate");
  const endDateParam = searchParams.get("endDate");
  const orgIdParam = searchParams.get("orgId");
  const userIdParam = searchParams.get("userId"); // 1. Ambil param userId

  let filteredData = [...MOCK_REPORTS];

  // 2. Logika Filter Organization
  if (orgIdParam) {
    filteredData = filteredData.filter(
      (report) => String(report.orgId) === String(orgIdParam),
    );
  }

  // 3. Logika Filter User (BARU)
  if (userIdParam) {
    filteredData = filteredData.filter(
      (report) =>
        // Membandingkan created_by dengan userId yang dikirim
        String(report.created_by) === String(userIdParam),
    );
  }

  // 4. Logika Filter Tanggal
  if (startDateParam || endDateParam) {
    const filterStart = startDateParam
      ? new Date(startDateParam).setHours(0, 0, 0, 0)
      : -Infinity;

    const filterEnd = endDateParam
      ? new Date(endDateParam).setHours(23, 59, 59, 999)
      : Infinity;

    filteredData = filteredData.filter((report) => {
      const reportStart = new Date(report.startDate).getTime();
      const reportEnd = new Date(report.endDate || report.startDate).getTime();

      return reportStart <= filterEnd && reportEnd >= filterStart;
    });
  }

  // 5. Urutkan dari startDate terbaru
  filteredData.sort((a, b) => new Date(b.startDate) - new Date(a.startDate));

  return NextResponse.json(filteredData);
}

// POST: Tambah laporan baru (Tidak berubah, hanya disertakan untuk kelengkapan)
export async function POST(request) {
  try {
    const body = await request.json();

    const newEntries = body.map((d) => {
      const todayStr = new Date().toISOString().split("T")[0];

      return {
        id: Math.floor(Math.random() * 100000),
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
