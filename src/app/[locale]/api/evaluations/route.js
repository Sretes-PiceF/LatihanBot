import { NextResponse } from "next/server";
import { evaluations } from "@/data/evaluations";

// --- HANDLER GET (Ambil Data & Filter) ---
export async function GET(request) {
  const { searchParams } = new URL(request.url);

  const orgId = searchParams.get("orgId");
  const category = searchParams.get("category");
  const search = searchParams.get("search");

  let filteredData = [...evaluations];

  // Filter berdasarkan Organization ID (Wajib)
  if (orgId) {
    filteredData = filteredData.filter(
      (item) => item.orgId === parseInt(orgId),
    );
  }

  // Filter berdasarkan Kategori
  if (category && category !== "all") {
    filteredData = filteredData.filter((item) => item.category === category);
  }

  // Filter berdasarkan Search (Deskripsi atau Note)
  if (search) {
    const query = search.toLowerCase();
    filteredData = filteredData.filter(
      (item) =>
        item.description?.toLowerCase().includes(query) ||
        item.note?.toLowerCase().includes(query),
    );
  }

  return NextResponse.json(filteredData);
}

// --- HANDLER POST (Tambah Data) ---
export async function POST(request) {
  try {
    const body = await request.json();

    // Validasi sederhana
    if (!body.orgId || !body.user_id || !body.value_number) {
      return NextResponse.json(
        { message: "Data tidak lengkap" },
        { status: 400 },
      );
    }

    // Buat data baru
    const newEvaluation = {
      id: evaluations.length + 1,
      created_at: new Date().toISOString(),
      created_by: body.created_by || "System",
      orgId: parseInt(body.orgId),
      user_id: parseInt(body.user_id),
      category: body.category || "Umum",
      description: body.description || "",
      value_number: parseFloat(body.value_number),
      value_alphabet: calculateAlphabet(body.value_number),
      note: body.note || "",
    };

    evaluations.push(newEvaluation);

    return NextResponse.json(newEvaluation, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: "Terjadi kesalahan server" },
      { status: 500 },
    );
  }
}

// Helper function untuk menentukan nilai huruf otomatis
function calculateAlphabet(score) {
  if (score >= 85) return "A";
  if (score >= 75) return "B";
  if (score >= 60) return "C";
  return "D";
}
