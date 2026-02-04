import { NextResponse } from "next/server";
import { project } from "@/data/project";
export async function GET() {
  // Simulasi delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  return NextResponse.json({
    success: true,
    data: project,
  });
}
