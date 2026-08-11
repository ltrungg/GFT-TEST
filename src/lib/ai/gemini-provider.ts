import { GoogleGenAI } from "@google/genai";
import { randomUUID } from "node:crypto";
import { freelancerSchema, jobSchema, roadmapSchema } from "@/lib/ai/contracts";
import type { AiProvider } from "@/lib/ai/provider";
import type { FreelancerProfile } from "@/features/freelancers/domain/types";
import type { JobProfile } from "@/features/jobs/domain/types";
import type { Roadmap } from "@/features/roadmaps/domain/types";

function cleanJson(text: string): string {
  return text
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
}

export class GeminiProvider implements AiProvider {
  private readonly ai: GoogleGenAI;
  private readonly model: string;

  constructor(apiKey: string, model = process.env.GEMINI_MODEL?.trim() || "gemini-flash-latest") {
    this.ai = new GoogleGenAI({ apiKey });
    this.model = model;
  }

  private async generateJson(prompt: string): Promise<unknown> {
    const response = await this.ai.models.generateContent({
      model: this.model,
      contents: prompt,
      config: {
        temperature: 0.1,
        responseMimeType: "application/json"
      }
    });
    const text = response.text?.trim();
    if (!text) {
      throw new Error("Gemini returned an empty response.");
    }
    try {
      return JSON.parse(cleanJson(text));
    } catch {
      throw new Error("Gemini returned invalid JSON.");
    }
  }

  async extractJob(input: string): Promise<JobProfile> {
    const raw = await this.generateJson(`You normalize a Vietnamese or English IT job description into JSON. Return only JSON with these fields: title, summary, responsibilities, skills (name, required boolean, optional minLevel beginner|intermediate|advanced), domain, experienceLevel entry|junior|mid|senior, missingInformation. Do not invent skills that are not supported by the text. Job input:\n${input}`);
    const parsed = jobSchema.omit({ id: true }).safeParse(raw);
    if (!parsed.success) {
      throw new Error("Gemini job output failed schema validation.");
    }
    return jobSchema.parse({ id: `job-${randomUUID()}`, ...parsed.data });
  }

  async extractFreelancer(input: string): Promise<FreelancerProfile> {
    const raw = await this.generateJson(`You normalize a CV or freelancer profile into JSON. Return only JSON with these fields: displayName, professionalTitle, summary, experienceLevel entry|junior|mid|senior, domains, skills (name, level beginner|intermediate|advanced, years number, evidence string array), projects (name, description, technologies), education, languages, profileCompleteness 0-100, portfolioLinks. Use only evidence from the source. CV text:\n${input}`);
    const parsed = freelancerSchema.omit({ id: true }).safeParse(raw);
    if (!parsed.success) {
      throw new Error("Gemini freelancer output failed schema validation.");
    }
    return freelancerSchema.parse({ id: `freelancer-${randomUUID()}`, ...parsed.data });
  }

  async createRoadmap(input: { jobTitle: string; missingSkills: string[] }): Promise<Roadmap> {
    const raw = await this.generateJson(`Create a practical four-week learning roadmap for a freelancer who wants to match this job. Return only JSON with summary and items. Each item must contain skill, priority high|medium|low, goal, action, estimatedEffort. Job: ${input.jobTitle}. Missing skills: ${input.missingSkills.join(", ") || "none"}.`);
    const parsed = roadmapSchema.safeParse(raw);
    if (!parsed.success) {
      throw new Error("Gemini roadmap output failed schema validation.");
    }
    return parsed.data;
  }
}
