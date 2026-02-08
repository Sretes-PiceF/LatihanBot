import { NextResponse } from "next/server";
import { project } from "@/data/project";

export async function GET(request) {
  // Simulasi delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id"); // Query untuk ID Project spesifik
  const orgId = searchParams.get("orgId"); // Query untuk ID Organisasi

  // 1. JIKA ADA QUERY ID (Mencari 1 project spesifik)
  if (id) {
    // Kita gunakan .filter agar return tetap ARRAY (mencegah error .filter is not a function di frontend)
    const foundProject = project.filter((p) => String(p.id) === String(id));

    if (foundProject.length === 0) {
      return NextResponse.json(
        { success: false, message: "Project tidak ditemukan" },
        { status: 404 },
      );
    }

    return NextResponse.json({
      success: true,
      data: foundProject,
    });
  }

  // 2. JIKA ADA QUERY ORGID (Mencari semua project dalam organisasi)
  if (orgId) {
    const filteredProjects = project.filter(
      (p) => String(p.idorganization) === String(orgId),
    );

    return NextResponse.json({
      success: true,
      data: filteredProjects,
    });
  }

  // 3. JIKA TIDAK ADA PARAMETER (Kembalikan semua)
  return NextResponse.json({
    success: true,
    data: project,
  });
}
