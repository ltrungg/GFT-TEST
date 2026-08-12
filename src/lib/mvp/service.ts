import { Prisma, UserRole } from "@prisma/client";
import { freelancerSchema, jobSchema, roadmapSchema } from "@/lib/ai/contracts";
import { getAiProvider } from "@/lib/ai/provider";
import { extractPdfText } from "@/lib/documents/pdf";
import { db } from "@/lib/db";
import { calculateMatch } from "@/lib/matching/match-engine";
import type { FreelancerProfile } from "@/features/freelancers/domain/types";
import type { JobProfile } from "@/features/jobs/domain/types";
import type { MatchResult } from "@/features/matching/domain/types";
import type { Roadmap } from "@/features/roadmaps/domain/types";
import type { AuthenticatedUser } from "@/lib/auth/session";

export class AccessDeniedError extends Error {
  constructor(message = "You do not have access to this resource.") {
    super(message);
    this.name = "AccessDeniedError";
  }
}

function asJson(value: unknown): Prisma.InputJsonValue {
  return value as Prisma.InputJsonValue;
}

function canViewJob(user: AuthenticatedUser, ownerId: string | null): boolean {
  return user.role === UserRole.ADMIN || (user.role === UserRole.CUSTOMER && ownerId === user.id);
}

function canViewMatch(
  user: AuthenticatedUser,
  ownerId: string | null,
  freelancerUserId: string | null
): boolean {
  return (
    user.role === UserRole.ADMIN ||
    (user.role === UserRole.CUSTOMER && ownerId === user.id) ||
    (user.role === UserRole.FREELANCER && freelancerUserId === user.id)
  );
}

export async function createJobFromInput(input: {
  ownerId: string;
  title: string;
  description: string;
  budgetMin?: number;
  budgetMax?: number;
  location?: string;
  workMode?: string;
}): Promise<{ id: string; profile: JobProfile }> {
  const title = input.title.trim();
  const description = input.description.trim();
  if (title.length < 3 || description.length < 30) {
    throw new Error("Provide a job title and at least 30 characters of description.");
  }

  const provider = getAiProvider();
  const profile = jobSchema.parse(await provider.extractJob(`${title}\n${description}`));
  const job = await db.job.create({
    data: {
      ownerId: input.ownerId,
      title: profile.title,
      rawDescription: description,
      category: profile.domain,
      location: input.location?.trim() || null,
      workMode: input.workMode?.trim() || null,
      budgetMin: input.budgetMin,
      budgetMax: input.budgetMax,
      normalizedData: asJson(profile)
    },
    select: { id: true }
  });

  return { id: job.id, profile };
}

export async function createFreelancerFromInput(input: {
  userId: string;
  file?: File;
  profileText?: string;
  sourceFileName?: string;
}): Promise<{ id: string; profile: FreelancerProfile }> {
  const sourceText = input.file
    ? await extractPdfText(input.file)
    : input.profileText?.trim() ?? "";
  if (sourceText.length < 40) {
    throw new Error("Provide a PDF CV or at least 40 characters of profile text.");
  }

  const provider = getAiProvider();
  const profile = freelancerSchema.parse(await provider.extractFreelancer(sourceText));
  const existing = await db.freelancerProfile.findUnique({ where: { userId: input.userId }, select: { id: true } });
  const data = {
    displayName: profile.displayName,
    professionalTitle: profile.professionalTitle,
    sourceFileName: input.sourceFileName ?? input.file?.name ?? "pasted-profile.txt",
    rawText: sourceText,
    normalizedData: asJson(profile)
  };
  const saved = existing
    ? await db.freelancerProfile.update({ where: { id: existing.id }, data, select: { id: true } })
    : await db.freelancerProfile.create({ data: { ...data, userId: input.userId }, select: { id: true } });

  return { id: saved.id, profile };
}

function parseJobProfile(normalizedData: unknown, fallbackId: string): JobProfile {
  return jobSchema.parse({ ...(normalizedData as object), id: fallbackId });
}

function parseFreelancerProfile(normalizedData: unknown, fallbackId: string): FreelancerProfile {
  return freelancerSchema.parse({ ...(normalizedData as object), id: fallbackId });
}

function parseMatchResult(resultData: unknown): MatchResult {
  return resultData as MatchResult;
}

