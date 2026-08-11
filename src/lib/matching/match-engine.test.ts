import { describe, expect, it } from "vitest";
import type { FreelancerProfile } from "@/features/freelancers/domain/types";
import type { JobProfile } from "@/features/jobs/domain/types";
import { calculateMatch } from "./match-engine";

const job: JobProfile = {
  id: "job-test",
  title: "Frontend role",
  summary: "Build a typed React interface.",
  responsibilities: ["Build the interface"],
  skills: [
    { name: "React", required: true, minLevel: "intermediate" },
    { name: "TypeScript", required: true, minLevel: "intermediate" },
    { name: "PostgreSQL", required: false, minLevel: "beginner" }
  ],
  domain: "SaaS",
  experienceLevel: "mid",
  missingInformation: []
};

const freelancer: FreelancerProfile = {
  id: "freelancer-test",
  displayName: "Test Freelancer",
  professionalTitle: "Frontend Developer",
  summary: "A React developer.",
  experienceLevel: "mid",
  domains: ["SaaS"],
  skills: [
    {
      name: "react.js",
      level: "advanced",
      years: 3,
      evidence: ["Built a dashboard"]
    },
    {
      name: "TypeScript",
      level: "intermediate",
      years: 2,
      evidence: ["Maintained typed components"]
    }
  ],
  projects: [],
  education: [],
  languages: ["English"],
  profileCompleteness: 90,
  portfolioLinks: []
};

describe("calculateMatch", () => {
  it("normalizes aliases and reports missing required skills", () => {
    const result = calculateMatch(job, freelancer);

    expect(result.matchedSkills).toContain("React");
    expect(result.matchedSkills).toContain("TypeScript");
    expect(result.missingSkills).toEqual([]);
    expect(result.score).toBeGreaterThan(70);
  });

  it("keeps a missing preferred skill out of the required gap", () => {
    const result = calculateMatch(job, freelancer);

    expect(result.missingSkills).not.toContain("PostgreSQL");
    expect(result.reasons.some((reason) => reason.type === "strength")).toBe(
      true
    );
  });
});
