import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    name: "FitLance",
    status: "ok",
    stage: "architecture-scaffold",
    timestamp: new Date().toISOString()
  });
}
