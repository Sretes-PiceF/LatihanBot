import { NextResponse } from "next/server";
// Import DUA-DUANYA: data project utama & data relasi join
// PERHATIKAN NAMANYA: 'project' dan 'joinedProject' (tanpa s)
import { project } from "@/data/project";
import { joinedProject } from "@/data/joined-project";

export async function GET(request, { params }) {
  // -----------------------------------------------------------
  // 1. AWAIT PARAMS (FIX UTAMA)
  // -----------------------------------------------------------
  const resolvedParams = await params;
  const id = resolvedParams.id;

  // Cek validitas ID
  if (!id || id === "undefined" || id === "null") {
    return NextResponse.json(
      { success: false, message: "ID Project tidak valid" },
      { status: 400 },
    );
  }

  // -----------------------------------------------------------
  // 2. LOGIKA PENCARIAN
  // -----------------------------------------------------------

  // FIX DISINI: Gunakan 'project' (sesuai import), BUKAN 'projects'
  const foundProject = project.find((p) => String(p.id) === String(id));

  if (!foundProject) {
    return NextResponse.json(
      { success: false, message: `Project id ${id} tidak ditemukan` },
      { status: 404 },
    );
  }

  // FIX DISINI: Gunakan 'joinedProject' (sesuai import), BUKAN 'joinedProjects'
  const projectMembers = joinedProject.filter(
    (jp) => String(jp.projectId) === String(id),
  );

  // -----------------------------------------------------------
  // 3. RETURN HASIL
  // -----------------------------------------------------------
  return NextResponse.json({
    success: true,
    data: {
      ...foundProject,
      members: projectMembers,
    },
  });
}
