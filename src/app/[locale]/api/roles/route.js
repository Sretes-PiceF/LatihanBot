import { NextResponse } from "next/server";
import { organizationRoles } from "@/data/organization-role";

// Kita gunakan variabel lokal agar data yang di-"POST" tersimpan sementara di memory selama server jalan
let mockDb = [...organizationRoles];

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId");
  const orgId = searchParams.get("organizationId");
  const role = searchParams.get("role"); // 1. Ambil parameter role

  let filteredData = mockDb;

  // Filter berdasarkan userId jika ada query (?userId=1)
  if (userId) {
    filteredData = filteredData.filter((r) => r.userId === parseInt(userId));
  }

  // Filter berdasarkan organizationId jika ada query (?organizationId=1)
  if (orgId) {
    filteredData = filteredData.filter(
      (r) => r.organizationId === parseInt(orgId),
    );
  }

  // 2. Filter berdasarkan role jika ada query (?role=owner atau ?role=member)
  if (role) {
    filteredData = filteredData.filter(
      (r) => r.role.toLowerCase() === role.toLowerCase(),
    );
  }

  return NextResponse.json(filteredData);
}

export async function POST(request) {
  try {
    const body = await request.json();

    const newRole = {
      id: mockDb.length + 1,
      userId: body.userId,
      organizationId: body.organizationId,
      role: body.role || "Member",
      joined_at: new Date().toISOString(),
      // Tambahkan field lain jika diperlukan seperti internship_id atau status
      internship_id: body.internship_id || null,
      status: body.status || "pending",
    };

    mockDb.push(newRole);
    return NextResponse.json(newRole, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: "Invalid request body" },
      { status: 400 },
    );
  }
}
        