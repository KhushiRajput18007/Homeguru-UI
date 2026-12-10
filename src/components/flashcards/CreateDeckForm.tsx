"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { Flashcard, FlashcardDeck } from "@/data/flashcards/types";
import { useFlashcards } from "@/hooks/useFlashcards";
import {
  importFromJSON,
  importFromCSV,
  downloadTemplate,
} from "@/utils/flashcardImportExport";
import { generateId } from "@/utils/flashcardStorage";

const BOARD_OPTIONS = ["CBSE", "ICSE", "IB", "IGCSE", "JEE", "NEET", "UPSC", "Programming", "General", "Other"];
const CLASS_OPTIONS = [
  "Class 6", "Class 7", "Class 8", "Class 9", "Class 10", "Class 11", "Class 12",
  "JEE Main", "JEE Advanced", "NEET", "UPSC", "GRE", "General",
];
const DIFFICULTIES: FlashcardDeck["difficulty"][] = ["Easy", "Medium", "Hard"];

interface DraftCard {
  key: string;
  front: string;
  back: string;
  hint: string;
}

function emptyCard(): DraftCard {
  return { key: generateId("draft"), front: "", back: "", hint: "" };
}

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "0.78rem",
  fontWeight: 600,
  color: "#5d5562",
  marginBottom: 6,
  letterSpacing: "0.02em",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  border: "1px solid #e4e1dd",
  borderRadius: 12,
  padding: "11px 14px",
  fontSize: "0.9rem",
  color: "#231c26",
  background: "#fff",
  outline: "none",
};

