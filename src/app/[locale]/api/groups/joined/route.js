import { NextResponse } from "next/server";
import { joinedGroups } from "@/data/joined-groups";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");
    const groupId = searchParams.get("groupId");

    let filtered = [...joinedGroups];

    // Filter berdasarkan User ID (Melihat semua grup yang diikuti user tertentu)
    if (userId) {
      filtered = filtered.filter((item) => item.userId === parseInt(userId));
    }

    // Filter berdasarkan Group ID (Melihat siapa saja yang join grup tertentu)
    if (groupId) {
      filtered = filtered.filter((item) => item.groupId === parseInt(groupId));
    }

    return NextResponse.json(filtered);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
