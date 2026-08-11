export type RoadmapItem = {
  skill: string;
  priority: "high" | "medium" | "low";
  goal: string;
  action: string;
  estimatedEffort: string;
};

export type Roadmap = {
  summary: string;
  items: RoadmapItem[];
};