export default function CreateDeckForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams.get("edit");
  const { decks, createDeck, updateDeck, refresh } = useFlashcards();

  const editDeck = useMemo(
    () => (editId ? decks.find((d) => d.id === editId && d.isCustom) : undefined),
    [decks, editId]
  );

  const [title, setTitle] = useState("");
  const [board, setBoard] = useState("CBSE");
  const [classLevel, setClassLevel] = useState("Class 10");
  const [subject, setSubject] = useState("");
  const [chapter, setChapter] = useState("");
  const [description, setDescription] = useState("");
  const [difficulty, setDifficulty] = useState<FlashcardDeck["difficulty"]>("Medium");
  const [cards, setCards] = useState<DraftCard[]>([emptyCard(), emptyCard()]);
  const [preview, setPreview] = useState(false);
  const [error, setError] = useState("");
  const [imported, setImported] = useState(0);

  // Pre-fill in edit mode.
  useEffect(() => {
    if (!editDeck) return;
    setTitle(editDeck.title);
    setBoard(editDeck.board);
    setClassLevel(editDeck.classLevel);
    setSubject(editDeck.subject);
    setChapter(editDeck.chapter);
    setDescription(editDeck.description);
    setDifficulty(editDeck.difficulty);
    setCards(
      editDeck.cards.map((c) => ({
        key: generateId("draft"),
        front: c.front,
        back: c.back,
        hint: c.hint ?? "",
      }))
    );
  }, [editDeck]);

  const updateCard = (key: string, patch: Partial<DraftCard>) => {
    setCards((cs) => cs.map((c) => (c.key === key ? { ...c, ...patch } : c)));
  };

  const removeCard = (key: string) => {
    setCards((cs) => (cs.length > 1 ? cs.filter((c) => c.key !== key) : cs));
  };

  const addCard = () => setCards((cs) => [...cs, emptyCard()]);

  const validCards = cards.filter((c) => c.front.trim() && c.back.trim());

  const handleSave = () => {
    setError("");
    if (!title.trim()) {
      setError("Please give your deck a title.");
      return;
    }
    if (!subject.trim()) {
      setError("Please enter a subject.");
      return;
    }
    if (validCards.length === 0) {
      setError("Add at least one card with both a question and an answer.");
      return;
    }
    const builtCards: Flashcard[] = validCards.map((c) => ({
      id: generateId("card"),
      front: c.front.trim(),
      back: c.back.trim(),
      hint: c.hint.trim() || undefined,
      tags: [],
      difficulty: "Medium" as const,
      type: "definition" as const,
    }));
    const payload = {
      title: title.trim(),
      description: description.trim(),
      board,
      classLevel,
      subject: subject.trim(),
      chapter: chapter.trim() || "General",
      difficulty,
      tags: [board.toLowerCase(), subject.toLowerCase()],
      cards: builtCards,
    };
    if (editId && editDeck) {
      updateDeck(editId, payload);
      refresh();
      router.push(`/flashcards/${editId}`);
    } else {
      const deck = createDeck(payload);
      refresh();
      router.push(`/flashcards/${deck.id}`);
    }
  };

  const handleImportFile = async (file: File | undefined) => {
    if (!file) return;
    setError("");
    setImported(0);
    try {
      if (file.name.toLowerCase().endsWith(".csv")) {
        const partial = await importFromCSV(file);
        setCards((prev) => {
          const existing = prev.filter((c) => c.front.trim() || c.back.trim());
          return [...existing, ...(partial.cards ?? []).map((c) => ({
            key: generateId("draft"), front: c.front, back: c.back, hint: c.hint ?? "",
          }))];
        });
        if (!title && partial.title) setTitle(partial.title);
        setImported(partial.cards?.length ?? 0);
      } else {
        const deck = await importFromJSON(file);
        setTitle(deck.title);
        setBoard(deck.board);
        setClassLevel(deck.classLevel);
        setSubject(deck.subject);
        setChapter(deck.chapter);
        setDescription(deck.description);
        setDifficulty(deck.difficulty);
        setCards(
          deck.cards.map((c) => ({ key: generateId("draft"), front: c.front, back: c.back, hint: c.hint ?? "" }))
        );
        setImported(deck.cards.length);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not import that file.");
    }
  };

  return (
    <main style={{ background: "#fafafa", minHeight: "70vh", padding: "48px 20px 80px" }}>
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        <a href="/flashcards" style={{ color: "#8c8591", textDecoration: "none", fontSize: "0.85rem", display: "inline-block", marginBottom: 20 }}>
          ← Back to Library
        </a>

        <h1 style={{ fontFamily: '"Season Mix", Georgia, serif', fontSize: "2.3rem", color: "#231c26", margin: "0 0 6px" }}>
          {editId ? "Edit Your Deck" : "Creation Studio"}
        </h1>
        <p style={{ color: "#8c8591", margin: "0 0 28px", fontSize: "0.95rem" }}>
          {editId
            ? "Update your cards below. Progress on unchanged cards is preserved."
            : "Build a custom deck — it is saved on this device and appears under My Decks."}
        </p>

        {/* Import / template row */}
        <div
          style={{
            display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center",
            border: "1px dashed #e4e1dd", borderRadius: 14, background: "#fff",
            padding: "14px 18px", marginBottom: 24,
          }}
        >
          <span style={{ fontSize: "0.82rem", color: "#5d5562", fontWeight: 600 }}>Import:</span>
          <label
            style={{
              border: "1px solid #e4e1dd", borderRadius: 999, padding: "8px 18px",
              background: "#fff", color: "#231c26", fontSize: "0.8rem", fontWeight: 600, cursor: "pointer",
            }}
          >
            📄 JSON
            <input
              type="file"
              accept=".json,application/json"
              style={{ display: "none" }}
              onChange={(e) => handleImportFile(e.target.files?.[0])}
            />
          </label>
          <label
            style={{
              border: "1px solid #e4e1dd", borderRadius: 999, padding: "8px 18px",
              background: "#fff", color: "#231c26", fontSize: "0.8rem", fontWeight: 600, cursor: "pointer",
            }}
          >
            📊 CSV
            <input
              type="file"
              accept=".csv,text/csv"
              style={{ display: "none" }}
              onChange={(e) => handleImportFile(e.target.files?.[0])}
            />
          </label>
          <button
            onClick={downloadTemplate}
            style={{
              border: "1px solid #e4e1dd", background: "transparent", color: "#5d5562",
              borderRadius: 999, padding: "8px 18px", fontSize: "0.8rem", fontWeight: 600, cursor: "pointer",
            }}
          >
            ⬇ Download Template
          </button>
          {imported > 0 && (
            <span style={{ fontSize: "0.8rem", color: "#3e7c3a", fontWeight: 600 }}>
              ✓ Imported {imported} cards
            </span>
          )}
        </div>

        {/* Deck meta */}
        <section style={{ border: "1px solid #e4e1dd", borderRadius: 16, background: "#fff", padding: 28, marginBottom: 24 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
            <div style={{ gridColumn: "1 / -1" }}>
              <label style={labelStyle}>Deck Name *</label>
              <input style={inputStyle} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Physics — Chapter 4: Work, Energy" />
            </div>
            <div>
              <label style={labelStyle}>Board</label>
              <select style={inputStyle} value={board} onChange={(e) => setBoard(e.target.value)}>
                {BOARD_OPTIONS.map((b) => <option key={b}>{b}</option>)}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Class Level</label>
              <select style={inputStyle} value={classLevel} onChange={(e) => setClassLevel(e.target.value)}>
                {CLASS_OPTIONS.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Subject *</label>
              <input style={inputStyle} value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="e.g. Physics" />
            </div>
            <div>
              <label style={labelStyle}>Chapter</label>
              <input style={inputStyle} value={chapter} onChange={(e) => setChapter(e.target.value)} placeholder="e.g. Work, Energy and Power" />
            </div>
            <div>
              <label style={labelStyle}>Difficulty</label>
              <select style={inputStyle} value={difficulty} onChange={(e) => setDifficulty(e.target.value as FlashcardDeck["difficulty"])}>
                {DIFFICULTIES.map((d) => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div style={{ gridColumn: "1 / -1" }}>
              <label style={labelStyle}>Description</label>
              <textarea
                style={{ ...inputStyle, minHeight: 70, resize: "vertical" }}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What does this deck cover?"
              />
            </div>
          </div>
        </section>

        {/* Cards */}
        <section style={{ marginBottom: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <h2 style={{ fontFamily: '"Season Mix", Georgia, serif', color: "#231c26", fontSize: "1.4rem", margin: 0 }}>
              Cards ({validCards.length} valid)
            </h2>
            <button
              onClick={() => setPreview((p) => !p)}
              style={{
                border: "1px solid #e4e1dd", background: "#fff", color: "#231c26",
                borderRadius: 999, padding: "8px 18px", fontSize: "0.8rem", fontWeight: 600, cursor: "pointer",
              }}
            >
              {preview ? "✎ Back to Editing" : "👁 Preview Deck"}
            </button>
          </div>

          {preview ? (
            <div style={{ border: "1px solid #e4e1dd", borderRadius: 16, background: "#fff", padding: 28 }}>
              <h3 style={{ fontFamily: '"Season Mix", Georgia, serif', color: "#231c26", margin: "0 0 4px", fontSize: "1.3rem" }}>
                {title || "Untitled deck"}
              </h3>
              <p style={{ color: "#8c8591", fontSize: "0.85rem", margin: "0 0 20px" }}>
                {board} · {classLevel} · {subject || "—"} · {validCards.length} cards
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {validCards.map((c, i) => (
                  <div key={c.key} style={{ border: "1px solid #e4e1dd", borderRadius: 12, padding: "14px 18px" }}>
                    <div style={{ color: "#d9911e", fontSize: "0.72rem", fontWeight: 700, marginBottom: 6 }}>CARD {i + 1}</div>
                    <div style={{ color: "#231c26", fontWeight: 600 }}>{c.front}</div>
                    <div style={{ color: "#5d5562", marginTop: 6, fontSize: "0.9rem" }}>{c.back}</div>
                  </div>
                ))}
                {validCards.length === 0 && (
                  <p style={{ color: "#8c8591", fontStyle: "italic" }}>No valid cards yet — fill in both sides of at least one card.</p>
                )}
              </div>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {cards.map((c, i) => (
                <div key={c.key} style={{ border: "1px solid #e4e1dd", borderRadius: 14, background: "#fff", padding: 18 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                    <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "#d9911e", letterSpacing: "0.06em" }}>
                      CARD {i + 1}
                    </span>
                    <button
                      onClick={() => removeCard(c.key)}
                      disabled={cards.length === 1}
                      style={{
                        border: "none", background: "transparent", color: cards.length === 1 ? "#e4e1dd" : "#c0392b",
                        cursor: cards.length === 1 ? "default" : "pointer", fontSize: "0.8rem", fontWeight: 600,
                      }}
                      aria-label={`Remove card ${i + 1}`}
                    >
                      ✕ Remove
                    </button>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 12 }}>
                    <div>
                      <label style={labelStyle}>Question (front) *</label>
                      <textarea
                        style={{ ...inputStyle, minHeight: 84, resize: "vertical" }}
                        value={c.front}
                        onChange={(e) => updateCard(c.key, { front: e.target.value })}
                        placeholder="e.g. What is Newton's Second Law?"
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Answer (back) *</label>
                      <textarea
                        style={{ ...inputStyle, minHeight: 84, resize: "vertical" }}
                        value={c.back}
                        onChange={(e) => updateCard(c.key, { back: e.target.value })}
                        placeholder="e.g. F = ma — the net force equals mass times acceleration"
                      />
                    </div>
                  </div>
                  <div style={{ marginTop: 10 }}>
                    <label style={{ ...labelStyle, fontWeight: 500, color: "#8c8591" }}>Hint (optional)</label>
                    <input
                      style={inputStyle}
                      value={c.hint}
                      onChange={(e) => updateCard(c.key, { hint: e.target.value })}
                      placeholder="A nudge in the right direction"
                    />
                  </div>
                </div>
              ))}
              <button
                onClick={addCard}
                style={{
                  border: "1px dashed #d9911e", background: "#fdf9f0", color: "#d9911e",
                  borderRadius: 14, padding: "14px 20px", cursor: "pointer", fontWeight: 700, fontSize: "0.9rem",
                }}
              >
                + Add Another Card
              </button>
            </div>
          )}
        </section>

        {error && (
          <div style={{ border: "1px solid #fde8e4", background: "#fff5f3", color: "#c0392b", borderRadius: 12, padding: "12px 18px", marginBottom: 20, fontSize: "0.85rem" }}>
            {error}
          </div>
        )}

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button
            onClick={handleSave}
            style={{
              background: "#231c26", color: "#fff", borderRadius: 999, padding: "13px 26px",
              border: "none", cursor: "pointer", fontWeight: 700, fontSize: "0.9rem",
            }}
          >
            {editId ? "Save Changes" : "Save Deck"}
          </button>
          <a
            href="/flashcards"
            style={{
              border: "1px solid #e4e1dd", background: "transparent", color: "#231c26",
              borderRadius: 999, padding: "13px 26px", textDecoration: "none", fontWeight: 600, fontSize: "0.9rem",
            }}
          >
            Cancel
          </a>
        </div>
      </div>
    </main>
  );
}
