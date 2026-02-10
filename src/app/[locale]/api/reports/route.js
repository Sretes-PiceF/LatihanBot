import { NextResponse } from "next/server";
import { MOCK_REPORTS } from "@/data/reports";

// GET: Ambil daftar laporan dengan filter OrgId, UserId, Range Tanggal, dan Pagination
export async function GET(request) {
  const { searchParams } = new URL(request.url);

  // 1. Ambil Parameter Filter
  const startDateParam = searchParams.get("startDate");
  const endDateParam = searchParams.get("endDate");
  const orgIdParam = searchParams.get("orgId");
  const userIdParam = searchParams.get("userId");
  const projectIdParam = searchParams.get("projectId"); // Opsional: jika ada filter project

  // 2. Ambil Parameter Pagination (Default: page 1, limit 10)
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "10");

  let filteredData = [...MOCK_REPORTS];

  // 3. Logika Filter Organization
  if (orgIdParam) {
    filteredData = filteredData.filter(
      (report) => String(report.orgId) === String(orgIdParam),
    );
  }

  // 4. Logika Filter User
  if (userIdParam) {
    filteredData = filteredData.filter(
      (report) => String(report.created_by) === String(userIdParam),
    );
  }

  // 5. Logika Filter Project (Opsional, sesuaikan dengan struktur data Anda)
  if (projectIdParam && projectIdParam !== "all") {
    filteredData = filteredData.filter(
      (report) => String(report.projectId) === String(projectIdParam),
    );
  }

  // 6. Logika Filter Tanggal
  if (startDateParam || endDateParam) {
    // Set jam ke awal hari (00:00:00) untuk start
    const filterStart = startDateParam
      ? new Date(startDateParam).setHours(0, 0, 0, 0)
      : -Infinity;

    // Set jam ke akhir hari (23:59:59) untuk end
    const filterEnd = endDateParam
      ? new Date(endDateParam).setHours(23, 59, 59, 999)
      : Infinity;

    filteredData = filteredData.filter((report) => {
      const reportStart = new Date(report.startDate).getTime();
      // Jika endDate kosong, anggap sama dengan startDate (laporan 1 hari)
      const reportEnd = new Date(report.endDate || report.startDate).getTime();

      // Cek apakah rentang laporan berisan dengan rentang filter
      return reportStart <= filterEnd && reportEnd >= filterStart;
    });
  }

  // 7. Urutkan dari startDate terbaru (Sorting)
  filteredData.sort((a, b) => new Date(b.startDate) - new Date(a.startDate));

  // --- LOGIKA PAGINATION ---

  // Hitung total data setelah difilter (sebelum dipotong pagination)
  const totalItems = filteredData.length;

  // Hitung total halaman
  const totalPage = Math.ceil(totalItems / limit);

  // Tentukan index awal dan akhir untuk slice
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;

  // Potong data sesuai halaman yang diminta
  const paginatedData = filteredData.slice(startIndex, endIndex);

  // Kembalikan respons dengan format { data, meta }
  return NextResponse.json({
    data: paginatedData,
    meta: {
      page: page,
      limit: limit,
      totalItems: totalItems,
      totalPage: totalPage,
    },
  });
}

// POST: Tambah laporan baru (Tidak berubah)
export async function POST(request) {
  try {
    const body = await request.json();

    const newEntries = body.map((d) => {
      const todayStr = new Date().toISOString().split("T")[0];

      return {
        id: Math.floor(Math.random() * 100000), // Mock ID
        startDate: d.startDate || todayStr,
        endDate: d.endDate || d.startDate || todayStr,
        orgId: d.orgId || 47,
        groupId: d.groupId || 11,
        projectId: d.projectId || null, // Pastikan field ini ada jika dipakai filter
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
