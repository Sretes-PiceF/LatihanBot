import { NextResponse } from "next/server";
import { TASKS_DATA } from "@/data/tasks";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const groupId = searchParams.get("groupId");

  // Ambil hanya yang statusnya 'completed'
  let filtered = TASKS_DATA.filter((t) => t.status === "completed");

  if (groupId) {
    filtered = filtered.filter((t) => String(t.groupId) === String(groupId));
  }

  return NextResponse.json(filtered);
}
