import PageShell from "@/components/PageShell";
import FlashcardLibrary from "@/components/flashcards/FlashcardLibrary";

export const metadata = {
  title: "Flashcard Library | HomeGuru",
  description: "Study with spaced-repetition flashcards for CBSE, JEE, NEET, and programming topics.",
};

export default function Page() {
  return (
    <PageShell>
      <FlashcardLibrary />
    </PageShell>
  );
}
