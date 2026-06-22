import type { Choice, Insight, Plan, RoutineStep, Session, UserProfile } from "./types";

export const sessions: Session[] = [
  {
    id: "deep-work-current",
    title: "Deep Work Current",
    subtitle: "Layered pulses for focused creative flow",
    category: "Focus",
    duration: "32 min",
    level: "Steady",
    moodTags: ["clear", "productive", "grounded"],
    accent: "#83F7CE",
    hero: "linear-gradient(135deg, rgba(131,247,206,.34), rgba(11,16,32,.88) 58%, rgba(183,168,255,.26))",
    bpm: 72,
    description: "A low-distraction sound field tuned for deep concentration, with warm analog movement and soft rhythmic anchors.",
    instruments: ["modular pads", "soft tabla", "subtle rain", "breath cues"],
    benefits: ["Supports sustained attention", "Reduces context switching", "Keeps energy calm and alert"],
    progress: 74,
    relatedIds: ["calm-reset", "morning-resolve", "rain-room"],
  },
  {
    id: "calm-reset",
    title: "Calm Reset",
    subtitle: "A gentle emotional downshift after intense moments",
    category: "Relax",
    duration: "18 min",
    level: "Gentle",
    moodTags: ["soft", "relieved", "present"],
    accent: "#B7A8FF",
    hero: "linear-gradient(135deg, rgba(183,168,255,.38), rgba(7,10,18,.9) 62%, rgba(255,158,130,.24))",
    bpm: 58,
    description: "Spacious chords, slow breath pacing, and delicate textures for easing physical tension and emotional noise.",
    instruments: ["felt piano", "glass harp", "ocean wash", "breath cues"],
    benefits: ["Eases tension", "Encourages slower breathing", "Helps transition between tasks"],
    progress: 42,
    relatedIds: ["moonlit-drift", "heart-horizon", "deep-work-current"],
  },
  {
    id: "moonlit-drift",
    title: "Moonlit Drift",
    subtitle: "A sleep-first soundscape for gradual release",
    category: "Sleep",
    duration: "45 min",
    level: "Slow",
    moodTags: ["sleepy", "safe", "quiet"],
    accent: "#6FA8FF",
    hero: "linear-gradient(135deg, rgba(111,168,255,.32), rgba(7,10,18,.92) 58%, rgba(245,213,140,.16))",
    bpm: 48,
    description: "Slow harmonic swells and distant nocturnal textures designed for a gentle wind-down routine.",
    instruments: ["ambient choir", "distant bells", "night air", "low cello"],
    benefits: ["Builds a wind-down cue", "Softens mental replay", "Supports consistent bedtime habits"],
    progress: 28,
    relatedIds: ["calm-reset", "rain-room", "heart-horizon"],
  },
  {
    id: "heart-horizon",
    title: "Heart Horizon",
    subtitle: "Warm tones for emotional balance and reflection",
    category: "Balance",
    duration: "24 min",
    level: "Open",
    moodTags: ["balanced", "warm", "reflective"],
    accent: "#FF9E82",
    hero: "linear-gradient(135deg, rgba(255,158,130,.34), rgba(7,10,18,.88) 60%, rgba(131,247,206,.18))",
    bpm: 64,
    description: "A compassionate blend of strings and tonal breathing patterns for checking in without overthinking.",
    instruments: ["viola swells", "handpan", "soft choir", "room tone"],
    benefits: ["Names emotional patterns", "Creates space before reacting", "Encourages self-compassion"],
    progress: 63,
    relatedIds: ["calm-reset", "morning-resolve", "moonlit-drift"],
  },
  {
    id: "morning-resolve",
    title: "Morning Resolve",
    subtitle: "A bright mindful start with intention cues",
    category: "Mindful",
    duration: "14 min",
    level: "Light",
    moodTags: ["fresh", "intentional", "optimistic"],
    accent: "#F5D58C",
    hero: "linear-gradient(135deg, rgba(245,213,140,.36), rgba(11,16,32,.88) 62%, rgba(131,247,206,.2))",
    bpm: 68,
    description: "A short morning practice that blends soft melodic movement with simple intention setting.",
    instruments: ["kalimba", "tape keys", "birdsong", "breath cues"],
    benefits: ["Clarifies the day", "Boosts light energy", "Supports mindful momentum"],
    progress: 91,
    relatedIds: ["deep-work-current", "heart-horizon", "rain-room"],
  },
  {
    id: "rain-room",
    title: "Rain Room",
    subtitle: "Steady rain and low tones for mental quiet",
    category: "Relax",
    duration: "27 min",
    level: "Steady",
    moodTags: ["quiet", "cozy", "unburdened"],
    accent: "#9EE6FF",
    hero: "linear-gradient(135deg, rgba(158,230,255,.28), rgba(7,10,18,.9) 58%, rgba(183,168,255,.2))",
    bpm: 54,
    description: "A soft room of rain, muted bass, and slow harmonic movement for when the mind feels crowded.",
    instruments: ["rain bed", "upright bass", "vinyl haze", "muted bells"],
    benefits: ["Masks distractions", "Settles anxious loops", "Invites restorative pause"],
    progress: 16,
    relatedIds: ["calm-reset", "moonlit-drift", "deep-work-current"],
  },
];

