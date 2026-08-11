export type MatchReasonType = "strength" | "gap" | "context";

export type MatchReason = {
  type: MatchReasonType;
  message: string;
};

export type MatchBreakdown = {
  requiredSkills: number;
  preferredSkills: number;
  experience: number;
  domain: number;
  projects: number;
  profileCompleteness: number;
  otherRequirements: number;
};

export type MatchResult = {
  score: number;
  matchedSkills: string[];
  missingSkills: string[];
  reasons: MatchReason[];
  breakdown: MatchBreakdown;
};