export async function calculateAndPersistMatches(
  jobId: string,
  user: AuthenticatedUser
): Promise<void> {
  const job = await db.job.findUnique({
    where: { id: jobId },
    select: { id: true, ownerId: true, normalizedData: true }
  });
  if (!job) {
    throw new Error("Job not found.");
  }
  if (!canViewJob(user, job.ownerId)) {
    throw new AccessDeniedError();
  }

  const jobProfile = parseJobProfile(job.normalizedData, job.id);
  const profiles = await db.freelancerProfile.findMany({
    where: { normalizedData: { not: Prisma.JsonNull } },
    select: { id: true, normalizedData: true }
  });
  await db.$transaction(
    profiles.map((profile) => {
      const freelancerProfile = parseFreelancerProfile(profile.normalizedData, profile.id);
      const result = calculateMatch(jobProfile, freelancerProfile);
      return db.match.upsert({
        where: { jobId_freelancerId: { jobId, freelancerId: profile.id } },
        update: { score: result.score, resultData: asJson(result) },
        create: { jobId, freelancerId: profile.id, score: result.score, resultData: asJson(result) }
      });
    })
  );
}

export async function listJobsForUser(user: AuthenticatedUser) {
  const where = user.role === UserRole.ADMIN
    ? {}
    : user.role === UserRole.CUSTOMER
      ? { ownerId: user.id }
      : { status: "ACTIVE" as const };
  return db.job.findMany({
    where,
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      ownerId: true,
      title: true,
      category: true,
      location: true,
      workMode: true,
      budgetMin: true,
      budgetMax: true,
      status: true,
      normalizedData: true,
      createdAt: true,
      updatedAt: true,
      _count: { select: { matches: true } }
    }
  });
}

export async function listProfilesForUser(user: AuthenticatedUser) {
  const where = user.role === UserRole.FREELANCER ? { userId: user.id } : {};
  return db.freelancerProfile.findMany({
    where,
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      userId: true,
      displayName: true,
      professionalTitle: true,
      location: true,
      availability: true,
      sourceFileName: true,
      normalizedData: true,
      createdAt: true,
      updatedAt: true
    }
  });
}

export async function getJobWithMatches(jobId: string, user: AuthenticatedUser) {
  const job = await db.job.findUnique({
    where: { id: jobId },
    select: {
      id: true,
      ownerId: true,
      title: true,
      rawDescription: true,
      category: true,
      location: true,
      workMode: true,
      budgetMin: true,
      budgetMax: true,
      status: true,
      normalizedData: true,
      createdAt: true,
      updatedAt: true,
      matches: {
        orderBy: { score: "desc" },
        select: {
          id: true,
          jobId: true,
          freelancerId: true,
          score: true,
          resultData: true,
          createdAt: true,
          freelancer: {
            select: {
              id: true,
              userId: true,
              displayName: true,
              professionalTitle: true,
              location: true,
              availability: true,
              sourceFileName: true,
              normalizedData: true,
              createdAt: true,
              updatedAt: true
            }
          },
        }
      }
    }
  });
  if (!job) {
    return null;
  }
  if (!canViewJob(user, job.ownerId)) {
    throw new AccessDeniedError();
  }
  return job;
}

export async function getMatchForUser(matchId: string, user: AuthenticatedUser) {
  const match = await db.match.findUnique({
    where: { id: matchId },
    select: {
      id: true,
      jobId: true,
      freelancerId: true,
      score: true,
      resultData: true,
      createdAt: true,
      job: {
        select: {
          id: true,
          ownerId: true,
          title: true,
          category: true,
          location: true,
          workMode: true,
          budgetMin: true,
          budgetMax: true,
          status: true,
          normalizedData: true,
          createdAt: true,
          updatedAt: true
        }
      },
      freelancer: {
        select: {
          id: true,
          userId: true,
          displayName: true,
          professionalTitle: true,
          location: true,
          availability: true,
          sourceFileName: true,
          normalizedData: true,
          createdAt: true,
          updatedAt: true
        }
      },
      roadmap: {
        select: { id: true, matchId: true, data: true, createdAt: true }
      }
    }
  });
  if (!match) {
    return null;
  }
  if (!canViewMatch(user, match.job.ownerId, match.freelancer.userId)) {
    throw new AccessDeniedError();
  }
  return match;
}

export async function generateRoadmapForMatch(matchId: string, user: AuthenticatedUser): Promise<Roadmap> {
  const match = await getMatchForUser(matchId, user);
  if (!match) {
    throw new Error("Match not found.");
  }
  const result = parseMatchResult(match.resultData);
  const roadmap = roadmapSchema.parse(await getAiProvider().createRoadmap({
    jobTitle: match.job.title,
    missingSkills: result.missingSkills
  }));
  await db.roadmap.upsert({
    where: { matchId },
    update: { data: asJson(roadmap) },
    create: { matchId, data: asJson(roadmap) }
  });
  return roadmap;
}