export const routineSteps: RoutineStep[] = [
  { time: "7:20 AM", title: "Open the morning", detail: "Set a one-sentence intention with Morning Resolve.", sessionId: "morning-resolve", state: "done" },
  { time: "10:00 AM", title: "Protect deep work", detail: "Start a 32-minute focus block before messages.", sessionId: "deep-work-current", state: "active" },
  { time: "3:30 PM", title: "Reset the nervous system", detail: "Use Calm Reset before the next meeting window.", sessionId: "calm-reset", state: "upcoming" },
  { time: "10:15 PM", title: "Dim the day", detail: "Let Moonlit Drift mark the start of sleep mode.", sessionId: "moonlit-drift", state: "upcoming" },
];

export const insights: Insight[] = [
  { label: "Mindful minutes", value: "486", trend: "+18% this week", accent: "#83F7CE" },
  { label: "Mood lift", value: "31%", trend: "after evening sessions", accent: "#FF9E82" },
  { label: "Sleep routine", value: "6 nights", trend: "most consistent habit", accent: "#6FA8FF" },
  { label: "Focus blocks", value: "14", trend: "best before noon", accent: "#F5D58C" },
];

export const plans: Plan[] = [
  { name: "Start", price: "$0", summary: "A thoughtful path into daily sound wellness.", perks: ["5 guided sessions", "Basic mood check-ins", "Weekly reflection card"] },
  { name: "Resonance Plus", price: "$12", summary: "The complete wellness library for everyday routines.", perks: ["Full session library", "Personalized routine paths", "Advanced progress insights", "Offline favorites UI"], highlighted: true },
  { name: "Family", price: "$24", summary: "Shared calm for households and small circles.", perks: ["Up to 5 profiles", "Shared sleep rituals", "Group intention moments", "Priority wellness drops"] },
];

export const profile: UserProfile = {
  name: "Maya Chen",
  email: "maya@resonance.example",
  plan: "Resonance Plus",
  streak: 12,
  minutes: 486,
  primaryGoal: "Focus with calmer evenings",
};

export const moodChoices: Choice[] = [
  { title: "Focused", detail: "Clear energy for meaningful work", icon: "Target" },
  { title: "Tender", detail: "Gentle care for emotional edges", icon: "Heart" },
  { title: "Restless", detail: "Ground movement and busy thoughts", icon: "Zap" },
  { title: "Sleepy", detail: "Ease into a softer night rhythm", icon: "Moon" },
];

export const goalChoices: Choice[] = [
  { title: "Sharper focus", detail: "Create consistent deep work windows", icon: "Brain" },
  { title: "Better sleep", detail: "Build a repeatable wind-down ritual", icon: "Moon" },
  { title: "Stress relief", detail: "Reduce tension between demanding moments", icon: "Cloud" },
  { title: "Emotional balance", detail: "Reflect, reset, and respond with care", icon: "Sparkles" },
];

export const preferenceChoices: Choice[] = [
  { title: "Ambient textures", detail: "Soft pads, long tones, spacious movement", icon: "Waves" },
  { title: "Acoustic warmth", detail: "Piano, strings, handpan, natural rooms", icon: "Music" },
  { title: "Nature layers", detail: "Rain, wind, forest, ocean, night air", icon: "Leaf" },
  { title: "Subtle rhythm", detail: "Quiet pulse without lyrical distraction", icon: "Activity" },
];
