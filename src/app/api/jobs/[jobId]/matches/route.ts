import { UserRole } from "@prisma/client";
import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/session";
import { hasPermission } from "@/lib/auth/authorization";
import { calculateAndPersistMatches, getJobWithMatches } from "@/lib/mvp/service";

type RouteContext = { params: Promise<{ jobId: string }> };

export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: RouteContext) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }
  try {
    const job = await getJobWithMatches((await params).jobId, user);
    if (!job) {
      return NextResponse.json({ error: "Job not found." }, { status: 404 });
    }
    return NextResponse.json({
      job: { ...job, matches: job.matches.map((match) => ({ ...match, freelancer: { ...match.freelancer, rawText: undefined } })) }
    });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Forbidden." }, { status: 403 });
  }
}

export async function POST(_request: Request, { params }: RouteContext) {
  const user = await getCurrentUser();
  if (!user || !hasPermission(user.role as UserRole, "RUN_MATCHING")) {
    return NextResponse.json({ error: "Customer or admin access required." }, { status: 403 });
  }
  const jobId = (await params).jobId;
  try {
    await calculateAndPersistMatches(jobId, user);
    return NextResponse.json({ ok: true, jobId });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to calculate matches." }, { status: 422 });
  }
}
