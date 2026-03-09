import { NextResponse } from "next/server";
import { organizationRoles } from "@/data/organization-role";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const internship_id = searchParams.get("jobId");

  // Filter berdasarkan jobId (convert ke Number karena ID kamu angka)
  const filtered = internship_id
    ? organizationRoles.filter((c) => c.internship_id === Number(internship_id))
    : organizationRoles;

  return NextResponse.json(filtered, { status: 200 });
}
