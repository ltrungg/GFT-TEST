import { Prisma, UserRole, PrismaClient } from "@prisma/client";
import jobFixture from "../data/seed/job-fullstack.json";
import freelancerFixture from "../data/seed/freelancer-fullstack.json";
import itJobs from "../data/seed/it-jobs.json";
import itFreelancers from "../data/seed/it-freelancers.json";
import { hashPassword } from "../src/lib/auth/password";
import { freelancerSchema, jobSchema } from "../src/lib/ai/contracts";
import { fallbackProvider, IT_SKILL_CATALOG } from "../src/lib/ai/fallback-provider";
import { calculateMatch } from "../src/lib/matching/match-engine";

const prisma = new PrismaClient();

const users = [
  { id: "user-admin", email: "admin@fitlance.local", name: "FitLance Admin", role: UserRole.ADMIN, password: "Admin123!" },
  { id: "user-customer-demo", email: "customer@fitlance.local", name: "Demo Customer", role: UserRole.CUSTOMER, password: "Customer123!" },
  { id: "user-freelancer-minh-anh", email: "minhanh@fitlance.local", name: "Nguyen Minh Anh", role: UserRole.FREELANCER, password: "Freelancer123!" },
  { id: "user-freelancer-quang-huy", email: "quanghuy@fitlance.local", name: "Tran Quang Huy", role: UserRole.FREELANCER, password: "Freelancer123!" }
];

function slugify(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

async function seedUsers() {
  for (const user of users) {
    await prisma.user.upsert({
      where: { id: user.id },
      update: {
        email: user.email,
        name: user.name,
        passwordHash: await hashPassword(user.password),
        role: user.role,
        isActive: true
      },
      create: {
        id: user.id,
        email: user.email,
        name: user.name,
        passwordHash: await hashPassword(user.password),
        role: user.role
      }
    });
  }
}

async function seedSkillCatalog() {
  await prisma.skillCatalog.createMany({
    data: IT_SKILL_CATALOG.map((skill) => ({
      slug: slugify(skill.name),
      name: skill.name,
      category: skill.category,
      aliases: skill.aliases,
      isActive: true
    })),
    skipDuplicates: true
  });
}

async function seedJob(input: Record<string, unknown>, ownerId: string) {
  const profile = jobSchema.parse(input);
  const saved = await prisma.job.upsert({
    where: { id: profile.id },
    update: {
      ownerId,
      title: profile.title,
      rawDescription: profile.summary,
      category: typeof input.category === "string" ? input.category : profile.domain,
      location: typeof input.location === "string" ? input.location : null,
      workMode: typeof input.workMode === "string" ? input.workMode : null,
      budgetMin: typeof input.budgetMin === "number" ? input.budgetMin : null,
      budgetMax: typeof input.budgetMax === "number" ? input.budgetMax : null,
      status: "ACTIVE",
      normalizedData: profile
    },
    create: {
      id: profile.id,
      ownerId,
      title: profile.title,
      rawDescription: profile.summary,
      category: typeof input.category === "string" ? input.category : profile.domain,
      location: typeof input.location === "string" ? input.location : null,
      workMode: typeof input.workMode === "string" ? input.workMode : null,
      budgetMin: typeof input.budgetMin === "number" ? input.budgetMin : null,
      budgetMax: typeof input.budgetMax === "number" ? input.budgetMax : null,
      normalizedData: profile
    }
  });
  return { saved, profile };
}

async function seedFreelancer(input: Record<string, unknown>) {
  const profile = freelancerSchema.parse(input);
  const userId = typeof input.userId === "string" ? input.userId : null;
  const data = {
    displayName: profile.displayName,
    professionalTitle: profile.professionalTitle,
    location: typeof input.location === "string" ? input.location : null,
    availability: typeof input.availability === "string" ? input.availability : null,
    sourceFileName: "synthetic-it-profile.json",
    rawText: null,
    normalizedData: profile,
    userId
  };
  const saved = await prisma.freelancerProfile.upsert({
    where: { id: profile.id },
    update: data,
    create: { id: profile.id, ...data }
  });
  return { saved, profile };
}

async function seedMatches() {
  const jobs = await prisma.job.findMany({ where: { normalizedData: { not: Prisma.JsonNull } } });
  const freelancers = await prisma.freelancerProfile.findMany({ where: { normalizedData: { not: Prisma.JsonNull } } });

  for (const job of jobs) {
    const jobProfile = jobSchema.parse({ ...(job.normalizedData as object), id: job.id });
    const roadmapInputs = await Promise.all(freelancers.map(async (freelancer) => {
      const freelancerProfile = freelancerSchema.parse({ ...(freelancer.normalizedData as object), id: freelancer.id });
      const result = calculateMatch(jobProfile, freelancerProfile);
      const match = await prisma.match.upsert({
        where: { jobId_freelancerId: { jobId: job.id, freelancerId: freelancer.id } },
        update: { score: result.score, resultData: result },
        create: { jobId: job.id, freelancerId: freelancer.id, score: result.score, resultData: result }
      });
      const roadmap = await fallbackProvider.createRoadmap({ jobTitle: job.title, missingSkills: result.missingSkills });
      return { matchId: match.id, roadmap };
    }));
    const operations: Prisma.PrismaPromise<unknown>[] = roadmapInputs.map(({ matchId, roadmap }) => prisma.roadmap.upsert({
      where: { matchId },
      update: { data: roadmap },
      create: { matchId, data: roadmap }
    }));
    await prisma.$transaction(operations);
  }
}

async function main() {
  await seedUsers();
  await seedSkillCatalog();

  const customer = "user-customer-demo";
  await seedJob(jobFixture as unknown as Record<string, unknown>, customer);
  for (const job of itJobs) {
    await seedJob(job as unknown as Record<string, unknown>, customer);
  }

  await seedFreelancer(freelancerFixture as unknown as Record<string, unknown>);
  for (const freelancer of itFreelancers) {
    await seedFreelancer(freelancer as unknown as Record<string, unknown>);
  }

  await seedMatches();
  console.log(`Seeded ${users.length} users, ${IT_SKILL_CATALOG.length} skills, ${itJobs.length + 1} jobs, and ${itFreelancers.length + 1} profiles.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
