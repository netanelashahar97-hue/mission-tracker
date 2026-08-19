export type Lang = "he" | "ru";

export type DomainId =
  | "discipline"
  | "health"
  | "career"
  | "finance"
  | "relationships"
  | "creativity"
  | "sleep";

export interface DomainTasks {
  micro: string;
  planned: string;
  stretch: string;
}

export interface Plan {
  name: string;
  lang: Lang;
  selectedDomains: DomainId[];
  currentLevel: number;
  motivations: number[];
  commitment: number;
  bestTime: number;
  quitReasons: number[];
  goals: Partial<Record<DomainId, string>>;
  obstacles: Partial<Record<DomainId, string>>;
  streakGoal: number;
  tasks?: Partial<Record<DomainId, DomainTasks>>;
}

export interface StreakData {
  current: number;
  graceUsed: boolean;
  lastActive: string | null;
  normalizeShown?: boolean;
}
