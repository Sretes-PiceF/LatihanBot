import { NextResponse } from "next/server";
import { TASKS_DATA } from "@/data/tasks";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const groupId = searchParams.get("groupId");
  const userId = searchParams.get("userId"); // 1. Tangkap parameter userId

  let filtered = [...TASKS_DATA];

  // 2. Filter berdasarkan groupId jika ada
  if (groupId) {
    filtered = filtered.filter((t) => String(t.groupId) === String(groupId));
  }

  // 3. Filter berdasarkan userId (done_by) jika ada
  if (userId) {
    filtered = filtered.filter((t) => String(t.done_by) === String(userId));
  }

  return NextResponse.json(filtered);
}
