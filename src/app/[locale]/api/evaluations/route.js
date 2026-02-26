import { NextResponse } from "next/server";
import { evaluations } from "@/data/evaluations";
import { users } from "@/data/users"; // 1. IMPORT DATA USER JUGA DI SINI

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);

    const orgId = searchParams.get("orgId");
    const category = searchParams.get("category");
    const search = searchParams.get("search");
    const startDate = searchParams.get("startDate");
    const endDate = searchParams.get("endDate");
    const page = parseInt(searchParams.get("page")) || 1;
    const limit = parseInt(searchParams.get("limit")) || 10;

    let filteredData = [...evaluations];

    // 1. Filter Organization (Mandatory)
    if (orgId) {
      filteredData = filteredData.filter(
        (item) => String(item.orgId) === String(orgId),
      );
    }

    // 2. Filter Kategori
    if (category && category !== "all" && category !== "") {
      filteredData = filteredData.filter(
        (item) => item.category.toLowerCase() === category.toLowerCase(),
      );
    }

    // 3. PERBAIKAN SEARCH: Bisa cari Deskripsi, Note, dan NAMA USER
    if (search) {
      const query = search.toLowerCase();
      filteredData = filteredData.filter((item) => {
        // Cari info user berdasarkan user_id yang ada di penilaian
        const user = users.find((u) => String(u.id) === String(item.user_id));
        const userName = user ? user.name.toLowerCase() : "";

        return (
          userName.includes(query) || // Cari berdasarkan Nama
          item.description?.toLowerCase().includes(query) || // Cari berdasarkan Deskripsi
          item.note?.toLowerCase().includes(query) // Cari berdasarkan Catatan
        );
      });
    }

    // 4. Filter Range Tanggal
    if (startDate) {
      const start = new Date(startDate);
      start.setHours(0, 0, 0, 0);
      filteredData = filteredData.filter(
        (item) => new Date(item.created_at) >= start,
      );
    }
    if (endDate) {
      const end = new Date(endDate);
      end.setHours(23, 59, 59, 999);
      filteredData = filteredData.filter(
        (item) => new Date(item.created_at) <= end,
      );
    }

    // Sort terbaru
    filteredData.sort(
      (a, b) => new Date(b.created_at) - new Date(a.created_at),
    );

    // Pagination
    const totalItems = filteredData.length;
    const totalPages = Math.ceil(totalItems / limit);
    const startIndex = (page - 1) * limit;
    const paginatedData = filteredData.slice(startIndex, startIndex + limit);

    return NextResponse.json({
      data: paginatedData,
      meta: {
        totalItems,
        totalPages,
        currentPage: page,
        limit,
      },
    });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();

    // Validasi input
    const { orgId, user_id, value_number, category, created_by } = body;
    if (!orgId || !user_id || value_number === undefined) {
      return NextResponse.json(
        {
          message:
            "Data tidak lengkap (orgId, user_id, value_number wajib isi)",
        },
        { status: 400 },
      );
    }

    // Buat data baru
    const newEvaluation = {
      id:
        evaluations.length > 0
          ? Math.max(...evaluations.map((e) => e.id)) + 1
          : 1,
      created_at: new Date().toISOString(),
      created_by: created_by || 1, // Asumsi ID User penilai
      orgId: parseInt(orgId),
      user_id: parseInt(user_id),
      category: category || "Umum",
      description: body.description || "",
      value_number: parseFloat(value_number),
      value_alphabet: calculateAlphabet(parseFloat(value_number)),
      note: body.note || "",
    };

    evaluations.push(newEvaluation);

    return NextResponse.json(
      { message: "Penilaian berhasil ditambahkan", data: newEvaluation },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Terjadi kesalahan server" },
      { status: 500 },
    );
  }
}

// Helper function
function calculateAlphabet(score) {
  if (score >= 85) return "A";
  if (score >= 75) return "B";
  if (score >= 65) return "C";
  if (score >= 50) return "D";
  return "E";
}
