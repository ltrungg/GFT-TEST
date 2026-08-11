import { z } from "zod";

const skillLevelSchema = z.enum(["beginner", "intermediate", "advanced"]);
const experienceLevelSchema = z.enum(["entry", "junior", "mid", "senior"]);

export const jobSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().min(1),
  responsibilities: z.array(z.string().min(1)),
  skills: z.array(
    z.object({
      name: z.string().min(1),
      required: z.boolean(),
      minLevel: skillLevelSchema.optional()
    })
  ),
  domain: z.string().optional(),
  experienceLevel: experienceLevelSchema,
  missingInformation: z.array(z.string())
});

export const freelancerSchema = z.object({
  id: z.string().min(1),
  displayName: z.string().min(1),
  professionalTitle: z.string().optional(),
  summary: z.string().min(1),
  experienceLevel: experienceLevelSchema,
  domains: z.array(z.string()),
  skills: z.array(
    z.object({
      name: z.string().min(1),
      level: skillLevelSchema,
      years: z.number().nonnegative(),
      evidence: z.array(z.string())
    })
  ),
  projects: z.array(
    z.object({
      name: z.string().min(1),
      description: z.string(),
      technologies: z.array(z.string())
    })
  ),
  education: z.array(z.string()),
  languages: z.array(z.string()),
  profileCompleteness: z.number().min(0).max(100),
  portfolioLinks: z.array(z.string().url())
});

export const roadmapSchema = z.object({
  summary: z.string().min(1),
  items: z.array(
    z.object({
      skill: z.string().min(1),
      priority: z.enum(["high", "medium", "low"]),
      goal: z.string().min(1),
      action: z.string().min(1),
      estimatedEffort: z.string().min(1)
    })
  )
});
