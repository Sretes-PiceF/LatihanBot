import { NextResponse } from "next/server";
// Pastikan path import sesuai dengan struktur folder Anda
import { project } from "@/data/project";
import { joinedProject } from "@/data/joined-project";

export async function GET(request) {
  // Simulasi delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id"); // ID Project spesifik
  const orgId = searchParams.get("orgId"); // ID Organisasi
  const userId = searchParams.get("userId"); // Query BARU: ID User

  // 1. JIKA ADA QUERY ID (Mencari 1 project spesifik)
  if (id) {
    const foundProject = project.filter((p) => String(p.id) === String(id));
    if (foundProject.length === 0) {
      return NextResponse.json(
        { success: false, message: "Project tidak ditemukan" },
        { status: 404 },
      );
    }
    return NextResponse.json({ success: true, data: foundProject });
  }

  // 2. JIKA ADA QUERY ORGID (Mencari semua project dalam organisasi)
  if (orgId) {
    const filteredProjects = project.filter(
      (p) => String(p.idorganization) === String(orgId),
    );
    return NextResponse.json({ success: true, data: filteredProjects });
  }

  // 3. JIKA ADA QUERY USERID (Mencari project yang diikuti user) -- LOGIKA BARU
  if (userId) {
    // a. Cari di joinedProject dimana userId cocok DAN user belum keluar (out_at === null)
    const activeMemberships = joinedProject.filter(
      (jp) => String(jp.userId) === String(userId) && jp.out_at === null,
    );

    // b. Ambil hanya projectId-nya saja (contoh: [1, 2, 4])
    const joinedProjectIds = activeMemberships.map((jp) => jp.projectId);

    // c. Filter data project utama berdasarkan ID yang didapat
    const userProjects = project.filter((p) => joinedProjectIds.includes(p.id));

    return NextResponse.json({
      success: true,
      data: userProjects,
    });
  }

  // 4. JIKA TIDAK ADA PARAMETER (Kembalikan semua)
  return NextResponse.json({
    success: true,
    data: project,
  });
}
