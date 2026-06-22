export type SessionCategory = "Focus" | "Relax" | "Sleep" | "Balance" | "Mindful";

export type Session = {
  id: string;
  title: string;
  subtitle: string;
  category: SessionCategory;
  duration: string;
  level: string;
  moodTags: string[];
  accent: string;
  hero: string;
  bpm: number;
  description: string;
  instruments: string[];
  benefits: string[];
  progress: number;
  relatedIds: string[];
};

export type RoutineStep = {
  time: string;
  title: string;
  detail: string;
  sessionId: string;
  state: "done" | "active" | "upcoming";
};

export type Insight = {
  label: string;
  value: string;
  trend: string;
  accent: string;
};

export type Plan = {
  name: string;
  price: string;
  summary: string;
  perks: string[];
  highlighted?: boolean;
};

export type UserProfile = {
  name: string;
  email: string;
  plan: string;
  streak: number;
  minutes: number;
  primaryGoal: string;
};

export type Choice = {
  title: string;
  detail: string;
  icon: string;
};
