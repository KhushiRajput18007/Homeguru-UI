import { Suspense } from "react";
import PageShell from "@/components/PageShell";
import FlashcardViewer from "@/components/flashcards/FlashcardViewer";

export default async function StudyPage({
  params,
}: {
  params: Promise<{ deckId: string }>;
}) {
  void (await params);
  return (
    <PageShell>
      <Suspense
        fallback={
          <main style={{ padding: "80px 20px", textAlign: "center", background: "#fafafa" }}>
            <p style={{ color: "#8c8591" }}>Loading study session…</p>
          </main>
        }
      >
        <FlashcardViewer />
      </Suspense>
    </PageShell>
  );
}
