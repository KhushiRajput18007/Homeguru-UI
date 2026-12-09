import PageShell from "@/components/PageShell";
import FlashcardDashboard from "@/components/flashcards/FlashcardDashboard";

export const metadata = {
  title: "Flashcard Dashboard | HomeGuru",
  description: "Track your flashcard mastery, streak, and spaced-repetition reviews.",
};

export default function Page() {
  return (
    <PageShell>
      <FlashcardDashboard />
    </PageShell>
  );
}
