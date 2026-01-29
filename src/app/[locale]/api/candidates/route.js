import { NextResponse } from "next/server";
import { candidates } from "@/data/candidates";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const jobId = searchParams.get("jobId");

  // Filter berdasarkan jobId (convert ke Number karena ID kamu angka)
  const filtered = jobId
    ? candidates.filter((c) => c.jobId === Number(jobId))
    : candidates;

  return NextResponse.json(filtered, { status: 200 });
}
