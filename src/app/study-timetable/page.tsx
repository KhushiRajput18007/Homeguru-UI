import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import StudyTimetableWorkspace from "@/components/timetable/StudyTimetableWorkspace";

export const metadata: Metadata = {
  title: "Weekly Study Timetable | Plan Your Learning | HomeGuru",
  description:
    "Plan your weekly study schedule effectively with HomeGuru's minimal study timetable. Track hours, apply CBSE/JEE/NEET templates, and launch sessions in Focus Studio.",
};

export default function StudyTimetablePage() {
  return (
    <PageShell>
      <StudyTimetableWorkspace />
    </PageShell>
  );
}
