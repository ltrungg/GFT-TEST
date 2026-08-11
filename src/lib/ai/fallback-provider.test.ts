import { describe, expect, it } from "vitest";
import { fallbackProvider } from "@/lib/ai/fallback-provider";

describe("fallback AI provider", () => {
  it("normalizes common IT job skills without a remote API call", async () => {
    const job = await fallbackProvider.extractJob(
      "Senior Fullstack Developer\nBuild a SaaS dashboard with React, TypeScript, Node.js, PostgreSQL and Docker."
    );

    expect(job.title).toContain("Senior Fullstack Developer");
    expect(job.skills.map((skill) => skill.name)).toEqual(expect.arrayContaining(["React", "TypeScript", "Node.js", "PostgreSQL", "Docker"]));
    expect(job.experienceLevel).toBe("senior");
  });

  it("turns profile text into evidence-bearing skills and a roadmap", async () => {
    const profile = await fallbackProvider.extractFreelancer(
      "Name: Demo Engineer\nBackend Developer with 3 years of experience in Python, SQL and Docker.\nBuilt a data pipeline project."
    );
    const roadmap = await fallbackProvider.createRoadmap({ jobTitle: "Data Engineer", missingSkills: ["AWS"] });

    expect(profile.displayName).toBe("Demo Engineer");
    expect(profile.skills.map((skill) => skill.name)).toEqual(expect.arrayContaining(["Python", "SQL", "Docker"]));
    expect(profile.projects.length).toBeGreaterThan(0);
    expect(roadmap.items[0]?.skill).toBe("AWS");
  });
});
