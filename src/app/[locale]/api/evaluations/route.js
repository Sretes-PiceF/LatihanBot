import { NextResponse } from "next/server";
import { evaluations } from "@/data/evaluations";
import { users } from "@/data/users";
import { joinedGroups } from "@/data/joined-groups"; // Data relasi User ke Group

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);

    const orgId = searchParams.get("orgId");
    const category = searchParams.get("category");
    const search = searchParams.get("search");
    const groupId = searchParams.get("groupId"); // Filter Grup
    const startDate = searchParams.get("startDate"); // Range tanggal created_at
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

    // 2. Filter Grup (Cari user yang tergabung dalam grup tertentu)
    if (groupId && groupId !== "all") {
      // Ambil daftar user_id yang ada di grup tersebut
      const userIdsInGroup = joinedGroups
        .filter((jg) => String(jg.groupId) === String(groupId))
        .map((jg) => jg.userId);

      filteredData = filteredData.filter((item) =>
        userIdsInGroup.includes(item.user_id),
      );
    }

    // 3. Filter Kategori
    if (category && category !== "all" && category !== "") {
      filteredData = filteredData.filter(
        (item) => item.category.toLowerCase() === category.toLowerCase(),
      );
    }

    // 4. Search (Nama User, Deskripsi, Note)
    if (search) {
      const query = search.toLowerCase();
      filteredData = filteredData.filter((item) => {
        const user = users.find((u) => String(u.id) === String(item.user_id));
        const userName = user ? user.name.toLowerCase() : "";

        return (
          userName.includes(query) ||
          item.description?.toLowerCase().includes(query) ||
          item.note?.toLowerCase().includes(query)
        );
      });
    }

    // 5. Filter Range Tanggal (Berdasarkan created_at)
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

    // Response disesuaikan dengan kebutuhan frontend (CustomPagination)
    return NextResponse.json({
      data: paginatedData,
      total: totalItems,
      totalPages: totalPages,
      currentPage: page,
      limit: limit,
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

    const {
      orgId,
      user_id,
      value_number,
      category,
      created_by,
      description,
      note,
      start_date, // Periode mulai
      end_date, // Periode selesai
    } = body;

    if (!orgId || !user_id || value_number === undefined) {
      return NextResponse.json(
        { message: "Data tidak lengkap" },
        { status: 400 },
      );
    }

    const newEvaluation = {
      id:
        evaluations.length > 0
          ? Math.max(...evaluations.map((e) => e.id)) + 1
          : 1,
      created_at: new Date().toISOString(),
      created_by: parseInt(created_by) || 1,
      orgId: parseInt(orgId),
      user_id: parseInt(user_id),
      category: category || "Kinerja",
      description: description || "",
      note: note || "",
      // Tambahkan periode penilaian
      start_date: start_date || new Date().toISOString(),
      end_date: end_date || new Date().toISOString(),
      value_number: parseFloat(value_number),
      value_alphabet: calculateAlphabet(parseFloat(value_number)),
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

function calculateAlphabet(score) {
  if (score >= 85) return "A";
  if (score >= 75) return "B";
  if (score >= 65) return "C";
  if (score >= 50) return "D";
  return "E";
}
