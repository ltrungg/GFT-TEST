import type { FreelancerProfile } from "@/features/freelancers/domain/types";
import type { JobProfile } from "@/features/jobs/domain/types";
import type { ExperienceLevel, SkillLevel } from "@/features/shared/domain/types";
import type { MatchResult } from "@/features/matching/domain/types";

export const MATCH_WEIGHTS = {
  requiredSkills: 0.4,
  preferredSkills: 0.1,
  experience: 0.15,
  domain: 0.15,
  projects: 0.1,
  profileCompleteness: 0.05,
  otherRequirements: 0.05
} as const;

const skillAliases: Record<string, string> = {
  js: "javascript",
  javascript: "javascript",
  reactjs: "react",
  "react.js": "react",
  node: "node.js",
  nodejs: "node.js",
  "node.js": "node.js",
  postgres: "postgresql",
  postgresql: "postgresql"
};

const experienceRank: Record<ExperienceLevel, number> = {
  entry: 1,
  junior: 2,
  mid: 3,
  senior: 4
};

const skillRank: Record<SkillLevel, number> = {
  beginner: 1,
  intermediate: 2,
  advanced: 3
};

export function normalizeSkill(value: string): string {
  const normalized = value.trim().toLowerCase().replace(/\s+/g, " ");
  return skillAliases[normalized] ?? normalized;
}

function normalizeTerm(value: string): string {
  return value.trim().toLowerCase().replace(/[\s_-]+/g, " ");
}

function hasSkill(
  requiredName: string,
  requiredLevel: SkillLevel | undefined,
  freelancer: FreelancerProfile
): boolean {
  const candidate = freelancer.skills.find(
    (skill) => normalizeSkill(skill.name) === normalizeSkill(requiredName)
  );

  if (!candidate) {
    return false;
  }

  return !requiredLevel || skillRank[candidate.level] >= skillRank[requiredLevel];
}

function ratio(value: number, total: number): number {
  return total === 0 ? 1 : value / total;
}

function calculateDomainScore(job: JobProfile, freelancer: FreelancerProfile): number {
  if (!job.domain) {
    return 1;
  }

  const target = normalizeTerm(job.domain);
  return freelancer.domains.some((domain) => {
    const candidate = normalizeTerm(domain);
    return candidate === target || candidate.includes(target) || target.includes(candidate);
  })
    ? 1
    : 0;
}

function calculateProjectScore(job: JobProfile, freelancer: FreelancerProfile): number {
  const targetSkills = job.skills.map((skill) => normalizeSkill(skill.name));
  if (targetSkills.length === 0) {
    return 1;
  }

  const projectSkills = freelancer.projects.flatMap((project) =>
    project.technologies.map((technology) => normalizeSkill(technology))
  );
  const matched = targetSkills.filter((skill) => projectSkills.includes(skill));
  return ratio(matched.length, targetSkills.length);
}

export function calculateMatch(
  job: JobProfile,
  freelancer: FreelancerProfile
): MatchResult {
  const required = job.skills.filter((skill) => skill.required);
  const preferred = job.skills.filter((skill) => !skill.required);
  const matchedRequired = required.filter((skill) =>
    hasSkill(skill.name, skill.minLevel, freelancer)
  );
  const matchedPreferred = preferred.filter((skill) =>
    hasSkill(skill.name, skill.minLevel, freelancer)
  );
  const missingSkills = required
    .filter((skill) => !hasSkill(skill.name, skill.minLevel, freelancer))
    .map((skill) => skill.name);
  const matchedSkills = [...matchedRequired, ...matchedPreferred].map(
    (skill) => skill.name
  );

  const requiredScore = ratio(matchedRequired.length, required.length);
  const preferredScore = ratio(matchedPreferred.length, preferred.length);
  const experienceScore = Math.min(
    experienceRank[freelancer.experienceLevel] /
      experienceRank[job.experienceLevel],
    1
  );
  const domainScore = calculateDomainScore(job, freelancer);
  const projectScore = calculateProjectScore(job, freelancer);
  const profileCompletenessScore = Math.max(
    0,
    Math.min(freelancer.profileCompleteness / 100, 1)
  );
  const otherRequirementsScore = job.missingInformation.length === 0 ? 1 : 0.5;
  const score = Math.round(
    (requiredScore * MATCH_WEIGHTS.requiredSkills +
      preferredScore * MATCH_WEIGHTS.preferredSkills +
      experienceScore * MATCH_WEIGHTS.experience +
      domainScore * MATCH_WEIGHTS.domain +
      projectScore * MATCH_WEIGHTS.projects +
      profileCompletenessScore * MATCH_WEIGHTS.profileCompleteness +
      otherRequirementsScore * MATCH_WEIGHTS.otherRequirements) *
      100
  );

  const reasons = [
    ...matchedRequired.map((skill) => ({
      type: "strength" as const,
      message: `Matches required skill: ${skill.name}.`
    })),
    ...missingSkills.map((skill) => ({
      type: "gap" as const,
      message: `Missing or below the required level: ${skill}.`
    })),
    ...(domainScore === 1
      ? [{ type: "strength" as const, message: `Relevant domain evidence: ${job.domain}.` }]
      : []),
    {
      type: "context" as const,
      message: `${freelancer.experienceLevel} profile evaluated against a ${job.experienceLevel} role.`
    }
  ];

  return {
    score,
    matchedSkills,
    missingSkills,
    reasons,
    breakdown: {
      requiredSkills: Math.round(requiredScore * 40),
      preferredSkills: Math.round(preferredScore * 10),
      experience: Math.round(experienceScore * 15),
      domain: Math.round(domainScore * 15),
      projects: Math.round(projectScore * 10),
      profileCompleteness: Math.round(profileCompletenessScore * 5),
      otherRequirements: Math.round(otherRequirementsScore * 5)
    }
  };
}
