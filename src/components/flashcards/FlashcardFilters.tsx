"use client";

import React from "react";

export interface FilterState {
  query: string;
  board: string;
  subject: string;
  difficulty: string;
}

interface FlashcardFiltersProps {
  filters: FilterState;
  onChange: (next: FilterState) => void;
  boards: string[];
  subjects: string[];
}

const selectStyle: React.CSSProperties = {
  border: "1px solid #e4e1dd",
  borderRadius: 12,
  background: "#fff",
  color: "#231c26",
  padding: "10px 14px",
  fontSize: "0.85rem",
  cursor: "pointer",
  appearance: "none",
  minWidth: 130,
};

const inputStyle: React.CSSProperties = {
  border: "1px solid #e4e1dd",
  borderRadius: 12,
  background: "#fff",
  color: "#231c26",
  padding: "12px 16px",
  fontSize: "0.9rem",
  width: "100%",
  outline: "none",
};

export default function FlashcardFilters({ filters, onChange, boards, subjects }: FlashcardFiltersProps) {
  const difficulties = ["Easy", "Medium", "Hard"];
  const set = (patch: Partial<FilterState>) => onChange({ ...filters, ...patch });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <input
        type="search"
        placeholder="Search decks by title, subject, chapter…"
        value={filters.query}
        onChange={(e) => set({ query: e.target.value })}
        style={inputStyle}
        aria-label="Search decks"
      />
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <select
          aria-label="Filter by board"
          value={filters.board}
          onChange={(e) => set({ board: e.target.value })}
          style={selectStyle}
        >
          <option value="">All Boards</option>
          {boards.map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>
        <select
          aria-label="Filter by subject"
          value={filters.subject}
          onChange={(e) => set({ subject: e.target.value })}
          style={selectStyle}
        >
          <option value="">All Subjects</option>
          {subjects.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <select
          aria-label="Filter by difficulty"
          value={filters.difficulty}
          onChange={(e) => set({ difficulty: e.target.value })}
          style={selectStyle}
        >
          <option value="">All Difficulties</option>
          {difficulties.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
        {(filters.board || filters.subject || filters.difficulty || filters.query) && (
          <button
            onClick={() => onChange({ query: "", board: "", subject: "", difficulty: "" })}
            style={{
              ...selectStyle,
              background: "#f4f3f1",
              border: "1px solid #e4e1dd",
              color: "#5d5562",
            }}
          >
            Clear ✕
          </button>
        )}
      </div>
    </div>
  );
}
