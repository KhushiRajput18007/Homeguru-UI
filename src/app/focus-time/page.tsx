import type { Metadata } from "next";
import FocusTimerWorkspace from "@/components/focus/FocusTimerWorkspace";

export const metadata: Metadata = {
  title: "Focus Timer & Study Studio | HomeGuru",
  description:
    "Customisable Pomodoro & Deep Work study timer with aesthetic themes, ambient soundscapes, focus music, and study tasks.",
};

export default function FocusTimeAliasPage() {
  return <FocusTimerWorkspace />;
}
