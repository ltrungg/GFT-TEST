import type { FreelancerProfile } from "@/features/freelancers/domain/types";
import type { JobProfile } from "@/features/jobs/domain/types";
import type { Roadmap } from "@/features/roadmaps/domain/types";

export interface AiProvider {
  extractJob(input: string): Promise<JobProfile>;
  extractFreelancer(input: string): Promise<FreelancerProfile>;
  createRoadmap(input: {
    jobTitle: string;
    missingSkills: string[];
  }): Promise<Roadmap>;
}
