"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  SkipForward,
  Maximize2,
  Minimize2,
  PictureInPicture2,
  Settings,
  Palette,
  Trophy,
  Music,
  ListTodo,
  Pin,
  ChevronDown,
  Check,
  MoreHorizontal,
} from "lucide-react";
import {
  focusAudio,
  type SoundscapeId,
  type MusicTrackId,
} from "@/lib/focusAudio";
import {
  FOCUS_THEMES,
  TIMER_MODES,
  STUDY_QUOTES,
  type TimerModeId,
} from "@/lib/focusThemes";
import FocusAudioPanel, {
  INITIAL_SOUNDSCAPES,
  type SoundscapeState,
} from "./FocusAudioPanel";
import FocusTasksPanel, { type FocusTask } from "./FocusTasksPanel";
import {
  SettingsModal,
  ThemesModal,
  type FocusSettings,
  type FocusStats,
} from "./FocusModals";
import FocusInsightsModal from "./FocusInsightsModal";
import HeaderNew from "@/components/HeaderNew";

type Phase = "focus" | "shortBreak" | "longBreak";

const DEFAULT_SETTINGS: FocusSettings = {
  focusMinutes: 25,
  shortBreakMinutes: 5,
  longBreakMinutes: 15,
  longBreakInterval: 4,
  autoStartBreaks: false,
  autoStartFocus: false,
  showQuote: true,
  showTallies: true,
  alertSound: "chime",
  alertVolume: 0.7,
};

const DEFAULT_STATS: FocusStats = {
  totalMinutes: 75,
  sessionsCompleted: 3,
  tasksCompleted: 1,
  streakDays: 3,
};

const DEFAULT_TASKS: FocusTask[] = [
  {
    id: "sample-1",
    title: "Revise Chapter Formulas & Key Concepts",
    estSessions: 2,
    completedSessions: 1,
    done: false,
  },
  {
    id: "sample-2",
    title: "Solve 15 Practice Questions",
    estSessions: 2,
    completedSessions: 0,
    done: false,
  },
];

function buildInitialHistory(): Record<string, number> {
  const out: Record<string, number> = {};
  const sampleMins = [45, 90, 60, 120, 75, 105, 75];
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    out[d.toISOString().slice(0, 10)] = sampleMins[i];
  }
  return out;
}

