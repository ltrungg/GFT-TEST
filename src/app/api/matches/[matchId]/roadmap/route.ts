import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/session";
import { generateRoadmapForMatch } from "@/lib/mvp/service";

type RouteContext = { params: Promise<{ matchId: string }> };

export async function POST(_request: Request, { params }: RouteContext) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }
  try {
    const roadmap = await generateRoadmapForMatch((await params).matchId, user);
    return NextResponse.json({ roadmap });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to generate roadmap." }, { status: 422 });
  }
}
