import { UserRole } from "@prisma/client";
import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth/session";
import { hasPermission } from "@/lib/auth/authorization";
import { createFreelancerFromInput, listProfilesForUser } from "@/lib/mvp/service";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }
  const profiles = await listProfilesForUser(user);
  return NextResponse.json({
    profiles: profiles.map(({ rawText: _rawText, ...profile }) => profile)
  });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user || !hasPermission(user.role as UserRole, "CREATE_PROFILE")) {
    return NextResponse.json({ error: "Freelancer or admin access required." }, { status: 403 });
  }

  try {
    const formData = await request.formData();
    const fileValue = formData.get("cv");
    const file = fileValue instanceof File && fileValue.size > 0 ? fileValue : undefined;
    const result = await createFreelancerFromInput({
      userId: user.id,
      file,
      profileText: String(formData.get("profileText") ?? ""),
      sourceFileName: file?.name
    });
    return NextResponse.json({ profileId: result.id, profile: result.profile }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to create the profile." },
      { status: 422 }
    );
  }
}