function formatClock(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

/* ─── Light theme tokens (always, no background images) ─── */
const T = {
  bg: "#f4f3f1",        // pl-mist
  paper: "#ffffff",
  ink: "#231c26",
  inkSoft: "#5d5562",
  inkFaint: "#8c8591",
  line: "#e4e1dd",
  accent: "#231c26",
  accentBg: "#fff1e6",
  honey: "#f47523",
};

/* ─── Sidebar nav items ─── */
const SIDEBAR_ITEMS = [
  { id: "tasks",       label: "Tasks",       Icon: ListTodo },
  { id: "audio",       label: "Music",       Icon: Music },
  { id: "themes",      label: "Backgrounds", Icon: Palette },
  { id: "leaderboard", label: "Leaderboard", Icon: Trophy },
  { id: "settings",    label: "Settings",    Icon: Settings },
];

export default function FocusTimerWorkspace() {
  const [mode, setMode] = useState<TimerModeId>("pomodoro");
  const [phase, setPhase] = useState<Phase>("focus");
  const [settings, setSettings] = useState<FocusSettings>(DEFAULT_SETTINGS);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [stopwatchSeconds, setStopwatchSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [cycleCount, setCycleCount] = useState(0);

  const [themeId, setThemeId] = useState("homeguru-cream");
  const [customBgUrl, setCustomBgUrl] = useState("");
  const [bgDim, setBgDim] = useState(0.38);

  const [tasks, setTasks] = useState<FocusTask[]>(DEFAULT_TASKS);
  const [activeTaskId, setActiveTaskId] = useState<string | null>("sample-1");
  const [stats, setStats] = useState<FocusStats>(DEFAULT_STATS);
  const [dailyHistory, setDailyHistory] = useState<Record<string, number>>({});

  const [soundscapes, setSoundscapes] = useState<SoundscapeState[]>(INITIAL_SOUNDSCAPES);
  const [activeMusic, setActiveMusic] = useState<MusicTrackId | null>(null);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicVolume, setMusicVolume] = useState(0.55);

  /* Sidebar state */
  const [sidebarExpanded, setSidebarExpanded] = useState(false);
  const [openPanel, setOpenPanel] = useState<"tasks" | "audio" | null>(null);
  const [modeDropdownOpen, setModeDropdownOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<"settings" | "themes" | "insights" | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [quoteIdx, setQuoteIdx] = useState(0);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const pipCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const pipVideoRef = useRef<HTMLVideoElement | null>(null);

  /* ── Persistence ── */
  useEffect(() => {
    try {
      const savedSettings = localStorage.getItem("hg_focus_settings");
      const savedTasks = localStorage.getItem("hg_focus_tasks");
      const savedStats = localStorage.getItem("hg_focus_stats");
      const savedHistory = localStorage.getItem("hg_focus_history");
      if (savedSettings) {
        const parsed = JSON.parse(savedSettings) as FocusSettings;
        setSettings(parsed);
        setSecondsLeft(parsed.focusMinutes * 60);
      }
      if (savedTasks) setTasks(JSON.parse(savedTasks) as FocusTask[]);
      if (savedStats) setStats(JSON.parse(savedStats) as FocusStats);
      if (savedHistory) {
        setDailyHistory(JSON.parse(savedHistory) as Record<string, number>);
      } else {
        setDailyHistory(buildInitialHistory());
      }
    } catch {
      setDailyHistory(buildInitialHistory());
    }
    setQuoteIdx(Math.floor(Math.random() * STUDY_QUOTES.length));
    return () => { focusAudio.stopAll(); };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("hg_focus_settings", JSON.stringify(settings));
      localStorage.setItem("hg_focus_tasks", JSON.stringify(tasks));
      localStorage.setItem("hg_focus_stats", JSON.stringify(stats));
      if (Object.keys(dailyHistory).length > 0) {
        localStorage.setItem("hg_focus_history", JSON.stringify(dailyHistory));
      }
    } catch { /* ignore */ }
  }, [settings, tasks, stats, dailyHistory]);

  /* ── Timer logic ── */
  const getPhaseDuration = useCallback((p: Phase, s: FocusSettings) => {
    if (p === "focus") return s.focusMinutes * 60;
    if (p === "shortBreak") return s.shortBreakMinutes * 60;
    return s.longBreakMinutes * 60;
  }, []);

  const handlePhaseComplete = useCallback(() => {
    focusAudio.playAlert(settings.alertSound, settings.alertVolume);
    if (phase === "focus") {
      const nextCycles = cycleCount + 1;
      const todayKey = new Date().toISOString().slice(0, 10);
      setCycleCount(nextCycles);
      setStats((prev) => ({ ...prev, totalMinutes: prev.totalMinutes + settings.focusMinutes, sessionsCompleted: prev.sessionsCompleted + 1 }));
      setDailyHistory((prev) => ({ ...prev, [todayKey]: (prev[todayKey] ?? 0) + settings.focusMinutes }));
      if (activeTaskId) {
        setTasks((prev) => prev.map((t) => t.id === activeTaskId ? { ...t, completedSessions: t.completedSessions + 1 } : t));
      }
      if (mode === "countdown") { setRunning(false); setSecondsLeft(settings.focusMinutes * 60); return; }
      const nextPhase: Phase = nextCycles % settings.longBreakInterval === 0 ? "longBreak" : "shortBreak";
      setPhase(nextPhase);
      setSecondsLeft(getPhaseDuration(nextPhase, settings));
      setRunning(settings.autoStartBreaks);
    } else {
      setPhase("focus");
      setSecondsLeft(getPhaseDuration("focus", settings));
      setRunning(settings.autoStartFocus);
    }
  }, [phase, cycleCount, settings, activeTaskId, mode, getPhaseDuration]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      if (mode === "stopwatch") {
        setStopwatchSeconds((s) => s + 1);
      } else {
        setSecondsLeft((prev) => {
          if (prev <= 1) { setTimeout(() => handlePhaseComplete(), 0); return 0; }
          return prev - 1;
        });
      }
    }, 1000);
    return () => clearInterval(id);
  }, [running, mode, handlePhaseComplete]);

  const displayTime = mode === "stopwatch" ? formatClock(stopwatchSeconds) : formatClock(secondsLeft);

  useEffect(() => {
    const phaseLabel = mode === "stopwatch" ? "Stopwatch" : phase === "focus" ? "Focus" : phase === "shortBreak" ? "Short Break" : "Long Break";
    document.title = running ? `${displayTime} • ${phaseLabel} | HomeGuru Focus` : "Focus Studio | HomeGuru";
    const canvas = pipCanvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "#231c26"; ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#8c8591"; ctx.font = "600 18px sans-serif"; ctx.textAlign = "center"; ctx.fillText(phaseLabel.toUpperCase(), canvas.width / 2, 54);
        ctx.fillStyle = "#ffffff"; ctx.font = "700 64px sans-serif"; ctx.fillText(displayTime, canvas.width / 2, 132);
      }
    }
  }, [displayTime, running, phase, mode]);

  const handleModeChange = (nextMode: TimerModeId) => {
    setRunning(false); setMode(nextMode);
    if (nextMode === "stopwatch") { setStopwatchSeconds(0); return; }
    const preset = TIMER_MODES.find((m) => m.id === nextMode);
    if (preset) {
      const nextSettings: FocusSettings = { ...settings, focusMinutes: preset.focusMinutes, shortBreakMinutes: preset.shortBreakMinutes, longBreakMinutes: preset.longBreakMinutes };
      setSettings(nextSettings); setPhase("focus"); setSecondsLeft(preset.focusMinutes * 60);
    }
  };

  const handleSwitchPhase = (nextPhase: Phase) => {
    setRunning(false); setPhase(nextPhase); setSecondsLeft(getPhaseDuration(nextPhase, settings));
  };

  const handleReset = useCallback(() => {
    setRunning(false);
    if (mode === "stopwatch") setStopwatchSeconds(0);
    else setSecondsLeft(getPhaseDuration(phase, settings));
  }, [mode, phase, settings, getPhaseDuration]);

  const toggleFullscreen = useCallback(async () => {
    if (!document.fullscreenElement) { await rootRef.current?.requestFullscreen?.(); setIsFullscreen(true); }
    else { await document.exitFullscreen?.(); setIsFullscreen(false); }
  }, []);

  const togglePiP = async () => {
    try {
      const canvas = pipCanvasRef.current; const video = pipVideoRef.current;
      if (!canvas || !video) return;
      if (document.pictureInPictureElement) { await document.exitPictureInPicture(); return; }
      const stream = canvas.captureStream(1); video.srcObject = stream; await video.play(); await video.requestPictureInPicture();
    } catch { /* ignore */ }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.code === "Space") { e.preventDefault(); setRunning((r) => !r); }
      else if (e.key.toLowerCase() === "r") handleReset();
      else if (e.key.toLowerCase() === "f") void toggleFullscreen();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handleReset, toggleFullscreen]);

  /* ── Audio handlers ── */
  const handleToggleSoundscape = (id: SoundscapeId) => {
    setSoundscapes((prev) => prev.map((s) => { if (s.id !== id) return s; const nextEnabled = !s.enabled; focusAudio.toggleSoundscape(id, nextEnabled, s.volume); return { ...s, enabled: nextEnabled }; }));
  };
  const handleSoundscapeVolume = (id: SoundscapeId, vol: number) => { focusAudio.setSoundscapeVolume(id, vol); setSoundscapes((prev) => prev.map((s) => s.id === id ? { ...s, volume: vol } : s)); };
  const handleSelectMusic = (id: MusicTrackId) => { setActiveMusic(id); setMusicPlaying(true); focusAudio.setMusic(id, true, musicVolume); };
  const handleToggleMusicPlay = () => { if (!activeMusic) return; const next = !musicPlaying; setMusicPlaying(next); focusAudio.setMusic(activeMusic, next, musicVolume); };
  const handleMusicVolume = (vol: number) => { setMusicVolume(vol); if (activeMusic && musicPlaying) focusAudio.setMusic(activeMusic, true, vol); };
  const handleStopAllAudio = () => { focusAudio.stopAll(); setMusicPlaying(false); setSoundscapes((prev) => prev.map((s) => ({ ...s, enabled: false }))); };
  const handleAddTask = (title: string, estSessions: number) => { const newTask: FocusTask = { id: `task-${Date.now()}`, title, estSessions, completedSessions: 0, done: false }; setTasks((prev) => [newTask, ...prev]); if (!activeTaskId) setActiveTaskId(newTask.id); };
  const handleToggleTask = (id: string) => { setTasks((prev) => prev.map((t) => { if (t.id !== id) return t; const nextDone = !t.done; if (nextDone) setStats((s) => ({ ...s, tasksCompleted: s.tasksCompleted + 1 })); return { ...t, done: nextDone }; })); };
  const handleDeleteTask = (id: string) => { setTasks((prev) => prev.filter((t) => t.id !== id)); if (activeTaskId === id) setActiveTaskId(null); };

  const activeTask = tasks.find((t) => t.id === activeTaskId);
  const totalPhaseSeconds = mode === "stopwatch" ? 1 : Math.max(1, getPhaseDuration(phase, settings));
  const progress = mode === "stopwatch" ? (stopwatchSeconds % 60) / 60 : 1 - secondsLeft / totalPhaseSeconds;

  /* Light theme for sub-components */
  const lightTheme = {
    id: "focus-light",
    name: "Focus Light",
    category: "gradient" as const,
    isDark: false,
    background: T.bg,
    accent: T.accent,
    cardBg: T.paper,
    cardBorder: T.line,
    textPrimary: T.ink,
    textMuted: T.inkSoft,
    previewSwatch: T.bg,
  };

  const handleSidebarItem = (id: string) => {
    if (id === "tasks") setOpenPanel((p) => p === "tasks" ? null : "tasks");
    else if (id === "audio") setOpenPanel((p) => p === "audio" ? null : "audio");
    else if (id === "themes") { setOpenPanel(null); setActiveModal("themes"); }
    else if (id === "leaderboard") { setOpenPanel(null); setActiveModal("insights"); }
    else if (id === "settings") { setOpenPanel(null); setActiveModal("settings"); }
  };

  return (
    <div ref={rootRef} style={{ minHeight: "100vh", fontFamily: "Matter, sans-serif", background: T.bg, color: T.ink, display: "flex", flexDirection: "column" }}>
      <canvas ref={pipCanvasRef} width={320} height={180} className="hidden" />
      <video ref={pipVideoRef} muted playsInline className="hidden" />

      {/* ── HomeGuru Navbar ── */}
      <HeaderNew
        latestBlogTitle="Are Online Classes Safe for Students?"
        latestBlogHref="/blogs/are-online-classes-safe-for-students"
        latestBlogImage="/uploads/1780866186188-0lye4g.webp"
      />

      {/* ── Body: sidebar + main ── */}
      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>

        {/* ── Left Sidebar ── */}
        <aside
          style={{
            width: sidebarExpanded ? 200 : 60,
            flexShrink: 0,
            borderRight: `1px solid ${T.line}`,
            background: T.paper,
            display: "flex",
            flexDirection: "column",
            alignItems: sidebarExpanded ? "flex-start" : "center",
            paddingTop: 16,
            paddingBottom: 16,
            gap: 4,
            transition: "width 0.25s cubic-bezier(0.2,0.64,0.21,1)",
            overflow: "hidden",
          }}
        >
          {/* Nav items — icons only, labels on expand */}
          {SIDEBAR_ITEMS.map(({ id, label, Icon }) => {
            const isActive =
              (id === "tasks" && openPanel === "tasks") ||
              (id === "audio" && openPanel === "audio");
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSidebarItem(id)}
                title={!sidebarExpanded ? label : undefined}
                style={{
                  width: sidebarExpanded ? "calc(100% - 16px)" : 40,
                  height: 40,
                  margin: "0 8px",
                  borderRadius: 10,
                  border: "none",
                  background: isActive ? T.accentBg : "transparent",
                  color: isActive ? T.honey : T.inkSoft,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: sidebarExpanded ? "0 12px" : "0",
                  justifyContent: sidebarExpanded ? "flex-start" : "center",
                  transition: "background 0.15s, color 0.15s",
                  flexShrink: 0,
                  whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    (e.currentTarget as HTMLButtonElement).style.background = T.bg;
                    (e.currentTarget as HTMLButtonElement).style.color = T.ink;
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                    (e.currentTarget as HTMLButtonElement).style.color = T.inkSoft;
                  }
                }}
              >
                <Icon size={16} style={{ flexShrink: 0 }} />
                {sidebarExpanded && (
                  <span style={{ fontSize: "0.8125rem", fontWeight: 500 }}>{label}</span>
                )}
              </button>
            );
          })}

          {/* Spacer */}
          <div style={{ flex: 1 }} />

          {/* PiP + Fullscreen icons */}
          {[
            { Icon: PictureInPicture2, action: togglePiP, label: "Picture-in-Picture" },
            { Icon: isFullscreen ? Minimize2 : Maximize2, action: toggleFullscreen, label: "Fullscreen" },
          ].map(({ Icon: Ic, action, label: lb }) => (
            <button
              key={lb}
              type="button"
              onClick={action}
              title={lb}
              style={{
                width: 40, height: 40, margin: "0 10px",
                borderRadius: 10, border: "none", background: "transparent",
                color: T.inkFaint, cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Ic size={16} />
            </button>
          ))}

          {/* ··· expand/collapse toggle */}
          <button
            type="button"
            onClick={() => setSidebarExpanded((v) => !v)}
            title={sidebarExpanded ? "Collapse sidebar" : "Show labels"}
            style={{
              width: 40, height: 40, margin: "4px 10px 0",
              borderRadius: 10, border: `1px solid ${T.line}`, background: T.paper,
              color: T.inkSoft, cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <MoreHorizontal size={16} />
          </button>
        </aside>

        {/* ── Main content ── */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "auto" }}>

          {/* Timer mode + phase strip */}
          <div
            style={{
              borderBottom: `1px solid ${T.line}`,
              background: T.paper,
              padding: "0 24px",
              display: "flex",
              alignItems: "center",
              gap: 8,
              height: 52,
              flexShrink: 0,
            }}
          >
            {/* Mode dropdown */}
            <div style={{ position: "relative" }}>
              <button
                type="button"
                onClick={() => setModeDropdownOpen((v) => !v)}
                style={{
                  display: "inline-flex", alignItems: "center", gap: 6,
                  padding: "6px 14px", borderRadius: 999,
                  border: `1px solid ${T.line}`, background: T.paper,
                  color: T.ink, fontSize: "0.8125rem", fontWeight: 600,
                  cursor: "pointer", fontFamily: "inherit",
                }}
              >
                {TIMER_MODES.find((m) => m.id === mode)?.label || "Pomodoro"}
                <ChevronDown size={13} style={{ opacity: 0.6, transform: modeDropdownOpen ? "rotate(180deg)" : "none", transition: "transform 0.2s" }} />
              </button>
              {modeDropdownOpen && (
                <div
                  style={{
                    position: "absolute", top: "calc(100% + 6px)", left: 0,
                    width: 240, borderRadius: 14, padding: 6,
                    background: T.paper, border: `1px solid ${T.line}`,
                    boxShadow: "0 8px 24px rgba(35,28,38,0.10)", zIndex: 30,
                  }}
                >
                  {TIMER_MODES.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => { handleModeChange(m.id); setModeDropdownOpen(false); }}
                      style={{
                        width: "100%", textAlign: "left", padding: "9px 12px",
                        borderRadius: 10, border: "none", cursor: "pointer",
                        background: mode === m.id ? T.accentBg : "transparent",
                        color: T.ink, fontFamily: "inherit",
                        display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8,
                      }}
                    >
                      <div>
                        <p style={{ margin: 0, fontSize: "0.8125rem", fontWeight: 600 }}>{m.label}</p>
                        <p style={{ margin: 0, fontSize: "0.6875rem", color: T.inkSoft }}>{m.description}</p>
                      </div>
                      {mode === m.id && <Check size={14} style={{ color: T.honey, flexShrink: 0 }} />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Phase tabs (hide for stopwatch/countdown) */}
            {mode !== "stopwatch" && mode !== "countdown" && (
              <div style={{ display: "flex", gap: 4 }}>
                {([
                  { id: "focus", label: "Focus" },
                  { id: "shortBreak", label: "Short Break" },
                  { id: "longBreak", label: "Long Break" },
                ] as { id: Phase; label: string }[]).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handleSwitchPhase(p.id)}
                    style={{
                      padding: "5px 14px", borderRadius: 999,
                      border: `1px solid ${phase === p.id ? T.ink : T.line}`,
                      background: phase === p.id ? T.ink : "transparent",
                      color: phase === p.id ? "#fff" : T.inkSoft,
                      fontSize: "0.75rem", fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
                    }}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            )}

            <div style={{ flex: 1 }} />

            {/* Keyboard hint */}
            <span style={{ fontSize: "0.6875rem", color: T.inkFaint, whiteSpace: "nowrap" }}>
              Space · R · F
            </span>
          </div>

          {/* Timer + panels */}
          <div style={{ flex: 1, display: "flex", padding: "clamp(24px, 4vw, 48px)", gap: 24, alignItems: "flex-start", justifyContent: "center" }}>

            {/* Timer card */}
            <div
              style={{
                width: "100%",
                maxWidth: 520,
                background: T.paper,
                border: `1px solid ${T.line}`,
                borderRadius: 24,
                padding: "clamp(28px, 4vw, 48px) clamp(24px, 4vw, 48px)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                boxShadow: "0 4px 24px rgba(35,28,38,0.06)",
                flexShrink: 0,
              }}
            >
              {/* Giant time */}
              <div
                style={{
                  fontSize: "clamp(72px, 14vw, 112px)",
                  lineHeight: 1,
                  fontFamily: '"Season Mix", Georgia, serif',
                  fontWeight: 400,
                  letterSpacing: "-0.025em",
                  color: T.ink,
                  margin: "8px 0 20px",
                  tabularNums: true,
                } as React.CSSProperties}
              >
                {displayTime}
              </div>

              {/* Progress bar */}
              <div style={{ width: "100%", maxWidth: 320, height: 4, borderRadius: 999, background: T.line, marginBottom: 20, overflow: "hidden" }}>
                <div style={{ height: "100%", borderRadius: 999, background: T.ink, width: `${Math.max(2, Math.min(100, progress * 100))}%`, transition: "width 0.5s ease" }} />
              </div>

              {/* Session tallies */}
              {settings.showTallies && mode !== "stopwatch" && (
                <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
                  {Array.from({ length: settings.longBreakInterval }).map((_, i) => {
                    const filled = i < cycleCount % settings.longBreakInterval || (cycleCount > 0 && cycleCount % settings.longBreakInterval === 0);
                    return <span key={i} style={{ width: 10, height: 10, borderRadius: 999, background: filled ? T.ink : T.line, transition: "background 0.2s" }} />;
                  })}
                </div>
              )}

              {/* Pinned task pill */}
              {activeTask && (
                <button
                  type="button"
                  onClick={() => setOpenPanel((p) => p === "tasks" ? null : "tasks")}
                  style={{
                    marginBottom: 24, padding: "8px 16px", borderRadius: 999,
                    display: "inline-flex", alignItems: "center", gap: 7,
                    background: T.accentBg, border: `1px solid ${T.line}`,
                    color: T.ink, fontSize: "0.8125rem", fontWeight: 500,
                    cursor: "pointer", fontFamily: "inherit", maxWidth: "100%",
                  }}
                >
                  <Pin size={13} style={{ color: T.honey, flexShrink: 0 }} />
                  <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{activeTask.title}</span>
                </button>
              )}

              {/* Controls */}
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <button
                  type="button" onClick={handleReset} title="Reset (R)"
                  style={{ width: 44, height: 44, borderRadius: 999, border: `1px solid ${T.line}`, background: T.paper, color: T.inkSoft, cursor: "pointer", display: "grid", placeItems: "center" }}
                >
                  <RotateCcw size={18} />
                </button>
                <button
                  type="button" onClick={() => setRunning((r) => !r)}
                  style={{
                    padding: "13px 36px", borderRadius: 999, border: "none",
                    background: T.ink, color: "#fff", fontSize: "0.9375rem",
                    fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
                    display: "inline-flex", alignItems: "center", gap: 8,
                    boxShadow: "0 4px 16px rgba(35,28,38,0.18)",
                  }}
                >
                  {running ? <><Pause size={16} /> Pause</> : <><Play size={16} /> Start Focus</>}
                </button>
                {mode !== "stopwatch" && (
                  <button
                    type="button" onClick={handlePhaseComplete} title="Skip"
                    style={{ width: 44, height: 44, borderRadius: 999, border: `1px solid ${T.line}`, background: T.paper, color: T.inkSoft, cursor: "pointer", display: "grid", placeItems: "center" }}
                  >
                    <SkipForward size={18} />
                  </button>
                )}
              </div>

              {/* Quote */}
              {settings.showQuote && (
                <p style={{ margin: "20px 0 0", fontSize: "0.8125rem", color: T.inkFaint, fontStyle: "italic", lineHeight: 1.6 }}>
                  &ldquo;{STUDY_QUOTES[quoteIdx]}&rdquo;
                </p>
              )}
            </div>

            {/* Side panel (Tasks or Music) */}
            {openPanel && (
              <div style={{ width: "100%", maxWidth: 400, flexShrink: 0 }}>
                {openPanel === "tasks" ? (
                  <FocusTasksPanel
                    theme={lightTheme}
                    tasks={tasks}
                    activeTaskId={activeTaskId}
                    onAddTask={handleAddTask}
                    onToggleTask={handleToggleTask}
                    onPinTask={(id) => setActiveTaskId((prev) => prev === id ? null : id)}
                    onDeleteTask={handleDeleteTask}
                  />
                ) : (
                  <FocusAudioPanel
                    theme={lightTheme}
                    soundscapes={soundscapes}
                    onToggleSoundscape={handleToggleSoundscape}
                    onChangeSoundscapeVolume={handleSoundscapeVolume}
                    activeMusic={activeMusic}
                    musicPlaying={musicPlaying}
                    musicVolume={musicVolume}
                    onSelectMusic={handleSelectMusic}
                    onToggleMusicPlay={handleToggleMusicPlay}
                    onChangeMusicVolume={handleMusicVolume}
                    onStopAllAudio={handleStopAllAudio}
                  />
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Modals ── */}
      {activeModal === "settings" && (
        <SettingsModal
          settings={settings}
          onUpdate={(next) => { setSettings(next); if (!running && mode !== "stopwatch") setSecondsLeft(getPhaseDuration(phase, next)); }}
          onTestAlert={(sound, vol) => focusAudio.playAlert(sound, vol)}
          onClose={() => setActiveModal(null)}
        />
      )}
      {activeModal === "themes" && (
        <ThemesModal
          activeTheme={FOCUS_THEMES.find((t) => t.id === themeId) || FOCUS_THEMES[0]}
          customBgUrl={customBgUrl}
          bgDim={bgDim}
          onSelectTheme={setThemeId}
          onChangeCustomBg={setCustomBgUrl}
          onChangeBgDim={setBgDim}
          onClose={() => setActiveModal(null)}
        />
      )}
      {activeModal === "insights" && (
        <FocusInsightsModal
          stats={stats}
          dailyHistory={dailyHistory}
          dailyGoalMinutes={90}
          onResetStats={() => { setStats({ totalMinutes: 0, sessionsCompleted: 0, tasksCompleted: 0, streakDays: 1 }); setDailyHistory({}); }}
          onClose={() => setActiveModal(null)}
        />
      )}
    </div>
  );
}
