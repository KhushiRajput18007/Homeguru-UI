"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Play, Pause, RotateCcw, SkipForward,
  ListTodo, Music, Check, Pencil, CloudRain,
  BookOpen, Radio, ChevronRight, Home, Zap, BarChart2,
  Calendar,
} from "lucide-react";
import { focusAudio } from "@/lib/focusAudio";
import type { SoundscapeId } from "@/lib/focusAudio";

/* ─── Design tokens — HomeGuru site palette ─── */
const C = {
  bg:        "#f4f3f1",   // pl-mist
  paper:     "#ffffff",
  ink:       "#231c26",   // pl-ink
  inkSoft:   "#5d5562",   // pl-ink-soft
  inkFaint:  "#8c8591",   // pl-ink-faint
  line:      "#e4e1dd",   // pl-line
  accent:    "#231c26",   // dark ink pill (matches site buttons)
  accentBg:  "#fdf1d8",   // pl-honey-soft
  honey:     "#d9911e",   // pl-honey-deep
  success:   "#231c26",   // ink — primary accent for active/progress states
  successBg: "#fdf1d8",  // honey-soft tint
};

/* ─── Types ─── */
type Phase = "focus" | "short" | "long";

interface Task {
  id: string;
  title: string;
  done: boolean;
}

const PHASE_LABELS: Record<Phase, string> = { focus: "Focus", short: "Short Break", long: "Long Break" };
const PHASE_MINS:   Record<Phase, number>  = { focus: 25, short: 5, long: 15 };

const SOUNDS: { id: SoundscapeId; label: string; Icon: React.ElementType }[] = [
  { id: "rain",   label: "Rain",        Icon: CloudRain },
  { id: "cafe",   label: "Library",     Icon: BookOpen  },
  { id: "brown",  label: "White Noise", Icon: Radio     },
];

const DEFAULT_TASKS: Task[] = [
  { id: "t1", title: "Complete DSA Problems",        done: true  },
  { id: "t2", title: "Revise Trigonometry Formulas", done: false },
  { id: "t3", title: "Read Operating Systems Notes", done: false },
];

function fmt(secs: number) {
  return `${String(Math.floor(secs / 60)).padStart(2,"0")}:${String(secs % 60).padStart(2,"0")}`;
}

/* ─── Circular SVG progress ring ─── */
function Ring({ progress, size = 220, stroke = 10 }: { progress: number; size?: number; stroke?: number }) {
  const r = (size - stroke * 2) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - Math.min(1, Math.max(0, progress)));
  return (
    <svg width={size} height={size} style={{ display: "block" }}>
      {/* track */}
      <circle cx={size/2} cy={size/2} r={r}
        fill="none" stroke="#e4e1dd" strokeWidth={stroke} />
      {/* progress */}
      <circle cx={size/2} cy={size/2} r={r}
        fill="none" stroke={C.success} strokeWidth={stroke}
        strokeDasharray={circ} strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transform: "rotate(-90deg)", transformOrigin: "50% 50%", transition: "stroke-dashoffset 0.9s ease" }}
      />
    </svg>
  );
}

