import type { Flashcard, FlashcardDeck } from "@/data/flashcards/types";
import { generateId } from "./flashcardStorage";

function download(filename: string, content: string, mime: string): void {
  if (typeof window === "undefined") return;
  try {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  } catch {
    // download failure is non-fatal
  }
}

function safeName(title: string): string {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function exportDeckAsJSON(deck: FlashcardDeck): void {
  download(`${safeName(deck.title) || "deck"}.json`, JSON.stringify(deck, null, 2), "application/json");
}

export function exportDeckAsCSV(deck: FlashcardDeck): void {
  const escape = (s: string): string => `"${s.replace(/"/g, '""')}"`;
  const rows = [
    ["front", "back", "hint", "tags"].join(","),
    ...deck.cards.map((c) =>
      [c.front, c.back, c.hint ?? "", (c.tags ?? []).join("; ")].map(escape).join(",")
    ),
  ];
  download(`${safeName(deck.title) || "deck"}.csv`, rows.join("\n"), "text/csv");
}

function parseFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ""));
    reader.onerror = () => reject(new Error("Could not read file"));
    reader.readAsText(file);
  });
}

function parseCSVLine(line: string): string[] {
  const out: string[] = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      out.push(cur);
      cur = "";
    } else {
      cur += ch;
    }
  }
  out.push(cur);
  return out;
}

export async function importFromJSON(file: File): Promise<FlashcardDeck> {
  const text = await parseFile(file);
  const parsed = JSON.parse(text) as Partial<FlashcardDeck>;
  if (!parsed.title || !Array.isArray(parsed.cards) || parsed.cards.length === 0) {
    throw new Error("Invalid deck file: must contain a title and at least one card");
  }
  const cards: Flashcard[] = parsed.cards.map((c) => ({
    id: c.id || generateId("card"),
    front: String(c.front ?? ""),
    back: String(c.back ?? ""),
    hint: c.hint,
    tags: Array.isArray(c.tags) ? c.tags : [],
    difficulty: (c.difficulty === "Easy" || c.difficulty === "Hard") ? c.difficulty : "Medium",
    type: (c.type ?? "definition") as Flashcard["type"],
  }));
  return {
    id: generateId("deck"),
    title: String(parsed.title),
    description: String(parsed.description ?? ""),
    board: String(parsed.board ?? "Other"),
    classLevel: String(parsed.classLevel ?? "General"),
    subject: String(parsed.subject ?? "General"),
    chapter: String(parsed.chapter ?? "General"),
    difficulty: parsed.difficulty === "Easy" || parsed.difficulty === "Hard" ? parsed.difficulty : "Medium",
    cards,
    createdAt: new Date().toISOString(),
    isCustom: true,
    tags: Array.isArray(parsed.tags) ? parsed.tags : [],
  };
}

export async function importFromCSV(file: File): Promise<Partial<FlashcardDeck>> {
  const text = await parseFile(file);
  const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length < 2) {
    throw new Error("CSV must have a header row and at least one card row");
  }
  const cards: Flashcard[] = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = parseCSVLine(lines[i]);
    if (cols[0] && cols[1]) {
      cards.push({
        id: generateId("card"),
        front: cols[0],
        back: cols[1],
        hint: cols[2] || undefined,
        tags: (cols[3] || "").split(";").map((t) => t.trim()).filter(Boolean),
        difficulty: "Medium",
        type: "definition",
      });
    }
  }
  if (cards.length === 0) throw new Error("No valid cards found in CSV");
  return {
    title: file.name.replace(/\.csv$/i, ""),
    cards,
    isCustom: true,
  };
}

export const SAMPLE_TEMPLATE_JSON: string = JSON.stringify(
  {
    title: "My New Deck",
    description: "A short description of the deck",
    board: "CBSE",
    classLevel: "Class 10",
    subject: "Science",
    chapter: "Light",
    difficulty: "Medium",
    tags: ["example"],
    cards: [
      { front: "Question goes here", back: "Answer goes here", hint: "Optional hint", tags: [] },
      { front: "Second question", back: "Second answer" },
    ],
  },
  null,
  2
);

export function downloadTemplate(): void {
  download("flashcard-template.json", SAMPLE_TEMPLATE_JSON, "application/json");
}
