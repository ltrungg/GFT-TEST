import { UserRole } from "@prisma/client";
import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/session";
import { hasPermission } from "@/lib/auth/authorization";
import { createJobFromInput, listJobsForUser, calculateAndPersistMatches } from "@/lib/mvp/service";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }
  const jobs = await listJobsForUser(user);
  return NextResponse.json({ jobs });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user || !hasPermission(user.role as UserRole, "POST_JOB")) {
    return NextResponse.json({ error: "Customer or admin access required." }, { status: 403 });
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "JSON body required." }, { status: 400 });
  }

  try {
    const result = await createJobFromInput({
      ownerId: user.id,
      title: String(body.title ?? ""),
      description: String(body.description ?? ""),
      budgetMin: typeof body.budgetMin === "number" ? body.budgetMin : undefined,
      budgetMax: typeof body.budgetMax === "number" ? body.budgetMax : undefined,
      location: typeof body.location === "string" ? body.location : undefined,
      workMode: typeof body.workMode === "string" ? body.workMode : undefined
    });
    await calculateAndPersistMatches(result.id, user);
    return NextResponse.json({ jobId: result.id, profile: result.profile }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to create the job." },
      { status: 422 }
    );
  }
}
