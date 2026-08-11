import type { ExperienceLevel, SkillLevel } from "@/features/shared/domain/types";

export type SkillRequirement = {
  name: string;
  required: boolean;
  minLevel?: SkillLevel;
};

export type JobProfile = {
  id: string;
  title: string;
  summary: string;
  responsibilities: string[];
  skills: SkillRequirement[];
  domain?: string;
  experienceLevel: ExperienceLevel;
  missingInformation: string[];
};
