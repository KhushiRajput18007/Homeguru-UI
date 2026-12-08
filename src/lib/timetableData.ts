export type DayKey = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";

export const DAYS: { key: DayKey; label: string }[] = [
  { key: "Mon", label: "Monday" },
  { key: "Tue", label: "Tuesday" },
  { key: "Wed", label: "Wednesday" },
  { key: "Thu", label: "Thursday" },
  { key: "Fri", label: "Friday" },
  { key: "Sat", label: "Saturday" },
  { key: "Sun", label: "Sunday" },
];

export type StudyCategory =
  | "stem"
  | "languages"
  | "exam"
  | "skills"
  | "revision";

export const CATEGORY_META: Record<
  StudyCategory,
  { label: string; dot: string; bg: string; text: string }
> = {
  stem: {
    label: "Maths & Science",
    dot: "#5B47D6",
    bg: "#EEEAFB",
    text: "#4A38BD",
  },
  languages: {
    label: "Languages & Humanities",
    dot: "#5B47D6",
    bg: "#EEEAFB",
    text: "#5B47D6",
  },
  exam: {
    label: "Exam & PYQ Practice",
    dot: "#EA580C",
    bg: "#FFF7ED",
    text: "#C2410C",
  },
  skills: {
    label: "Coding & Skills",
    dot: "#059669",
    bg: "#ECFDF5",
    text: "#047857",
  },
  revision: {
    label: "Revision & Recall",
    dot: "#6B6880",
    bg: "#F4F4F5",
    text: "#3F3F46",
  },
};

export interface StudyBlock {
  id: string;
  day: DayKey;
  startTime: string; // HH:mm (24h)
  durationMins: number;
  subject: string;
  topic: string;
  category: StudyCategory;
  isTutorSession?: boolean;
  done: boolean;
}

export interface TimetablePreset {
  id: string;
  name: string;
  blocks: Omit<StudyBlock, "id" | "done">[];
}

export const TIMETABLE_PRESETS: TimetablePreset[] = [
  {
    id: "cbse-board",
    name: "CBSE Board Prep",
    blocks: [
      { day: "Mon", startTime: "16:30", durationMins: 60, subject: "Mathematics", topic: "Quadratic Equations & NCERT Ex", category: "stem", isTutorSession: true },
      { day: "Mon", startTime: "18:00", durationMins: 45, subject: "English", topic: "Reading Comprehension & Grammar", category: "languages" },
      { day: "Tue", startTime: "16:30", durationMins: 60, subject: "Physics", topic: "Light — Reflection & Numericals", category: "stem" },
      { day: "Tue", startTime: "18:00", durationMins: 45, subject: "Social Science", topic: "History Timeline Revision", category: "languages" },
      { day: "Wed", startTime: "16:30", durationMins: 60, subject: "Chemistry", topic: "Chemical Reactions & Balancing", category: "stem", isTutorSession: true },
      { day: "Wed", startTime: "18:15", durationMins: 45, subject: "Mathematics", topic: "Sample Paper Drills", category: "exam" },
      { day: "Thu", startTime: "16:30", durationMins: 60, subject: "Biology", topic: "Life Processes Diagrams", category: "stem" },
      { day: "Thu", startTime: "18:00", durationMins: 45, subject: "Hindi / Sanskrit", topic: "Writing & Literature", category: "languages" },
      { day: "Fri", startTime: "16:30", durationMins: 60, subject: "Mathematics", topic: "Triangles & Trigonometry", category: "stem", isTutorSession: true },
      { day: "Fri", startTime: "18:00", durationMins: 45, subject: "Science", topic: "Weekly Formula Flashcards", category: "revision" },
      { day: "Sat", startTime: "10:00", durationMins: 90, subject: "Mock Test", topic: "Full Timed CBSE Paper", category: "exam" },
      { day: "Sun", startTime: "11:00", durationMins: 60, subject: "Weekly Review", topic: "Error Log & Weak Topics", category: "revision" },
    ],
  },
  {
    id: "jee-neet",
    name: "JEE / NEET Intensive",
    blocks: [
      { day: "Mon", startTime: "16:00", durationMins: 90, subject: "Physics", topic: "Rotational Motion + 25 PYQs", category: "stem", isTutorSession: true },
      { day: "Mon", startTime: "18:30", durationMins: 60, subject: "Chemistry", topic: "Organic Mechanisms", category: "stem" },
      { day: "Tue", startTime: "16:00", durationMins: 90, subject: "Mathematics / Bio", topic: "Calculus / NCERT Line-by-Line", category: "stem" },
      { day: "Tue", startTime: "18:30", durationMins: 60, subject: "PYQ Sprint", topic: "Timed 30-Question Drill", category: "exam" },
      { day: "Wed", startTime: "16:00", durationMins: 90, subject: "Chemistry", topic: "Electrochemistry Numericals", category: "stem", isTutorSession: true },
      { day: "Thu", startTime: "16:00", durationMins: 90, subject: "Physics", topic: "Electrostatics Concepts", category: "stem" },
      { day: "Fri", startTime: "16:00", durationMins: 90, subject: "Mathematics / Bio", topic: "Vectors & 3D / Genetics", category: "stem", isTutorSession: true },
      { day: "Sat", startTime: "09:30", durationMins: 120, subject: "Full Mock", topic: "3-Hr Pattern Simulation", category: "exam" },
      { day: "Sun", startTime: "10:30", durationMins: 90, subject: "Analysis", topic: "Deep Mistake Review", category: "revision" },
    ],
  },
  {
    id: "balanced-skills",
    name: "School + Coding & Music",
    blocks: [
      { day: "Mon", startTime: "16:30", durationMins: 60, subject: "Mathematics", topic: "School Homework & Concepts", category: "stem", isTutorSession: true },
      { day: "Tue", startTime: "17:00", durationMins: 60, subject: "Python Coding", topic: "Loops, Functions & Mini Project", category: "skills", isTutorSession: true },
      { day: "Wed", startTime: "16:30", durationMins: 60, subject: "Science", topic: "Chapter Notes & Numericals", category: "stem" },
      { day: "Thu", startTime: "17:30", durationMins: 45, subject: "Guitar / Piano", topic: "Chord Transitions & Rhythm", category: "skills", isTutorSession: true },
      { day: "Fri", startTime: "16:30", durationMins: 60, subject: "English / French", topic: "Speaking & Vocabulary", category: "languages" },
      { day: "Sat", startTime: "10:30", durationMins: 60, subject: "Revision", topic: "Weekly Recap & Quiz", category: "revision" },
    ],
  },
];

export function formatTime12h(hhmm: string): string {
  const [hStr, mStr] = hhmm.split(":");
  const h = Number(hStr);
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${mStr} ${suffix}`;
}

export function getTodayDayKey(): DayKey {
  const map: DayKey[] = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return map[new Date().getDay()];
}
