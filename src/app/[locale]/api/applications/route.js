import { NextResponse } from "next/server";
import { applications } from "@/data/applications";
import { internships } from "@/data/interships";

export async function GET() {
  // Melakukan "JOIN" antara applications dan internships
  const detailedApplications = applications.map((app) => {
    const internship = internships.find((i) => i.id === app.internship_id);
    return {
      ...app,
      ...internship, // Menggabungkan data perusahaan dan posisi
      id: app.id, // Pastikan ID application tetap yang utama
    };
  });

  return NextResponse.json(detailedApplications);
}
