import { randomUUID } from "node:crypto";
import type { FreelancerProfile } from "@/features/freelancers/domain/types";
import type { JobProfile } from "@/features/jobs/domain/types";
import type { Roadmap } from "@/features/roadmaps/domain/types";
import type { SkillLevel, ExperienceLevel } from "@/features/shared/domain/types";

type SkillDefinition = {
  name: string;
  category: string;
  aliases: string[];
};

export const IT_SKILL_CATALOG: SkillDefinition[] = [
  { name: "JavaScript", category: "Frontend", aliases: ["javascript", "js"] },
  { name: "TypeScript", category: "Frontend", aliases: ["typescript", "ts"] },
  { name: "React", category: "Frontend", aliases: ["react", "reactjs", "react.js"] },
  { name: "Next.js", category: "Frontend", aliases: ["next.js", "nextjs"] },
  { name: "Angular", category: "Frontend", aliases: ["angular"] },
  { name: "Vue.js", category: "Frontend", aliases: ["vue", "vue.js", "vuejs"] },
  { name: "HTML/CSS", category: "Frontend", aliases: ["html", "css", "html/css"] },
  { name: "Node.js", category: "Backend", aliases: ["node.js", "nodejs", "node"] },
  { name: "Java", category: "Backend", aliases: ["java"] },
  { name: "Spring Boot", category: "Backend", aliases: ["spring boot", "spring"] },
  { name: "Python", category: "Backend", aliases: ["python"] },
  { name: "Django", category: "Backend", aliases: ["django"] },
  { name: "PHP", category: "Backend", aliases: ["php"] },
  { name: "Laravel", category: "Backend", aliases: ["laravel"] },
  { name: "C#/.NET", category: "Backend", aliases: ["c#", ".net", "dotnet", "asp.net"] },
  { name: "C++", category: "Systems", aliases: ["c++"] },
  { name: "REST API", category: "Backend", aliases: ["rest api", "restful", "api"] },
  { name: "GraphQL", category: "Backend", aliases: ["graphql"] },
  { name: "PostgreSQL", category: "Data", aliases: ["postgresql", "postgres"] },
  { name: "MySQL", category: "Data", aliases: ["mysql"] },
  { name: "MongoDB", category: "Data", aliases: ["mongodb", "mongo"] },
  { name: "Redis", category: "Data", aliases: ["redis"] },
  { name: "SQL", category: "Data", aliases: ["sql"] },
  { name: "Python Data", category: "Data/AI", aliases: ["pandas", "numpy"] },
  { name: "Machine Learning", category: "Data/AI", aliases: ["machine learning", "ml", "ai"] },
  { name: "Docker", category: "DevOps", aliases: ["docker"] },
  { name: "Kubernetes", category: "DevOps", aliases: ["kubernetes", "k8s"] },
  { name: "AWS", category: "Cloud", aliases: ["aws", "amazon web services"] },
  { name: "Azure", category: "Cloud", aliases: ["azure"] },
  { name: "CI/CD", category: "DevOps", aliases: ["ci/cd", "continuous integration", "github actions"] },
  { name: "Git", category: "Engineering", aliases: ["git", "github", "gitlab"] },
  { name: "Automated testing", category: "Quality", aliases: ["automated testing", "unit test", "testing"] },
  { name: "Selenium", category: "Quality", aliases: ["selenium"] },
  { name: "Cypress", category: "Quality", aliases: ["cypress"] },
  { name: "Playwright", category: "Quality", aliases: ["playwright"] },
  { name: "React Native", category: "Mobile", aliases: ["react native"] },
  { name: "Flutter", category: "Mobile", aliases: ["flutter"] },
  { name: "Kotlin", category: "Mobile", aliases: ["kotlin"] },
  { name: "Swift", category: "Mobile", aliases: ["swift", "ios"] },
  { name: "Cybersecurity", category: "Security", aliases: ["cybersecurity", "security", "application security"] }
];

const domainKeywords = [
  ["Fintech", ["fintech", "banking", "ngân hàng", "payment"]],
  ["E-commerce", ["e-commerce", "ecommerce", "retail", "thương mại điện tử"]],
  ["Healthcare", ["healthcare", "health tech", "y tế"]],
  ["SaaS", ["saas", "subscription platform"]],
  ["Edtech", ["edtech", "education", "giáo dục"]],
  ["Logistics", ["logistics", "supply chain"]],
  ["Telecom", ["telecom", "viễn thông"]]
] as const;

