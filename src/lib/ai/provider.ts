import type { FreelancerProfile } from "@/features/freelancers/domain/types";
import type { JobProfile } from "@/features/jobs/domain/types";
import type { Roadmap } from "@/features/roadmaps/domain/types";
import { fallbackProvider } from "@/lib/ai/fallback-provider";
import { GeminiProvider } from "@/lib/ai/gemini-provider";

export interface AiProvider {
  extractJob(input: string): Promise<JobProfile>;
  extractFreelancer(input: string): Promise<FreelancerProfile>;
  createRoadmap(input: {
    jobTitle: string;
    missingSkills: string[];
  }): Promise<Roadmap>;
}

export function getAiProvider(): AiProvider {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  return apiKey ? new GeminiProvider(apiKey) : fallbackProvider;
}
