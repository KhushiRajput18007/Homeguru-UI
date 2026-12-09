import PageShell from "@/components/PageShell";
import DeckDetails from "@/components/flashcards/DeckDetails";

export default async function DeckPage({
  params,
}: {
  params: Promise<{ deckId: string }>;
}) {
  void (await params);
  return (
    <PageShell>
      <DeckDetails />
    </PageShell>
  );
}
