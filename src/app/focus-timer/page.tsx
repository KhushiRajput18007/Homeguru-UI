import type { Metadata } from "next";
import FocusTimerWorkspace from "@/components/focus/FocusTimerWorkspace";

export const metadata: Metadata = {
  title: "Focus Timer & Study Studio | Pomodoro, Soundscapes & Tasks | HomeGuru",
  description:
    "Stay focused with HomeGuru's customisable study timer: Pomodoro, Animedoro, Deep Work, Stopwatch, aesthetic themes, layerable ambient soundscapes, focus music, and study tasks.",
};

export default function FocusTimerPage() {
  return <FocusTimerWorkspace />;
}
