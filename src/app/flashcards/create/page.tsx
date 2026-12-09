import { Suspense } from "react";
import PageShell from "@/components/PageShell";
import CreateDeckForm from "@/components/flashcards/CreateDeckForm";

export const metadata = {
  title: "Create a Flashcard Deck | HomeGuru",
  description: "Build custom flashcard decks with questions, answers, and hints.",
};

export default function Page() {
  return (
    <PageShell>
      <Suspense
        fallback={
          <main style={{ padding: "80px 20px", textAlign: "center", background: "#fafafa" }}>
            <p style={{ color: "#8c8591" }}>Loading creation studio…</p>
          </main>
        }
      >
        <CreateDeckForm />
      </Suspense>
    </PageShell>
  );
}
