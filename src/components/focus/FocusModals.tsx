"use client";

import { X, Volume2, Flame, Clock, CheckCircle2, Palette } from "lucide-react";
import type { AlertSoundId } from "@/lib/focusAudio";
import { FOCUS_THEMES, type FocusTheme } from "@/lib/focusThemes";

export interface FocusSettings {
  focusMinutes: number;
  shortBreakMinutes: number;
  longBreakMinutes: number;
  longBreakInterval: number;
  autoStartBreaks: boolean;
  autoStartFocus: boolean;
  showQuote: boolean;
  showTallies: boolean;
  alertSound: AlertSoundId;
  alertVolume: number;
}

export interface FocusStats {
  totalMinutes: number;
  sessionsCompleted: number;
  tasksCompleted: number;
  streakDays: number;
}

interface ModalShellProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

function ModalShell({ title, onClose, children }: ModalShellProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(6px)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-3xl p-6 bg-white text-[#231c26] shadow-2xl border border-[#e4e1dd] max-h-[88vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <h2
            className="text-xl m-0 font-normal"
            style={{ fontFamily: "'Season Mix', Georgia, serif" }}
          >
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-full bg-[#F4F4F5] border-0 cursor-pointer text-[#5d5562]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function SettingsModal({
  settings,
  onUpdate,
  onTestAlert,
  onClose,
}: {
  settings: FocusSettings;
  onUpdate: (next: FocusSettings) => void;
  onTestAlert: (sound: AlertSoundId, vol: number) => void;
  onClose: () => void;
}) {
  return (
    <ModalShell title="Timer Settings" onClose={onClose}>
      <div className="flex flex-col gap-5 text-sm">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#8c8591] mb-2.5">
            Durations (minutes)
          </p>
          <div className="grid grid-cols-3 gap-3">
            {[
              { key: "focusMinutes" as const, label: "Focus" },
              { key: "shortBreakMinutes" as const, label: "Short Break" },
              { key: "longBreakMinutes" as const, label: "Long Break" },
            ].map((item) => (
              <label key={item.key} className="flex flex-col gap-1 text-xs text-[#5d5562]">
                {item.label}
                <input
                  type="number"
                  min={1}
                  max={180}
                  value={settings[item.key]}
                  onChange={(e) =>
                    onUpdate({
                      ...settings,
                      [item.key]: Math.max(1, Number(e.target.value) || 1),
                    })
                  }
                  className="px-3 py-2 rounded-xl border border-[#e4e1dd] text-sm font-medium text-[#231c26]"
                />
              </label>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <label className="flex flex-col gap-1 text-xs text-[#5d5562]">
            Long Break Every (sessions)
            <input
              type="number"
              min={2}
              max={10}
              value={settings.longBreakInterval}
              onChange={(e) =>
                onUpdate({
                  ...settings,
                  longBreakInterval: Math.max(2, Number(e.target.value) || 4),
                })
              }
              className="px-3 py-2 rounded-xl border border-[#e4e1dd] text-sm font-medium text-[#231c26]"
            />
          </label>
          <div className="flex flex-col gap-1 text-xs text-[#5d5562]">
            Alert Sound
            <div className="flex gap-1.5">
              <select
                value={settings.alertSound}
                onChange={(e) =>
                  onUpdate({
                    ...settings,
                    alertSound: e.target.value as AlertSoundId,
                  })
                }
                className="flex-1 px-3 py-2 rounded-xl border border-[#e4e1dd] text-sm bg-white"
              >
                <option value="chime">Soft Chime</option>
                <option value="bell">Crystal Bell</option>
                <option value="gong">Zen Gong</option>
                <option value="pulse">Gentle Pulse</option>
              </select>
              <button
                type="button"
                onClick={() => onTestAlert(settings.alertSound, settings.alertVolume)}
                title="Test alert sound"
                className="px-2.5 rounded-xl border border-[#e4e1dd] bg-[#fdf1d8] text-[#231c26] cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <label className="flex items-center gap-3 text-xs text-[#5d5562]">
          Alert Volume
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={settings.alertVolume}
            onChange={(e) =>
              onUpdate({ ...settings, alertVolume: parseFloat(e.target.value) })
            }
            className="flex-1 accent-[#231c26]"
          />
          <span className="w-8 text-right">{Math.round(settings.alertVolume * 100)}%</span>
        </label>

        <div className="flex flex-col gap-2.5 pt-2 border-t border-[#F1F5F9]">
          {[
            { key: "autoStartBreaks" as const, label: "Auto-start Breaks" },
            { key: "autoStartFocus" as const, label: "Auto-start Focus after Break" },
            { key: "showQuote" as const, label: "Show Motivational Study Quote" },
            { key: "showTallies" as const, label: "Show Session Tallies" },
          ].map((toggle) => (
            <label
              key={toggle.key}
              className="flex items-center justify-between cursor-pointer text-sm text-[#334155]"
            >
              <span>{toggle.label}</span>
              <input
                type="checkbox"
                checked={settings[toggle.key]}
                onChange={(e) =>
                  onUpdate({ ...settings, [toggle.key]: e.target.checked })
                }
                className="w-4 h-4 accent-[#231c26] cursor-pointer"
              />
            </label>
          ))}
        </div>
      </div>
    </ModalShell>
  );
}

export function ThemesModal({
  activeTheme,
  customBgUrl,
  bgDim,
  onSelectTheme,
  onChangeCustomBg,
  onChangeBgDim,
  onClose,
}: {
  activeTheme: FocusTheme;
  customBgUrl: string;
  bgDim: number;
  onSelectTheme: (id: string) => void;
  onChangeCustomBg: (url: string) => void;
  onChangeBgDim: (dim: number) => void;
  onClose: () => void;
}) {
  return (
    <ModalShell title="Themes & Backgrounds" onClose={onClose}>
      <div className="flex flex-col gap-5">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {FOCUS_THEMES.map((t) => {
            const selected = t.id === activeTheme.id && !customBgUrl;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  onChangeCustomBg("");
                  onSelectTheme(t.id);
                }}
                className="p-2.5 rounded-2xl text-left cursor-pointer transition-all bg-white"
                style={{
                  border: selected ? "2px solid #231c26" : "1px solid #e4e1dd",
                }}
              >
                <div
                  className="w-full h-14 rounded-xl mb-2"
                  style={{ background: t.previewSwatch }}
                />
                <p className="text-xs font-semibold text-[#231c26] m-0">{t.name}</p>
              </button>
            );
          })}
        </div>

        <div className="pt-3 border-t border-[#F1F5F9]">
          <div className="flex items-center gap-2 mb-2">
            <Palette className="w-4 h-4 text-[#231c26]" />
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5d5562] m-0">
              Custom Image Background URL
            </p>
          </div>
          <div className="flex gap-2">
            <input
              type="url"
              value={customBgUrl}
              onChange={(e) => onChangeCustomBg(e.target.value)}
              placeholder="https://images.unsplash.com/..."
              className="flex-1 px-3 py-2 rounded-xl border border-[#e4e1dd] text-xs outline-none"
            />
            {customBgUrl && (
              <button
                type="button"
                onClick={() => onChangeCustomBg("")}
                className="px-3 py-2 rounded-xl bg-[#F4F4F5] border-0 text-xs font-medium cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
          {customBgUrl && (
            <label className="flex items-center gap-3 text-xs text-[#5d5562] mt-3">
              Background Overlay Dim
              <input
                type="range"
                min={0.1}
                max={0.85}
                step={0.05}
                value={bgDim}
                onChange={(e) => onChangeBgDim(parseFloat(e.target.value))}
                className="flex-1 accent-[#231c26]"
              />
              <span>{Math.round(bgDim * 100)}%</span>
            </label>
          )}
        </div>
      </div>
    </ModalShell>
  );
}

export function StatsModal({
  stats,
  onResetStats,
  onClose,
}: {
  stats: FocusStats;
  onResetStats: () => void;
  onClose: () => void;
}) {
  return (
    <ModalShell title="Focus Insights" onClose={onClose}>
      <div className="grid grid-cols-2 gap-3 mb-5">
        {[
          {
            icon: <Clock className="w-4 h-4 text-[#231c26]" />,
            value: `${stats.totalMinutes} min`,
            label: "Total Focus Time",
          },
          {
            icon: <Flame className="w-4 h-4 text-[#231c26]" />,
            value: `${stats.sessionsCompleted}`,
            label: "Sessions Completed",
          },
          {
            icon: <CheckCircle2 className="w-4 h-4 text-[#059669]" />,
            value: `${stats.tasksCompleted}`,
            label: "Tasks Checked Off",
          },
          {
            icon: <Flame className="w-4 h-4 text-[#231c26]" />,
            value: `${stats.streakDays} day${stats.streakDays === 1 ? "" : "s"}`,
            label: "Active Streak",
          },
        ].map((card) => (
          <div
            key={card.label}
            className="p-4 rounded-2xl bg-[#ffffff] border border-[#e4e1dd]"
          >
            <div className="mb-2">{card.icon}</div>
            <p
              className="text-2xl m-0 text-[#231c26]"
              style={{ fontFamily: "'Season Mix', Georgia, serif" }}
            >
              {card.value}
            </p>
            <p className="text-xs text-[#5d5562] m-0 mt-0.5">{card.label}</p>
          </div>
        ))}
      </div>
      <div className="flex justify-between items-center pt-3 border-t border-[#F1F5F9]">
        <p className="text-xs text-[#8c8591] m-0">
          Stats are saved locally in your browser.
        </p>
        <button
          type="button"
          onClick={onResetStats}
          className="text-xs text-[#EF4444] bg-transparent border-0 cursor-pointer font-medium"
        >
          Reset Stats
        </button>
      </div>
    </ModalShell>
  );
}
