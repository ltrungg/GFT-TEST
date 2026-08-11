"use server";

import { redirect } from "next/navigation";
import { requirePermission, requireUser } from "@/lib/auth/authorization";
import {
  calculateAndPersistMatches,
  createFreelancerFromInput,
  createJobFromInput,
  generateRoadmapForMatch
} from "@/lib/mvp/service";

export type MvpActionState = {
  error?: string;
};

function optionalNumber(value: FormDataEntryValue | null): number | undefined {
  if (typeof value !== "string" || !value.trim()) {
    return undefined;
  }
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined;
}

export async function createJobAction(
  _previousState: MvpActionState,
  formData: FormData
): Promise<MvpActionState> {
  const user = await requirePermission("POST_JOB", "/jobs/create");
  let jobId = "";
  try {
    const { id } = await createJobFromInput({
      ownerId: user.id,
      title: String(formData.get("title") ?? ""),
      description: String(formData.get("description") ?? ""),
      budgetMin: optionalNumber(formData.get("budgetMin")),
      budgetMax: optionalNumber(formData.get("budgetMax")),
      location: String(formData.get("location") ?? ""),
      workMode: String(formData.get("workMode") ?? "")
    });
    await calculateAndPersistMatches(id, user);
    jobId = id;
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Unable to create the job." };
  }
  redirect(`/jobs/${jobId}/matches`);
}

export async function createFreelancerAction(
  _previousState: MvpActionState,
  formData: FormData
): Promise<MvpActionState> {
  const user = await requirePermission("CREATE_PROFILE", "/freelancers/create");
  try {
    const fileValue = formData.get("cv");
    const file = fileValue instanceof File && fileValue.size > 0 ? fileValue : undefined;
    await createFreelancerFromInput({
      userId: user.id,
      file,
      profileText: String(formData.get("profileText") ?? ""),
      sourceFileName: file?.name
    });
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Unable to create the profile." };
  }
  redirect("/freelancers");
}

export async function generateRoadmapAction(
  _previousState: MvpActionState,
  formData: FormData
): Promise<MvpActionState> {
  const user = await requireUser("/matches");
  const matchId = String(formData.get("matchId") ?? "");
  if (!matchId) {
    return { error: "Match id is required." };
  }
  try {
    await generateRoadmapForMatch(matchId, user);
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Unable to generate the roadmap." };
  }
  redirect(`/matches/${matchId}`);
}

export async function recalculateMatchesAction(formData: FormData): Promise<void> {
  const user = await requirePermission("RUN_MATCHING", "/jobs");
  const jobId = String(formData.get("jobId") ?? "");
  if (!jobId) {
    return;
  }
  await calculateAndPersistMatches(jobId, user);
  redirect(`/jobs/${jobId}/matches`);
}
