import type { ExperienceLevel, SkillLevel } from "@/features/shared/domain/types";

export type FreelancerSkill = {
  name: string;
  level: SkillLevel;
  years: number;
  evidence: string[];
};

export type FreelancerProject = {
  name: string;
  description: string;
  technologies: string[];
};

export type FreelancerProfile = {
  id: string;
  displayName: string;
  professionalTitle?: string;
  summary: string;
  experienceLevel: ExperienceLevel;
  domains: string[];
  skills: FreelancerSkill[];
  projects: FreelancerProject[];
  education: string[];
  languages: string[];
  profileCompleteness: number;
  portfolioLinks: string[];
};
