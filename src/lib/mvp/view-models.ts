import { freelancerSchema, jobSchema } from "@/lib/ai/contracts";

export function readJobProfile(value: unknown, id: string) {
  return jobSchema.safeParse({ ...(value as object), id }).data ?? null;
}

export function readFreelancerProfile(value: unknown, id: string) {
  return freelancerSchema.safeParse({ ...(value as object), id }).data ?? null;
}

export function formatBudget(min: number | null, max: number | null): string {
  if (min == null && max == null) {
    return "Budget not specified";
  }
  const format = (value: number) => `$${value.toLocaleString("en-US")}`;
  if (min != null && max != null) {
    return `${format(min)} - ${format(max)}`;
  }
  return format(min ?? max ?? 0);
}

export function matchLabel(score: number): string {
  if (score >= 85) return "Excellent match";
  if (score >= 70) return "Good match";
  if (score >= 55) return "Potential match";
  return "Needs development";
}
