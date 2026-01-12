import { NextResponse } from "next/server";
import { internships, getNewInternshipId } from "@/data/interships";
import { organizations } from "@/data/organizations";

// HELPER: Fungsi untuk menggabungkan (JOIN) Internship dengan Organization
// Agar frontend mendapatkan data lengkap (company_name, logo, dll)
const getJoinedInternships = () => {
  return internships.map((job) => {
    // Cari organization berdasarkan ID
    const org = organizations.find(
      (o) => o.id === parseInt(job.organization_id)
    );

    // Gabungkan data
    return {
      ...job,
      company_name: org ? org.name : "Unknown Company",
      company_logo: org ? org.logo : null,
      // Opsional: Jika butuh data organisasi lain di card
      company_type: org ? org.type : null,
    };
  });
};

// GET All + Filtering by organization_id
export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const organization_id = searchParams.get("organization_id");

    // Ambil data yang sudah digabungkan (JOIN)
    let data = getJoinedInternships();

    // Filter jika ada parameter organization_id
    if (organization_id) {
      data = data.filter(
        (i) => i.organization_id === parseInt(organization_id)
      );
    }

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error("API GET Error:", error); // Log error ke terminal
    return NextResponse.json(
      { error: "Internal Server Error", details: String(error) },
      { status: 500 }
    );
  }
}

// POST Create Internship
export async function POST(req) {
  try {
    const body = await req.json();
    // Sesuaikan field dengan form yang Anda miliki
    const {
      organization_id,
      title,
      category,
      location_type,
      work_location,
      stipend,
      description,
    } = body;

    // 1. Validasi Input Dasar
    if (!organization_id || !title) {
      return NextResponse.json(
        { message: "Organization ID dan Judul wajib diisi!" },
        { status: 400 }
      );
    }

    // 2. Cek apakah Organization Valid
    const org = organizations.find((o) => o.id === parseInt(organization_id));
    if (!org) {
      return NextResponse.json(
        { message: "Organization tidak ditemukan!" },
        { status: 404 }
      );
    }

    // HAPUS VALIDASI INI: if (org.type !== "company")
    // Karena di data Anda type-nya "Perusahaan Teknologi", "BUMN", dll.

    // 3. Buat Object Baru
    const newInternship = {
      id: getNewInternshipId(),
      organization_id: parseInt(organization_id),
      title,
      category: category || "General",
      location_type: location_type || "Onsite",
      work_location: work_location || "Indonesia",
      stipend: stipend || null,
      description: description || "Deskripsi belum tersedia.",
      posted_at: new Date().toISOString(), // Gunakan ISO String lengkap agar sesuai format Frontend
      is_premium: false,
      is_hot: true,
      is_hiring: true,
      skills_required: [], // Default empty array agar tidak error map
    };

    // 4. Simpan ke Array (In-Memory Database)
    internships.push(newInternship);

    // 5. Kembalikan data yang sudah di-JOIN dengan info Company
    // Ini penting agar saat frontend menerima response, datanya sudah ada nama & logo
    const responseData = {
      ...newInternship,
      company_name: org.name,
      company_logo: org.logo,
    };

    return NextResponse.json(
      { message: "Lowongan berhasil diterbitkan", data: responseData },
      { status: 201 }
    );
  } catch (error) {
    console.error("API POST Error:", error);
    return NextResponse.json(
      { error: "Gagal membuat lowongan", details: String(error) },
      { status: 500 }
    );
  }
}
