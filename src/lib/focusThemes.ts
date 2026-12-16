export interface FocusTheme {
  id: string;
  name: string;
  category: "scenic" | "gradient";
  isDark: boolean;
  imageUrl?: string;
  background: string;
  accent: string;
  cardBg: string;
  cardBorder: string;
  textPrimary: string;
  textMuted: string;
  previewSwatch: string;
}

export const FOCUS_THEMES: FocusTheme[] = [
  {
    id: "sunset-mountains",
    name: "Sunset Valley",
    category: "scenic",
    isDark: true,
    imageUrl: "/focus-bg/sunset-mountains.webp",
    background: "#1C120C",
    accent: "#231c26",
    cardBg: "rgba(18, 18, 22, 0.56)",
    cardBorder: "rgba(255, 255, 255, 0.16)",
    textPrimary: "#ffffff",
    textMuted: "#E4E4E7",
    previewSwatch: "url('/focus-bg/sunset-mountains.webp') center/cover",
  },
  {
    id: "misty-forest",
    name: "Misty Pine Forest",
    category: "scenic",
    isDark: true,
    imageUrl: "/focus-bg/misty-forest.webp",
    background: "#0B1914",
    accent: "#34D399",
    cardBg: "rgba(12, 22, 18, 0.58)",
    cardBorder: "rgba(255, 255, 255, 0.16)",
    textPrimary: "#ffffff",
    textMuted: "#D1FAE5",
    previewSwatch: "url('/focus-bg/misty-forest.webp') center/cover",
  },
  {
    id: "cozy-cafe",
    name: "Cozy Study Café",
    category: "scenic",
    isDark: true,
    imageUrl: "/focus-bg/cozy-cafe.webp",
    background: "#1E140E",
    accent: "#d9911e",
    cardBg: "rgba(22, 16, 12, 0.62)",
    cardBorder: "rgba(255, 255, 255, 0.16)",
    textPrimary: "#fdf1d8",
    textMuted: "#e4e1dd",
    previewSwatch: "url('/focus-bg/cozy-cafe.webp') center/cover",
  },
  {
    id: "rainy-window",
    name: "Rainy Window",
    category: "scenic",
    isDark: true,
    imageUrl: "/focus-bg/rainy-window.webp",
    background: "#0F172A",
    accent: "#231c26",
    cardBg: "rgba(15, 23, 42, 0.58)",
    cardBorder: "rgba(255, 255, 255, 0.16)",
    textPrimary: "#F8FAFC",
    textMuted: "#CBD5E1",
    previewSwatch: "url('/focus-bg/rainy-window.webp') center/cover",
  },
  {
    id: "ocean-calm",
    name: "Ocean Horizon",
    category: "scenic",
    isDark: true,
    imageUrl: "/focus-bg/ocean-calm.webp",
    background: "#0C2D48",
    accent: "#231c26",
    cardBg: "rgba(12, 26, 44, 0.54)",
    cardBorder: "rgba(255, 255, 255, 0.18)",
    textPrimary: "#F0F9FF",
    textMuted: "#BAE6FD",
    previewSwatch: "url('/focus-bg/ocean-calm.webp') center/cover",
  },
  {
    id: "starry-night",
    name: "Cosmic Night",
    category: "scenic",
    isDark: true,
    imageUrl: "/focus-bg/starry-night.webp",
    background: "#090714",
    accent: "#d9911e",
    cardBg: "rgba(14, 12, 28, 0.62)",
    cardBorder: "rgba(255, 255, 255, 0.16)",
    textPrimary: "#FAF5FF",
    textMuted: "#FED7AA",
    previewSwatch: "url('/focus-bg/starry-night.webp') center/cover",
  },
  {
    id: "library-study",
    name: "Warm Library",
    category: "scenic",
    isDark: true,
    imageUrl: "/focus-bg/library-study.webp",
    background: "#1C140D",
    accent: "#F59E0B",
    cardBg: "rgba(24, 18, 12, 0.62)",
    cardBorder: "rgba(255, 255, 255, 0.16)",
    textPrimary: "#FFFBEB",
    textMuted: "#FDE68A",
    previewSwatch: "url('/focus-bg/library-study.webp') center/cover",
  },
  {
    id: "homeguru-cream",
    name: "HomeGuru Warm",
    category: "gradient",
    isDark: false,
    background:
      "radial-gradient(ellipse 75% 55% at 50% 0%, rgba(91, 71, 214,0.12) 0%, transparent 65%), linear-gradient(180deg, #ffffff 0%, #fdf1d8 100%)",
    accent: "#231c26",
    cardBg: "rgba(255, 255, 255, 0.86)",
    cardBorder: "rgba(231, 231, 231, 0.9)",
    textPrimary: "#231c26",
    textMuted: "#5d5562",
    previewSwatch: "linear-gradient(135deg, #ffffff 0%, #e4e1dd 100%)",
  },
  {
    id: "midnight-focus",
    name: "Midnight Obsidian",
    category: "gradient",
    isDark: true,
    background:
      "radial-gradient(circle at 20% 20%, rgba(91, 71, 214,0.18) 0%, transparent 45%), radial-gradient(circle at 80% 80%, rgba(99,102,241,0.16) 0%, transparent 50%), #0D0D11",
    accent: "#d9911e",
    cardBg: "rgba(24, 24, 30, 0.78)",
    cardBorder: "rgba(255, 255, 255, 0.1)",
    textPrimary: "#ffffff",
    textMuted: "#A1A1AA",
    previewSwatch: "linear-gradient(135deg, #0D0D11 0%, #27272A 100%)",
  },
];

export type TimerModeId =
  | "pomodoro"
  | "animedoro"
  | "deepwork"
  | "countdown"
  | "stopwatch";

export interface TimerModePreset {
  id: TimerModeId;
  label: string;
  focusMinutes: number;
  shortBreakMinutes: number;
  longBreakMinutes: number;
  description: string;
}

export const TIMER_MODES: TimerModePreset[] = [
  {
    id: "pomodoro",
    label: "Pomodoro",
    focusMinutes: 25,
    shortBreakMinutes: 5,
    longBreakMinutes: 15,
    description: "Classic 25m focus / 5m break rhythm",
  },
  {
    id: "animedoro",
    label: "Animedoro",
    focusMinutes: 40,
    shortBreakMinutes: 20,
    longBreakMinutes: 25,
    description: "40m deep study / 20m episode break",
  },
  {
    id: "deepwork",
    label: "Deep Work",
    focusMinutes: 50,
    shortBreakMinutes: 10,
    longBreakMinutes: 20,
    description: "50m intense focus / 10m recharge",
  },
  {
    id: "countdown",
    label: "Countdown",
    focusMinutes: 15,
    shortBreakMinutes: 5,
    longBreakMinutes: 15,
    description: "Single custom countdown timer",
  },
  {
    id: "stopwatch",
    label: "Stopwatch",
    focusMinutes: 0,
    shortBreakMinutes: 0,
    longBreakMinutes: 0,
    description: "Open-ended count-up study timer",
  },
];

export const STUDY_QUOTES = [
  "Small consistent sessions beat last-minute cramming.",
  "Master one concept deeply before moving to the next.",
  "Clarity comes from focused practice, not passive reading.",
  "Your future self is built in these quiet 25-minute blocks.",
  "Ask questions, stay curious, and trust the process.",
];
