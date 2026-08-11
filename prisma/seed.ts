import { PrismaClient } from "@prisma/client";
import job from "../data/seed/job-fullstack.json";
import freelancer from "../data/seed/freelancer-fullstack.json";

const prisma = new PrismaClient();

async function main() {
  await prisma.job.upsert({
    where: { id: job.id },
    update: {
      title: job.title,
      rawDescription: job.summary,
      normalizedData: job
    },
    create: {
      id: job.id,
      title: job.title,
      rawDescription: job.summary,
      normalizedData: job
    }
  });

  await prisma.freelancerProfile.upsert({
    where: { id: freelancer.id },
    update: {
      displayName: freelancer.displayName,
      sourceFileName: "synthetic-demo-profile.json",
      normalizedData: freelancer
    },
    create: {
      id: freelancer.id,
      displayName: freelancer.displayName,
      sourceFileName: "synthetic-demo-profile.json",
      normalizedData: freelancer
    }
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
