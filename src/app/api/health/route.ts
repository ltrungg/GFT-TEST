import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    name: "FitLance",
    status: "ok",
    stage: "mvp-runtime",
    timestamp: new Date().toISOString()
  });
}