/* ─── Main component ─── */
export default function PomodoroTimer() {
  const [phase, setPhase]         = useState<Phase>("focus");
  const [secs, setSecs]           = useState(PHASE_MINS.focus * 60);
  const [running, setRunning]     = useState(false);
  const [sessions, setSessions]   = useState(0); // completed focus sessions this timer load
  const [totalSessions]           = useState(4); // daily goal
  const [focused, setFocused]     = useState(50); // minutes focused today (pre-seeded)
  const [tasks, setTasks]         = useState<Task[]>(DEFAULT_TASKS);
  const [currentTaskId, setCurrentTaskId] = useState<string>("t1");
  const [activeSound, setActiveSound]     = useState<SoundscapeId | null>(null);
  const [soundVolume]             = useState(0.55);
  const [editingTask, setEditingTask]     = useState<string | null>(null);
  const [editVal, setEditVal]             = useState("");

  const totalSecs = PHASE_MINS[phase] * 60;
  const progress  = 1 - secs / totalSecs;
  const currentTask = tasks.find(t => t.id === currentTaskId);
  const doneTasks = tasks.filter(t => t.done).length;
  const productivity = Math.round((doneTasks / tasks.length) * 100);

  /* Timer tick */
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecs(prev => {
        if (prev <= 1) {
          clearInterval(id);
          setRunning(false);
          if (phase === "focus") {
            setSessions(s => s + 1);
            setFocused(f => f + PHASE_MINS.focus);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, phase]);

  /* Tab title */
  useEffect(() => {
    document.title = running
      ? `${fmt(secs)} · ${PHASE_LABELS[phase]} | HomeGuru Focus`
      : "Pomodoro | HomeGuru";
  }, [secs, running, phase]);

  /* Clean up audio on unmount */
  useEffect(() => () => { focusAudio.stopAll(); }, []);

  const switchPhase = useCallback((p: Phase) => {
    setRunning(false);
    setPhase(p);
    setSecs(PHASE_MINS[p] * 60);
  }, []);

  const reset = useCallback(() => {
    setRunning(false);
    setSecs(PHASE_MINS[phase] * 60);
  }, [phase]);

  const skip = useCallback(() => {
    setRunning(false);
    if (phase === "focus") {
      setSessions(s => s + 1);
      setFocused(f => f + PHASE_MINS.focus);
      switchPhase("short");
    } else {
      switchPhase("focus");
    }
  }, [phase, switchPhase]);

  const toggleSound = (id: SoundscapeId) => {
    if (activeSound === id) {
      focusAudio.toggleSoundscape(id, false, soundVolume);
      setActiveSound(null);
    } else {
      if (activeSound) focusAudio.toggleSoundscape(activeSound, false, soundVolume);
      focusAudio.toggleSoundscape(id, true, soundVolume);
      setActiveSound(id);
    }
  };

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const startEdit = (t: Task) => {
    setEditingTask(t.id);
    setEditVal(t.title);
  };

  const commitEdit = () => {
    if (editingTask && editVal.trim()) {
      setTasks(prev => prev.map(t => t.id === editingTask ? { ...t, title: editVal.trim() } : t));
    }
    setEditingTask(null);
  };

  /* ── Btn helpers ── */
  const solidBtn: React.CSSProperties = {
    display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
    padding: "12px 32px", borderRadius: 999, border: "none",
    background: C.success, color: "#fff",
    fontSize: "0.9375rem", fontWeight: 600, fontFamily: "Matter, sans-serif",
    cursor: "pointer", transition: "opacity 0.15s",
  };
  const iconBtn: React.CSSProperties = {
    width: 42, height: 42, borderRadius: 999,
    border: `1px solid ${C.line}`, background: C.paper,
    color: C.inkSoft, cursor: "pointer", display: "grid", placeItems: "center",
    flexShrink: 0,
  };

  return (
    <div style={{ minHeight: "100vh", background: C.bg, fontFamily: "Matter, sans-serif", color: C.ink }}>

      {/* ── Breadcrumb ── */}
      <div style={{ maxWidth: 1160, margin: "0 auto", padding: "16px 24px 0", display: "flex", alignItems: "center", gap: 6 }}>
        <a href="/" style={{ color: C.inkFaint, textDecoration: "none", display: "flex", alignItems: "center", gap: 4, fontSize: "0.8125rem" }}>
          <Home size={13} /> Home
        </a>
        <ChevronRight size={12} style={{ color: C.inkFaint }} />
        <span style={{ fontSize: "0.8125rem", color: C.inkFaint }}>Study Tools</span>
        <ChevronRight size={12} style={{ color: C.inkFaint }} />
        <span style={{ fontSize: "0.8125rem", color: C.ink, fontWeight: 500 }}>Pomodoro</span>
      </div>

      {/* ── Page title ── */}
      <div style={{ maxWidth: 1160, margin: "0 auto", padding: "12px 24px 20px", display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: C.successBg, display: "grid", placeItems: "center", flexShrink: 0 }}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke={C.success} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 7v5l3 3" />
          </svg>
        </div>
        <div>
          <h1 style={{ margin: 0, fontFamily: '"Season Mix", Georgia, serif', fontWeight: 400, fontSize: "clamp(1.6rem, 3vw, 2.2rem)", letterSpacing: "-0.025em", lineHeight: 1.1 }}>
            Pomodoro
          </h1>
          <p style={{ margin: 0, fontSize: "0.875rem", color: C.inkSoft }}>Focus. Learn. Achieve.</p>
        </div>
      </div>

      {/* ── Main 2-col layout ── */}
      <div
        style={{ maxWidth: 1160, margin: "0 auto", padding: "0 24px 48px", display: "grid", gap: 24 }}
        className="pomodoro-grid"
      >

        {/* ── LEFT: timer panel ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

          {/* Phase tabs + ring card */}
          <div style={{ background: C.paper, border: `1px solid ${C.line}`, borderRadius: 20, padding: "28px 28px 24px", display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>

            {/* Phase tabs */}
            <div style={{ display: "flex", gap: 8, background: C.bg, borderRadius: 999, padding: 4 }}>
              {(["focus","short","long"] as Phase[]).map(p => (
                <button
                  key={p}
                  type="button"
                  onClick={() => switchPhase(p)}
                  style={{
                    padding: "8px 20px", borderRadius: 999, border: "none", cursor: "pointer",
                    fontFamily: "Matter, sans-serif", fontSize: "0.875rem", fontWeight: 600,
                    background: phase === p ? C.success : "transparent",
                    color: phase === p ? "#fff" : C.inkSoft,
                    transition: "background 0.2s, color 0.2s",
                  }}
                >
                  {PHASE_LABELS[p]}
                </button>
              ))}
            </div>

            {/* Circular ring + time */}
            <div style={{ position: "relative", width: 220, height: 220 }}>
              <Ring progress={progress} size={220} stroke={10} />
              <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4 }}>
                <span style={{
                  fontFamily: '"Season Mix", Georgia, serif',
                  fontSize: "clamp(2.4rem, 5vw, 3.2rem)",
                  fontWeight: 400, letterSpacing: "-0.03em", lineHeight: 1, color: C.ink,
                }}>
                  {fmt(secs)}
                </span>
                <span style={{ fontSize: "0.8125rem", color: C.inkFaint }}>
                  {PHASE_LABELS[phase]} Session
                </span>
              </div>
            </div>

            {/* Controls */}
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <button type="button" style={iconBtn} onClick={reset} title="Reset">
                <RotateCcw size={17} />
              </button>
              <button
                type="button"
                onClick={() => setRunning(r => !r)}
                style={solidBtn}
              >
                {running ? <><Pause size={16} /> Pause</> : <><Play size={16} /> Start {PHASE_LABELS[phase]}</>}
              </button>
              <button type="button" style={iconBtn} onClick={skip} title="Skip">
                <SkipForward size={17} />
              </button>
            </div>
          </div>

          {/* Current task bar */}
          <div style={{ background: C.paper, border: `1px solid ${C.line}`, borderRadius: 14, padding: "14px 18px", display: "flex", alignItems: "center", gap: 12 }}>
            <div
              onClick={() => currentTask && toggleTask(currentTask.id)}
              style={{
                width: 20, height: 20, borderRadius: 5, border: `1.5px solid ${currentTask?.done ? C.success : C.line}`,
                background: currentTask?.done ? C.success : "transparent",
                cursor: "pointer", display: "grid", placeItems: "center", flexShrink: 0,
              }}
            >
              {currentTask?.done && <Check size={12} color="#fff" strokeWidth={2.5} />}
            </div>
            <span style={{ fontSize: "0.875rem", color: C.inkSoft, fontWeight: 500 }}>Current Task:</span>
            {editingTask === currentTaskId ? (
              <input
                autoFocus
                value={editVal}
                onChange={e => setEditVal(e.target.value)}
                onBlur={commitEdit}
                onKeyDown={e => { if (e.key === "Enter") commitEdit(); if (e.key === "Escape") setEditingTask(null); }}
                style={{ flex: 1, border: "none", outline: "none", fontSize: "0.875rem", fontWeight: 600, fontFamily: "Matter, sans-serif", color: C.ink, background: "transparent" }}
              />
            ) : (
              <span style={{ flex: 1, fontSize: "0.875rem", fontWeight: 600, color: C.ink }}>
                {currentTask?.title ?? "No task selected"}
              </span>
            )}
            <button
              type="button"
              onClick={() => currentTask && startEdit(currentTask)}
              style={{ background: "none", border: "none", cursor: "pointer", color: C.inkFaint, padding: 4, display: "grid", placeItems: "center", flexShrink: 0 }}
            >
              <Pencil size={15} />
            </button>
          </div>
        </div>

        {/* ── RIGHT: sidebar ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

          {/* Today's Tasks */}
          <div style={{ background: C.paper, border: `1px solid ${C.line}`, borderRadius: 20, padding: "20px 20px 16px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Calendar size={16} style={{ color: C.success }} />
                <span style={{ fontSize: "0.9375rem", fontWeight: 700, color: C.ink }}>Today&apos;s Tasks</span>
              </div>
              <button
                type="button"
                style={{ display: "flex", alignItems: "center", gap: 4, background: "none", border: "none", cursor: "pointer", fontSize: "0.8125rem", color: C.inkSoft, fontFamily: "Matter, sans-serif" }}
              >
                View all <ChevronRight size={14} />
              </button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {tasks.map(task => (
                <div
                  key={task.id}
                  style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}
                  onClick={() => { toggleTask(task.id); if (!task.done) setCurrentTaskId(task.id); }}
                >
                  <div style={{
                    width: 20, height: 20, borderRadius: 999, border: `1.5px solid ${task.done ? C.success : C.line}`,
                    background: task.done ? C.success : "transparent",
                    display: "grid", placeItems: "center", flexShrink: 0,
                  }}>
                    {task.done && <Check size={11} color="#fff" strokeWidth={2.5} />}
                  </div>
                  <span style={{
                    fontSize: "0.875rem", color: task.done ? C.inkFaint : C.ink,
                    textDecoration: task.done ? "line-through" : "none",
                    fontWeight: currentTaskId === task.id ? 600 : 400,
                  }}>
                    {task.title}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Focus Sounds */}
          <div style={{ background: C.paper, border: `1px solid ${C.line}`, borderRadius: 20, padding: "20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
              <Music size={16} style={{ color: C.success }} />
              <span style={{ fontSize: "0.9375rem", fontWeight: 700, color: C.ink }}>Focus Sounds</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
              {SOUNDS.map(({ id, label, Icon }) => {
                const active = activeSound === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => toggleSound(id)}
                    style={{
                      display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
                      padding: "12px 8px", borderRadius: 12,
                      border: `1.5px solid ${active ? C.success : C.line}`,
                      background: active ? C.successBg : C.bg,
                      color: active ? C.success : C.inkSoft,
                      cursor: "pointer", fontFamily: "Matter, sans-serif",
                      transition: "all 0.15s",
                    }}
                  >
                    <Icon size={18} />
                    <span style={{ fontSize: "0.75rem", fontWeight: active ? 600 : 400 }}>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Session Progress */}
          <div style={{ background: C.paper, border: `1px solid ${C.line}`, borderRadius: 20, padding: "20px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <BarChart2 size={16} style={{ color: C.success }} />
                <span style={{ fontSize: "0.9375rem", fontWeight: 700, color: C.ink }}>Session Progress</span>
              </div>
              <span style={{ fontSize: "0.8125rem", color: C.inkFaint }}>{sessions} / {totalSessions} sessions</span>
            </div>
            <div style={{ height: 8, background: C.line, borderRadius: 999, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${Math.min(100, (sessions / totalSessions) * 100)}%`, background: C.success, borderRadius: 999, transition: "width 0.5s ease" }} />
            </div>
          </div>

          {/* Today's Stats */}
          <div style={{ background: C.paper, border: `1px solid ${C.line}`, borderRadius: 20, padding: "20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
              <Zap size={16} style={{ color: C.success }} />
              <span style={{ fontSize: "0.9375rem", fontWeight: 700, color: C.ink }}>Today&apos;s Stats</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, textAlign: "center" }}>
              {[
                { value: `${focused} min`, label: "Focused Today" },
                { value: `${sessions}`,     label: "Sessions"       },
                { value: `${productivity}%`, label: "Productivity"  },
              ].map(stat => (
                <div key={stat.label} style={{ padding: "12px 8px", background: C.bg, borderRadius: 12 }}>
                  <p style={{ margin: 0, fontSize: "1.25rem", fontWeight: 700, fontFamily: '"Season Mix", Georgia, serif', letterSpacing: "-0.02em", color: C.ink }}>{stat.value}</p>
                  <p style={{ margin: "4px 0 0", fontSize: "0.6875rem", color: C.inkFaint }}>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Add task input */}
          <div style={{ background: C.paper, border: `1px solid ${C.line}`, borderRadius: 14, padding: "12px 16px", display: "flex", alignItems: "center", gap: 10 }}>
            <ListTodo size={15} style={{ color: C.inkFaint, flexShrink: 0 }} />
            <input
              type="text"
              placeholder="Add a new task…"
              onKeyDown={e => {
                if (e.key === "Enter" && (e.target as HTMLInputElement).value.trim()) {
                  const val = (e.target as HTMLInputElement).value.trim();
                  const id = `t${Date.now()}`;
                  setTasks(prev => [...prev, { id, title: val, done: false }]);
                  (e.target as HTMLInputElement).value = "";
                }
              }}
              style={{ flex: 1, border: "none", outline: "none", fontSize: "0.875rem", fontFamily: "Matter, sans-serif", color: C.ink, background: "transparent", "::placeholder": { color: C.inkFaint } } as React.CSSProperties}
            />
          </div>
        </div>
      </div>

      <style>{`
        .pomodoro-grid {
          grid-template-columns: 1fr 360px;
        }
        @media (max-width: 860px) {
          .pomodoro-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
