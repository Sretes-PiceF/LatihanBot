import { NextResponse } from "next/server";
import { STATUSES_DATA } from "@/data/statuses";

// Variabel lokal untuk simulasi database (agar data yang ditambah tidak hilang sebelum restart server)
let dynamicStatuses = [...STATUSES_DATA];

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const groupId = searchParams.get("groupId");

  if (!groupId) {
    return NextResponse.json({ error: "groupId is required" }, { status: 400 });
  }

  // Filter status berdasarkan groupId
  const filtered = dynamicStatuses.filter(
    (s) => String(s.groupId) === String(groupId),
  );

  return NextResponse.json(filtered);
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { id, name, groupId, color } = body;

    if (!id || !name || !groupId) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const newStatus = {
      id,
      name,
      groupId,
      color: color || "border-t-orange-300",
    };
    dynamicStatuses.push(newStatus);

    return NextResponse.json(newStatus, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Invalid request" }, { status: 500 });
  }
}
