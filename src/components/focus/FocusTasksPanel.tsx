"use client";

import { useState } from "react";
import { Check, Plus, Pin, Trash2, ListTodo } from "lucide-react";
import type { FocusTheme } from "@/lib/focusThemes";

export interface FocusTask {
  id: string;
  title: string;
  estSessions: number;
  completedSessions: number;
  done: boolean;
}

interface FocusTasksPanelProps {
  theme: FocusTheme;
  tasks: FocusTask[];
  activeTaskId: string | null;
  onAddTask: (title: string, estSessions: number) => void;
  onToggleTask: (id: string) => void;
  onPinTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

export default function FocusTasksPanel({
  theme,
  tasks,
  activeTaskId,
  onAddTask,
  onToggleTask,
  onPinTask,
  onDeleteTask,
}: FocusTasksPanelProps) {
  const [title, setTitle] = useState("");
  const [est, setEst] = useState(2);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddTask(title.trim(), est);
    setTitle("");
    setEst(2);
  };

  return (
    <div
      style={{
        background: theme.cardBg,
        border: `1px solid ${theme.cardBorder}`,
        backdropFilter: "blur(16px)",
        borderRadius: 22,
        padding: 20,
        color: theme.textPrimary,
      }}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <ListTodo className="w-4 h-4" style={{ color: theme.accent }} />
          <h3 className="text-sm font-semibold m-0">Study Tasks</h3>
        </div>
        <span className="text-xs" style={{ color: theme.textMuted }}>
          {tasks.filter((t) => t.done).length}/{tasks.length} done
        </span>
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2 mb-3">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add a study goal (e.g., Quadratic Equations)"
          className="flex-1 text-xs px-3 py-2 rounded-xl outline-none"
          style={{
            background: theme.isDark ? "rgba(255,255,255,0.06)" : "#fff",
            border: `1px solid ${theme.cardBorder}`,
            color: theme.textPrimary,
          }}
        />
        <select
          value={est}
          onChange={(e) => setEst(Number(e.target.value))}
          aria-label="Estimated sessions"
          className="text-xs px-2 py-2 rounded-xl outline-none cursor-pointer"
          style={{
            background: theme.isDark ? "rgba(255,255,255,0.06)" : "#fff",
            border: `1px solid ${theme.cardBorder}`,
            color: theme.textPrimary,
          }}
        >
          {[1, 2, 3, 4, 6].map((n) => (
            <option key={n} value={n} style={{ color: "#231c26" }}>
              {n}x
            </option>
          ))}
        </select>
        <button
          type="submit"
          aria-label="Add task"
          className="px-3 py-2 rounded-xl border-0 text-white text-xs font-semibold flex items-center gap-1 cursor-pointer"
          style={{ background: theme.accent }}
        >
          <Plus className="w-3.5 h-3.5" />
          Add
        </button>
      </form>

      <div className="flex flex-col gap-2 max-h-60 overflow-y-auto pr-0.5">
        {tasks.length === 0 ? (
          <p className="text-xs text-center py-4 m-0" style={{ color: theme.textMuted }}>
            No tasks yet. Add your first study goal above!
          </p>
        ) : (
          tasks.map((task) => {
            const isPinned = task.id === activeTaskId;
            return (
              <div
                key={task.id}
                className="flex items-center justify-between gap-2 p-2.5 rounded-xl transition-all"
                style={{
                  background: isPinned
                    ? theme.isDark
                      ? "rgba(91, 71, 214,0.16)"
                      : "#fdf1d8"
                    : theme.isDark
                    ? "rgba(255,255,255,0.04)"
                    : "rgba(0,0,0,0.025)",
                  border: `1px solid ${
                    isPinned ? theme.accent : theme.cardBorder
                  }`,
                }}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <button
                    type="button"
                    onClick={() => onToggleTask(task.id)}
                    aria-label="Toggle task complete"
                    className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 cursor-pointer"
                    style={{
                      background: task.done ? theme.accent : "transparent",
                      border: `1.5px solid ${
                        task.done ? theme.accent : theme.textMuted
                      }`,
                      color: "#fff",
                    }}
                  >
                    {task.done && <Check className="w-3 h-3" />}
                  </button>
                  <div className="min-w-0">
                    <p
                      className={`text-xs font-medium m-0 truncate ${
                        task.done ? "line-through opacity-60" : ""
                      }`}
                    >
                      {task.title}
                    </p>
                    <p className="text-[10.5px] m-0" style={{ color: theme.textMuted }}>
                      {task.completedSessions}/{task.estSessions} sessions
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => onPinTask(task.id)}
                    title={isPinned ? "Pinned to timer" : "Pin to timer"}
                    className="p-1.5 rounded-lg border-0 cursor-pointer bg-transparent"
                    style={{
                      color: isPinned ? theme.accent : theme.textMuted,
                    }}
                  >
                    <Pin className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteTask(task.id)}
                    title="Delete task"
                    className="p-1.5 rounded-lg border-0 cursor-pointer bg-transparent"
                    style={{ color: theme.textMuted }}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
