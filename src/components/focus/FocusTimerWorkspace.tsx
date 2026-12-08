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
  ArrowLeft,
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

export default function FocusTimerWorkspace() {
  const [mode, setMode] = useState<TimerModeId>("pomodoro");
  const [phase, setPhase] = useState<Phase>("focus");
  const [settings, setSettings] = useState<FocusSettings>(DEFAULT_SETTINGS);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [stopwatchSeconds, setStopwatchSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [cycleCount, setCycleCount] = useState(0);

  const [themeId, setThemeId] = useState("sunset-mountains");
  const [customBgUrl, setCustomBgUrl] = useState("");
  const [bgDim, setBgDim] = useState(0.38);

  const [tasks, setTasks] = useState<FocusTask[]>(DEFAULT_TASKS);
  const [activeTaskId, setActiveTaskId] = useState<string | null>("sample-1");
  const [stats, setStats] = useState<FocusStats>(DEFAULT_STATS);
  const [dailyHistory, setDailyHistory] = useState<Record<string, number>>({});

  const [soundscapes, setSoundscapes] =
    useState<SoundscapeState[]>(INITIAL_SOUNDSCAPES);
  const [activeMusic, setActiveMusic] = useState<MusicTrackId | null>(null);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicVolume, setMusicVolume] = useState(0.55);

  const [openPanel, setOpenPanel] = useState<"tasks" | "audio" | null>(null);
  const [modeDropdownOpen, setModeDropdownOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<
    "settings" | "themes" | "insights" | null
  >(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [quoteIdx, setQuoteIdx] = useState(0);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const pipCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const pipVideoRef = useRef<HTMLVideoElement | null>(null);

  const activeTheme =
    FOCUS_THEMES.find((t) => t.id === themeId) || FOCUS_THEMES[0];
  const effectiveTheme = customBgUrl
    ? {
        ...activeTheme,
        isDark: true,
        textPrimary: "#FFFCF9",
        textMuted: "#E4E4E7",
        cardBg: "rgba(18, 18, 24, 0.62)",
        cardBorder: "rgba(255,255,255,0.16)",
      }
    : activeTheme;

  // Hydrate persisted state
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("hg_focus_theme");
      const savedBg = localStorage.getItem("hg_focus_custom_bg");
      const savedSettings = localStorage.getItem("hg_focus_settings");
      const savedTasks = localStorage.getItem("hg_focus_tasks");
      const savedStats = localStorage.getItem("hg_focus_stats");
      const savedHistory = localStorage.getItem("hg_focus_history");
      if (savedTheme && FOCUS_THEMES.some((t) => t.id === savedTheme)) {
        setThemeId(savedTheme);
      }
      if (savedBg) setCustomBgUrl(savedBg);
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
    return () => {
      focusAudio.stopAll();
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("hg_focus_theme", themeId);
      localStorage.setItem("hg_focus_custom_bg", customBgUrl);
      localStorage.setItem("hg_focus_settings", JSON.stringify(settings));
      localStorage.setItem("hg_focus_tasks", JSON.stringify(tasks));
      localStorage.setItem("hg_focus_stats", JSON.stringify(stats));
      if (Object.keys(dailyHistory).length > 0) {
        localStorage.setItem("hg_focus_history", JSON.stringify(dailyHistory));
      }
    } catch {
      // ignore
    }
  }, [themeId, customBgUrl, settings, tasks, stats, dailyHistory]);

  const getPhaseDuration = useCallback(
    (p: Phase, s: FocusSettings) => {
      if (p === "focus") return s.focusMinutes * 60;
      if (p === "shortBreak") return s.shortBreakMinutes * 60;
      return s.longBreakMinutes * 60;
    },
    []
  );

  const handlePhaseComplete = useCallback(() => {
    focusAudio.playAlert(settings.alertSound, settings.alertVolume);

    if (phase === "focus") {
      const nextCycles = cycleCount + 1;
      const todayKey = new Date().toISOString().slice(0, 10);
      setCycleCount(nextCycles);
      setStats((prev) => ({
        ...prev,
        totalMinutes: prev.totalMinutes + settings.focusMinutes,
        sessionsCompleted: prev.sessionsCompleted + 1,
      }));
      setDailyHistory((prev) => ({
        ...prev,
        [todayKey]: (prev[todayKey] ?? 0) + settings.focusMinutes,
      }));
      if (activeTaskId) {
        setTasks((prev) =>
          prev.map((t) =>
            t.id === activeTaskId
              ? { ...t, completedSessions: t.completedSessions + 1 }
              : t
          )
        );
      }

      if (mode === "countdown") {
        setRunning(false);
        setSecondsLeft(settings.focusMinutes * 60);
        return;
      }

      const nextPhase: Phase =
        nextCycles % settings.longBreakInterval === 0
          ? "longBreak"
          : "shortBreak";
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
          if (prev <= 1) {
            setTimeout(() => handlePhaseComplete(), 0);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);
    return () => clearInterval(id);
  }, [running, mode, handlePhaseComplete]);

  const displayTime =
    mode === "stopwatch"
      ? formatClock(stopwatchSeconds)
      : formatClock(secondsLeft);

  useEffect(() => {
    const phaseLabel =
      mode === "stopwatch"
        ? "Stopwatch"
        : phase === "focus"
        ? "Focus"
        : phase === "shortBreak"
        ? "Short Break"
        : "Long Break";
    document.title = running
      ? `${displayTime} • ${phaseLabel} | HomeGuru Focus`
      : `Focus Studio | HomeGuru`;

    const canvas = pipCanvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "#1F1B2E";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#5B47D6";
        ctx.font = "600 18px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(phaseLabel.toUpperCase(), canvas.width / 2, 54);
        ctx.fillStyle = "#FFFCF9";
        ctx.font = "700 64px sans-serif";
        ctx.fillText(displayTime, canvas.width / 2, 132);
      }
    }
  }, [displayTime, running, phase, mode]);

  const handleModeChange = (nextMode: TimerModeId) => {
    setRunning(false);
    setMode(nextMode);
    if (nextMode === "stopwatch") {
      setStopwatchSeconds(0);
      return;
    }
    const preset = TIMER_MODES.find((m) => m.id === nextMode);
    if (preset) {
      const nextSettings: FocusSettings = {
        ...settings,
        focusMinutes: preset.focusMinutes,
        shortBreakMinutes: preset.shortBreakMinutes,
        longBreakMinutes: preset.longBreakMinutes,
      };
      setSettings(nextSettings);
      setPhase("focus");
      setSecondsLeft(preset.focusMinutes * 60);
    }
  };

  const handleSwitchPhase = (nextPhase: Phase) => {
    setRunning(false);
    setPhase(nextPhase);
    setSecondsLeft(getPhaseDuration(nextPhase, settings));
  };

  const handleReset = useCallback(() => {
    setRunning(false);
    if (mode === "stopwatch") {
      setStopwatchSeconds(0);
    } else {
      setSecondsLeft(getPhaseDuration(phase, settings));
    }
  }, [mode, phase, settings, getPhaseDuration]);

  const toggleFullscreen = useCallback(async () => {
    if (!document.fullscreenElement) {
      await rootRef.current?.requestFullscreen?.();
      setIsFullscreen(true);
    } else {
      await document.exitFullscreen?.();
      setIsFullscreen(false);
    }
  }, []);

  const togglePiP = async () => {
    try {
      const canvas = pipCanvasRef.current;
      const video = pipVideoRef.current;
      if (!canvas || !video) return;
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
        return;
      }
      const stream = canvas.captureStream(1);
      video.srcObject = stream;
      await video.play();
      await video.requestPictureInPicture();
    } catch {
      // ignore if PiP blocked
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.code === "Space") {
        e.preventDefault();
        setRunning((r) => !r);
      } else if (e.key.toLowerCase() === "r") {
        handleReset();
      } else if (e.key.toLowerCase() === "f") {
        void toggleFullscreen();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handleReset, toggleFullscreen]);

  const handleToggleSoundscape = (id: SoundscapeId) => {
    setSoundscapes((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        const nextEnabled = !s.enabled;
        focusAudio.toggleSoundscape(id, nextEnabled, s.volume);
        return { ...s, enabled: nextEnabled };
      })
    );
  };

  const handleSoundscapeVolume = (id: SoundscapeId, vol: number) => {
    focusAudio.setSoundscapeVolume(id, vol);
    setSoundscapes((prev) =>
      prev.map((s) => (s.id === id ? { ...s, volume: vol } : s))
    );
  };

  const handleSelectMusic = (id: MusicTrackId) => {
    setActiveMusic(id);
    setMusicPlaying(true);
    focusAudio.setMusic(id, true, musicVolume);
  };

  const handleToggleMusicPlay = () => {
    if (!activeMusic) return;
    const next = !musicPlaying;
    setMusicPlaying(next);
    focusAudio.setMusic(activeMusic, next, musicVolume);
  };

  const handleMusicVolume = (vol: number) => {
    setMusicVolume(vol);
    if (activeMusic && musicPlaying) {
      focusAudio.setMusic(activeMusic, true, vol);
    }
  };

  const handleStopAllAudio = () => {
    focusAudio.stopAll();
    setMusicPlaying(false);
    setSoundscapes((prev) => prev.map((s) => ({ ...s, enabled: false })));
  };

  const handleAddTask = (title: string, estSessions: number) => {
    const newTask: FocusTask = {
      id: `task-${Date.now()}`,
      title,
      estSessions,
      completedSessions: 0,
      done: false,
    };
    setTasks((prev) => [newTask, ...prev]);
    if (!activeTaskId) setActiveTaskId(newTask.id);
  };

  const handleToggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const nextDone = !t.done;
        if (nextDone) {
          setStats((s) => ({ ...s, tasksCompleted: s.tasksCompleted + 1 }));
        }
        return { ...t, done: nextDone };
      })
    );
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    if (activeTaskId === id) setActiveTaskId(null);
  };

  const activeTask = tasks.find((t) => t.id === activeTaskId);
  const totalPhaseSeconds =
    mode === "stopwatch" ? 1 : Math.max(1, getPhaseDuration(phase, settings));
  const progress =
    mode === "stopwatch"
      ? (stopwatchSeconds % 60) / 60
      : 1 - secondsLeft / totalPhaseSeconds;

  const bgImage = customBgUrl || activeTheme.imageUrl;

  return (
    <div
      ref={rootRef}
      style={{
        minHeight: "100vh",
        fontFamily: "Matter, sans-serif",
        background: bgImage
          ? `linear-gradient(rgba(8,10,14,${customBgUrl ? bgDim : 0.36}), rgba(8,10,14,${
              customBgUrl ? bgDim + 0.14 : 0.48
            })), url("${bgImage}") center/cover no-repeat`
          : effectiveTheme.background,
        color: effectiveTheme.textPrimary,
        transition: "background 0.5s ease",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <canvas ref={pipCanvasRef} width={320} height={180} className="hidden" />
      <video ref={pipVideoRef} muted playsInline className="hidden" />

      {/* Top Glass Navbar: HomeGuru Logo Left + Centered Glass Nav Bar */}
      <header className="w-full max-w-[1380px] mx-auto px-5 py-4 flex flex-wrap items-center justify-between gap-3 z-20 relative">
        {/* Left: Exact HomeGuru Logo + Side Back Arrow */}
        <a
          href="/"
          title="Back to HomeGuru"
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full no-underline shrink-0 shadow-sm"
          style={{
            background: "rgba(255, 255, 255, 0.82)",
            border: "1px solid rgba(255, 255, 255, 0.55)",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
            color: "#1F1B2E",
          }}
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <img
            src="/logo.webp"
            alt="HomeGuru"
            style={{
              height: 24,
              width: "auto",
            }}
          />
        </a>

        {/* Center: Glassmorphic Navigation Bar (Pomodoro Dropdown + All Studio Controls) */}
        <nav
          className="flex flex-wrap items-center justify-center gap-1 p-1.5 rounded-full relative mx-auto"
          style={{
            background: effectiveTheme.isDark
              ? "rgba(18, 18, 24, 0.42)"
              : "rgba(255, 255, 255, 0.45)",
            border: "1px solid rgba(255, 255, 255, 0.24)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            boxShadow: "0 8px 32px rgba(0, 0, 0, 0.14)",
          }}
        >
          {/* Pomodoro Mode Dropdown inside the same nav bar */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setModeDropdownOpen((v) => !v)}
              className="px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 border-0 cursor-pointer"
              style={{
                background: effectiveTheme.accent,
                color: "#fff",
              }}
            >
              <span>
                {TIMER_MODES.find((m) => m.id === mode)?.label || "Pomodoro"}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${
                  modeDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {modeDropdownOpen && (
              <div
                className="absolute left-0 mt-2 w-64 rounded-2xl p-1.5 shadow-2xl z-30"
                style={{
                  background: effectiveTheme.isDark
                    ? "rgba(20, 20, 26, 0.94)"
                    : "rgba(255, 255, 255, 0.96)",
                  border: `1px solid ${effectiveTheme.cardBorder}`,
                  backdropFilter: "blur(20px)",
                }}
              >
                {TIMER_MODES.map((m) => {
                  const active = mode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        handleModeChange(m.id);
                        setModeDropdownOpen(false);
                      }}
                      className="w-full text-left px-3 py-2.5 rounded-xl border-0 cursor-pointer flex items-center justify-between gap-2 transition-colors"
                      style={{
                        background: active
                          ? effectiveTheme.isDark
                            ? "rgba(91, 71, 214,0.18)"
                            : "#EEEAFB"
                          : "transparent",
                        color: effectiveTheme.textPrimary,
                      }}
                    >
                      <div>
                        <p className="text-xs font-semibold m-0">{m.label}</p>
                        <p
                          className="text-[11px] m-0 mt-0.5"
                          style={{ color: effectiveTheme.textMuted }}
                        >
                          {m.description}
                        </p>
                      </div>
                      {active && (
                        <Check
                          className="w-4 h-4 shrink-0"
                          style={{ color: effectiveTheme.accent }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() =>
              setOpenPanel((p) => (p === "tasks" ? null : "tasks"))
            }
            className="px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 border-0 cursor-pointer"
            style={{
              background:
                openPanel === "tasks" ? effectiveTheme.accent : "transparent",
              color:
                openPanel === "tasks" ? "#fff" : effectiveTheme.textPrimary,
            }}
          >
            <ListTodo className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Tasks</span>
          </button>
          <button
            type="button"
            onClick={() =>
              setOpenPanel((p) => (p === "audio" ? null : "audio"))
            }
            className="px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 border-0 cursor-pointer"
            style={{
              background:
                openPanel === "audio" ? effectiveTheme.accent : "transparent",
              color:
                openPanel === "audio" ? "#fff" : effectiveTheme.textPrimary,
            }}
          >
            <Music className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Music</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveModal("themes")}
            className="px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 border-0 cursor-pointer bg-transparent"
            style={{ color: effectiveTheme.textPrimary }}
          >
            <Palette className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Backgrounds</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveModal("insights")}
            className="px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 border-0 cursor-pointer bg-transparent"
            style={{ color: effectiveTheme.textPrimary }}
          >
            <Trophy className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Leaderboard</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveModal("settings")}
            title="Settings"
            className="p-1.5 rounded-full border-0 cursor-pointer bg-transparent"
            style={{ color: effectiveTheme.textPrimary }}
          >
            <Settings className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={togglePiP}
            title="Picture-in-Picture mini timer"
            className="p-1.5 rounded-full border-0 cursor-pointer bg-transparent"
            style={{ color: effectiveTheme.textPrimary }}
          >
            <PictureInPicture2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            title="Toggle fullscreen (F)"
            className="p-1.5 rounded-full border-0 cursor-pointer bg-transparent"
            style={{ color: effectiveTheme.textPrimary }}
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </button>
        </nav>

        {/* Right spacer on desktop to keep nav centered */}
        <div className="hidden md:block w-[120px] shrink-0" />
      </header>

      {/* Center Flocus Hero Canvas */}
      <main className="w-full max-w-[1100px] mx-auto px-5 py-4 flex-1 flex flex-col items-center justify-center z-10">
        <div
          className="w-full max-w-[580px] rounded-[36px] px-7 py-8 sm:px-12 sm:py-10 flex flex-col items-center text-center shadow-2xl"
          style={{
            background: effectiveTheme.cardBg,
            border: `1px solid ${effectiveTheme.cardBorder}`,
            backdropFilter: "blur(22px)",
          }}
        >
          {/* Phase Tabs */}
          {mode !== "stopwatch" && mode !== "countdown" && (
            <div className="flex items-center gap-2 mb-5">
              {(
                [
                  { id: "focus", label: "Focus" },
                  { id: "shortBreak", label: "Short Break" },
                  { id: "longBreak", label: "Long Break" },
                ] as { id: Phase; label: string }[]
              ).map((p) => {
                const isActive = phase === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handleSwitchPhase(p.id)}
                    className="px-4 py-1.5 rounded-full text-xs font-semibold border-0 cursor-pointer transition-all"
                    style={{
                      background: isActive
                        ? effectiveTheme.accent
                        : effectiveTheme.isDark
                        ? "rgba(255,255,255,0.08)"
                        : "rgba(0,0,0,0.05)",
                      color: isActive ? "#fff" : effectiveTheme.textMuted,
                    }}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>
          )}

          {/* Giant Flocus-Style Time Display */}
          <div
            className="text-[76px] sm:text-[104px] leading-none tabular-nums tracking-tight select-none my-2"
            style={{
              fontFamily: "'Season Mix', Georgia, serif",
              color: effectiveTheme.textPrimary,
              textShadow: effectiveTheme.isDark
                ? "0 4px 28px rgba(0,0,0,0.35)"
                : "none",
            }}
          >
            {displayTime}
          </div>

          {/* Sleek Progress Bar */}
          <div
            className="w-full max-w-[320px] h-1.5 rounded-full overflow-hidden mt-3 mb-4"
            style={{
              background: effectiveTheme.isDark
                ? "rgba(255,255,255,0.12)"
                : "rgba(0,0,0,0.08)",
            }}
          >
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${Math.max(2, Math.min(100, progress * 100))}%`,
                background: effectiveTheme.accent,
              }}
            />
          </div>

          {/* Session Tallies */}
          {settings.showTallies && mode !== "stopwatch" && (
            <div className="flex items-center gap-2 mb-4">
              {Array.from({ length: settings.longBreakInterval }).map((_, i) => {
                const filled =
                  i < cycleCount % settings.longBreakInterval ||
                  (cycleCount > 0 &&
                    cycleCount % settings.longBreakInterval === 0);
                return (
                  <span
                    key={i}
                    className="w-2.5 h-2.5 rounded-full transition-all"
                    style={{
                      background: filled
                        ? effectiveTheme.accent
                        : effectiveTheme.cardBorder,
                    }}
                  />
                );
              })}
            </div>
          )}

          {/* Pinned Active Task */}
          {activeTask && (
            <button
              type="button"
              onClick={() =>
                setOpenPanel((p) => (p === "tasks" ? null : "tasks"))
              }
              className="mb-5 px-4 py-2 rounded-full inline-flex items-center gap-2 max-w-full cursor-pointer"
              style={{
                background: effectiveTheme.isDark
                  ? "rgba(91, 71, 214,0.18)"
                  : "#EEEAFB",
                border: `1px solid ${effectiveTheme.cardBorder}`,
                color: effectiveTheme.textPrimary,
              }}
            >
              <Pin
                className="w-3.5 h-3.5 shrink-0"
                style={{ color: effectiveTheme.accent }}
              />
              <span className="text-xs font-medium truncate">
                {activeTask.title}
              </span>
            </button>
          )}

          {/* Primary Controls */}
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleReset}
              title="Reset (R)"
              className="p-3.5 rounded-full cursor-pointer border-0"
              style={{
                background: effectiveTheme.isDark
                  ? "rgba(255,255,255,0.1)"
                  : "#F4F4F5",
                color: effectiveTheme.textPrimary,
              }}
            >
              <RotateCcw className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="px-9 py-3.5 rounded-full text-white text-sm font-semibold flex items-center gap-2 cursor-pointer border-0 shadow-lg"
              style={{ background: effectiveTheme.accent }}
            >
              {running ? (
                <>
                  <Pause className="w-4 h-4" /> Pause
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" /> Start Focus
                </>
              )}
            </button>

            {mode !== "stopwatch" && (
              <button
                type="button"
                onClick={handlePhaseComplete}
                title="Skip to next phase"
                className="p-3.5 rounded-full cursor-pointer border-0"
                style={{
                  background: effectiveTheme.isDark
                    ? "rgba(255,255,255,0.1)"
                    : "#F4F4F5",
                  color: effectiveTheme.textPrimary,
                }}
              >
                <SkipForward className="w-5 h-5" />
              </button>
            )}
          </div>

          {settings.showQuote && (
            <p
              className="text-xs mt-5 mb-0 italic"
              style={{ color: effectiveTheme.textMuted }}
            >
              &ldquo;{STUDY_QUOTES[quoteIdx]}&rdquo;
            </p>
          )}
        </div>

        {/* Floating Overlay Drawer (Tasks or Music & Soundscapes) */}
        {openPanel && (
          <div className="w-full max-w-[580px] mt-4">
            {openPanel === "tasks" ? (
              <FocusTasksPanel
                theme={effectiveTheme}
                tasks={tasks}
                activeTaskId={activeTaskId}
                onAddTask={handleAddTask}
                onToggleTask={handleToggleTask}
                onPinTask={(id) =>
                  setActiveTaskId((prev) => (prev === id ? null : id))
                }
                onDeleteTask={handleDeleteTask}
              />
            ) : (
              <FocusAudioPanel
                theme={effectiveTheme}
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
      </main>

      {/* Minimal Bottom Bar (Quick Relieving Wallpapers Only) */}
      <footer className="w-full py-3.5 px-5 flex items-center justify-between gap-3 max-w-[1380px] mx-auto z-10">
        <div
          className="inline-flex items-center gap-1.5 p-1.5 rounded-full"
          style={{
            background: effectiveTheme.cardBg,
            border: `1px solid ${effectiveTheme.cardBorder}`,
            backdropFilter: "blur(16px)",
          }}
        >
          {FOCUS_THEMES.slice(0, 7).map((t) => (
            <button
              key={t.id}
              type="button"
              title={t.name}
              onClick={() => {
                setCustomBgUrl("");
                setThemeId(t.id);
              }}
              className="w-6 h-6 rounded-full cursor-pointer transition-transform hover:scale-110"
              style={{
                background: t.previewSwatch,
                border:
                  themeId === t.id && !customBgUrl
                    ? `2px solid ${effectiveTheme.accent}`
                    : "1.5px solid rgba(255,255,255,0.4)",
              }}
            />
          ))}
        </div>

        <span
          className="hidden sm:inline-block text-[11px] px-3 py-1.5 rounded-full"
          style={{
            background: effectiveTheme.cardBg,
            border: `1px solid ${effectiveTheme.cardBorder}`,
            color: effectiveTheme.textMuted,
            backdropFilter: "blur(14px)",
          }}
        >
          Space: Play/Pause • R: Reset • F: Fullscreen
        </span>
      </footer>

      {/* Modals */}
      {activeModal === "settings" && (
        <SettingsModal
          settings={settings}
          onUpdate={(next) => {
            setSettings(next);
            if (!running && mode !== "stopwatch") {
              setSecondsLeft(getPhaseDuration(phase, next));
            }
          }}
          onTestAlert={(sound, vol) => focusAudio.playAlert(sound, vol)}
          onClose={() => setActiveModal(null)}
        />
      )}
      {activeModal === "themes" && (
        <ThemesModal
          activeTheme={activeTheme}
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
          onResetStats={() => {
            setStats({
              totalMinutes: 0,
              sessionsCompleted: 0,
              tasksCompleted: 0,
              streakDays: 1,
            });
            setDailyHistory({});
          }}
          onClose={() => setActiveModal(null)}
        />
      )}
    </div>
  );
}
