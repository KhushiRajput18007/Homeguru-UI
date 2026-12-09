import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import PomodoroTimer from "@/components/focus/PomodoroTimer";

export const metadata: Metadata = {
  title: "Pomodoro Timer | Focus. Learn. Achieve. | HomeGuru",
  description:
    "Stay focused with HomeGuru's Pomodoro timer — circular progress ring, study tasks, focus sounds and session stats.",
};

export default function FocusTimerPage() {
  return (
    <PageShell>
      <PomodoroTimer />
    </PageShell>
  );
}