function normalizeText(input: string): string {
  return input.toLowerCase().replace(/\s+/g, " ").trim();
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function containsSkill(text: string, alias: string): boolean {
  const escaped = escapeRegex(alias.toLowerCase());
  return new RegExp(`(^|[^a-z0-9+#])${escaped}($|[^a-z0-9+#])`, "i").test(text);
}

function detectSkills(input: string): SkillDefinition[] {
  const text = normalizeText(input);
  return IT_SKILL_CATALOG.filter((skill) =>
    skill.aliases.some((alias) => containsSkill(text, alias))
  );
}

function detectExperienceLevel(input: string): ExperienceLevel {
  const text = normalizeText(input);
  if (/\b(senior|lead|principal|architect|expert)\b|\b(5|6|7|8|9|10)\+?\s*(years|năm)/i.test(text)) {
    return "senior";
  }
  if (/\b(mid|middle|intermediate)\b|\b(2|3|4)\+?\s*(years|năm)/i.test(text)) {
    return "mid";
  }
  if (/\b(junior|fresher|intern|entry)\b|\b(0|1)\+?\s*(years|năm)/i.test(text)) {
    return "junior";
  }
  return "mid";
}

function detectDomain(input: string): string | undefined {
  const text = normalizeText(input);
  return domainKeywords.find(([, keywords]) => keywords.some((keyword) => text.includes(keyword)))?.[0];
}

function minimumSkillLevel(level: ExperienceLevel): SkillLevel {
  return level === "senior" ? "advanced" : level === "entry" ? "beginner" : "intermediate";
}

function createJobFallback(input: string): JobProfile {
  const lines = input.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  const title = lines[0]?.slice(0, 120) || "IT Software Developer";
  const level = detectExperienceLevel(input);
  const skills = detectSkills(input);
  const preferredMarker = /(?:nice to have|preferred|plus|ưu tiên|không bắt buộc)/i;
  const preferredIndex = input.search(preferredMarker);
  const preferredText = preferredIndex >= 0 ? input.slice(preferredIndex) : "";
  const requirements = skills.map((skill) => ({
    name: skill.name,
    required: !containsSkill(preferredText, skill.name),
    minLevel: minimumSkillLevel(level)
  }));
  const responsibilities = lines.slice(1, 5).filter((line) => line.length > 20);
  const missingInformation = [
    !/\$|usd|vnd|budget|ngân sách|lương|salary/i.test(input) ? "Budget or salary range" : "",
    !/deadline|timeline|weeks|months|tuần|tháng/i.test(input) ? "Expected delivery timeline" : "",
    !/availability|giờ làm|weekly|remote|hybrid|onsite/i.test(input) ? "Working mode and availability" : ""
  ].filter(Boolean);

  return {
    id: `job-${randomUUID()}`,
    title,
    summary: lines.slice(0, 3).join(" ").slice(0, 500),
    responsibilities: responsibilities.length > 0 ? responsibilities : ["Deliver the agreed software scope.", "Communicate progress and risks.", "Test and document the implementation."],
    skills: requirements.length > 0 ? requirements : [{ name: "Git", required: true, minLevel: "beginner" }],
    domain: detectDomain(input),
    experienceLevel: level,
    missingInformation
  };
}

function createFreelancerFallback(input: string): FreelancerProfile {
  const lines = input.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  const nameLine = lines.find((line) => /^name\s*:/i.test(line));
  const displayName = nameLine?.replace(/^name\s*:\s*/i, "") || (lines[0]?.length < 70 ? lines[0] : "Demo IT Freelancer");
  const skills = detectSkills(input);
  const years = Number(input.match(/(\d+(?:\.\d+)?)\s*(?:\+\s*)?(?:years|năm)/i)?.[1] ?? 1);
  const level = detectExperienceLevel(input);
  const projects = lines
    .filter((line) => /project|dự án|built|developed|implemented|xây dựng/i.test(line))
    .slice(0, 4)
    .map((description, index) => ({
      name: `Project evidence ${index + 1}`,
      description,
      technologies: skills.slice(0, 5).map((skill) => skill.name)
    }));
  const portfolioLinks = input.match(/https?:\/\/[^\s)]+/gi) ?? [];

  return {
    id: `freelancer-${randomUUID()}`,
    displayName,
    professionalTitle: lines.find((line) => /developer|engineer|tester|designer|analyst|lập trình|kỹ sư/i.test(line)),
    summary: lines.slice(0, 4).join(" ").slice(0, 600) || "IT professional profile extracted from supplied text.",
    experienceLevel: level,
    domains: [detectDomain(input) ?? "Software"] ,
    skills: (skills.length > 0 ? skills : [{ name: "Git", category: "Engineering", aliases: ["git"] }]).map((skill) => ({
      name: skill.name,
      level: level === "senior" ? "advanced" : level === "junior" ? "beginner" : "intermediate",
      years,
      evidence: [`Mentioned in the supplied profile text: ${skill.name}.`]
    })),
    projects: projects.length > 0 ? projects : [{
      name: "Profile project evidence",
      description: "Project details were not explicitly separated in the source text.",
      technologies: skills.slice(0, 5).map((skill) => skill.name)
    }],
    education: lines.filter((line) => /university|college|bsc|msc|đại học|cao đẳng/i.test(line)).slice(0, 3),
    languages: /english|tiếng anh/i.test(input) ? ["Vietnamese", "English"] : ["Vietnamese"],
    profileCompleteness: Math.min(100, 52 + skills.length * 6 + (projects.length > 0 ? 12 : 0) + (portfolioLinks.length > 0 ? 8 : 0)),
    portfolioLinks
  };
}

function createRoadmapFallback(input: { jobTitle: string; missingSkills: string[] }): Roadmap {
  const gaps = input.missingSkills.length > 0 ? input.missingSkills : ["Evidence-driven delivery"];
  return {
    summary: `A focused roadmap for closing the highest-impact gaps in ${input.jobTitle}.`,
    items: gaps.slice(0, 4).map((skill, index) => ({
      skill,
      priority: index === 0 ? "high" : index === 1 ? "medium" : "low",
      goal: `Build working confidence with ${skill}.`,
      action: `Study the core concepts, complete a small project, and publish evidence that uses ${skill}.`,
      estimatedEffort: index === 0 ? "1-2 weeks" : "1 week"
    }))
  };
}

export const fallbackProvider = {
  extractJob: async (input: string) => createJobFallback(input),
  extractFreelancer: async (input: string) => createFreelancerFallback(input),
  createRoadmap: async (input: { jobTitle: string; missingSkills: string[] }) => createRoadmapFallback(input)
};
