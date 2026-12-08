"use client";

import { Volume2, VolumeX, Music, CloudRain, Coffee, Flame, Wind, Waves, Radio } from "lucide-react";
import type { SoundscapeId, MusicTrackId } from "@/lib/focusAudio";
import type { FocusTheme } from "@/lib/focusThemes";

export interface SoundscapeState {
  id: SoundscapeId;
  label: string;
  enabled: boolean;
  volume: number;
}

export const INITIAL_SOUNDSCAPES: SoundscapeState[] = [
  { id: "rain", label: "Rain", enabled: false, volume: 0.6 },
  { id: "cafe", label: "Café", enabled: false, volume: 0.5 },
  { id: "fireplace", label: "Fireplace", enabled: false, volume: 0.55 },
  { id: "wind", label: "Forest Wind", enabled: false, volume: 0.5 },
  { id: "ocean", label: "Ocean Waves", enabled: false, volume: 0.55 },
  { id: "brown", label: "Brown Noise", enabled: false, volume: 0.5 },
];

export const MUSIC_TRACKS: { id: MusicTrackId; label: string; subtitle: string }[] = [
  { id: "lofi-girl", label: "Lofi Girl — Late Night", subtitle: "Warm Rhodes 7th study beats" },
  { id: "tokyo-cafe", label: "Tokyo Rainy Café", subtitle: "Mellow electric piano & Dm9" },
  { id: "kyoto-chill", label: "Midnight Kyoto Chill", subtitle: "Dreamy pentatonic lo-fi" },
  { id: "fireplace-jazz", label: "Cozy Fireplace Jazz", subtitle: "Soft minor 9th study chords" },
  { id: "sunday-study", label: "Sunday Morning Study", subtitle: "Bright acoustic chill" },
  { id: "alpha", label: "Alpha Focus Waves", subtitle: "10Hz binaural concentration" },
  { id: "piano", label: "Ambient Piano Drift", subtitle: "Gentle solo piano notes" },
  { id: "zen", label: "Deep Space Synth Pad", subtitle: "Harmonic atmospheric calm" },
];

function SoundIcon({ id }: { id: SoundscapeId }) {
  switch (id) {
    case "rain":
      return <CloudRain className="w-4 h-4" />;
    case "cafe":
      return <Coffee className="w-4 h-4" />;
    case "fireplace":
      return <Flame className="w-4 h-4" />;
    case "wind":
      return <Wind className="w-4 h-4" />;
    case "ocean":
      return <Waves className="w-4 h-4" />;
    default:
      return <Radio className="w-4 h-4" />;
  }
}

interface FocusAudioPanelProps {
  theme: FocusTheme;
  soundscapes: SoundscapeState[];
  onToggleSoundscape: (id: SoundscapeId) => void;
  onChangeSoundscapeVolume: (id: SoundscapeId, vol: number) => void;
  activeMusic: MusicTrackId | null;
  musicPlaying: boolean;
  musicVolume: number;
  onSelectMusic: (id: MusicTrackId) => void;
  onToggleMusicPlay: () => void;
  onChangeMusicVolume: (vol: number) => void;
  onStopAllAudio: () => void;
}

export default function FocusAudioPanel({
  theme,
  soundscapes,
  onToggleSoundscape,
  onChangeSoundscapeVolume,
  activeMusic,
  musicPlaying,
  musicVolume,
  onSelectMusic,
  onToggleMusicPlay,
  onChangeMusicVolume,
  onStopAllAudio,
}: FocusAudioPanelProps) {
  const anyPlaying = musicPlaying || soundscapes.some((s) => s.enabled);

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
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Music className="w-4 h-4" style={{ color: theme.accent }} />
          <h3 className="text-sm font-semibold m-0">Music &amp; Soundscapes</h3>
        </div>
        {anyPlaying && (
          <button
            type="button"
            onClick={onStopAllAudio}
            className="text-xs px-2.5 py-1 rounded-full flex items-center gap-1 cursor-pointer border-0"
            style={{
              background: theme.isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.06)",
              color: theme.textMuted,
            }}
          >
            <VolumeX className="w-3.5 h-3.5" />
            Mute All
          </button>
        )}
      </div>

      {/* Focus Music Channels */}
      <p
        className="text-[11px] font-semibold uppercase tracking-wider mb-2"
        style={{ color: theme.textMuted }}
      >
        Focus Music
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
        {MUSIC_TRACKS.map((track) => {
          const isSelected = activeMusic === track.id && musicPlaying;
          return (
            <button
              key={track.id}
              type="button"
              onClick={() =>
                activeMusic === track.id ? onToggleMusicPlay() : onSelectMusic(track.id)
              }
              className="text-left p-2.5 rounded-xl transition-all cursor-pointer"
              style={{
                background: isSelected
                  ? theme.isDark
                    ? "rgba(91, 71, 214,0.18)"
                    : "#EEEAFB"
                  : theme.isDark
                  ? "rgba(255,255,255,0.04)"
                  : "rgba(0,0,0,0.03)",
                border: `1px solid ${
                  isSelected ? theme.accent : theme.cardBorder
                }`,
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold">{track.label}</span>
                <span
                  className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                  style={{
                    background: isSelected ? theme.accent : "transparent",
                    color: isSelected ? "#fff" : theme.textMuted,
                  }}
                >
                  {isSelected ? "Playing" : "Play"}
                </span>
              </div>
              <p className="text-[11px] m-0 mt-0.5" style={{ color: theme.textMuted }}>
                {track.subtitle}
              </p>
            </button>
          );
        })}
      </div>

      {activeMusic && (
        <div className="flex items-center gap-3 mb-5 px-1">
          <Volume2 className="w-4 h-4 shrink-0" style={{ color: theme.accent }} />
          <input
            type="range"
            min={0}
            max={1}
            step={0.02}
            value={musicVolume}
            onChange={(e) => onChangeMusicVolume(parseFloat(e.target.value))}
            aria-label="Music volume"
            className="w-full accent-[#5B47D6] cursor-pointer"
          />
          <span className="text-xs w-9 text-right" style={{ color: theme.textMuted }}>
            {Math.round(musicVolume * 100)}%
          </span>
        </div>
      )}

      {/* Layerable Soundscapes */}
      <p
        className="text-[11px] font-semibold uppercase tracking-wider mb-2"
        style={{ color: theme.textMuted }}
      >
        Layerable Soundscapes
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {soundscapes.map((s) => (
          <div
            key={s.id}
            className="p-2.5 rounded-xl flex flex-col gap-2 transition-all"
            style={{
              background: s.enabled
                ? theme.isDark
                  ? "rgba(91, 71, 214,0.14)"
                  : "#EEEAFB"
                : theme.isDark
                ? "rgba(255,255,255,0.04)"
                : "rgba(0,0,0,0.03)",
              border: `1px solid ${s.enabled ? theme.accent : theme.cardBorder}`,
            }}
          >
            <button
              type="button"
              onClick={() => onToggleSoundscape(s.id)}
              className="flex items-center justify-between w-full bg-transparent border-0 p-0 cursor-pointer"
              style={{ color: theme.textPrimary }}
            >
              <span className="flex items-center gap-2 text-xs font-medium">
                <span style={{ color: s.enabled ? theme.accent : theme.textMuted }}>
                  <SoundIcon id={s.id} />
                </span>
                {s.label}
              </span>
              <span
                className="w-2 h-2 rounded-full"
                style={{
                  background: s.enabled ? theme.accent : theme.cardBorder,
                }}
              />
            </button>
            {s.enabled && (
              <input
                type="range"
                min={0}
                max={1}
                step={0.02}
                value={s.volume}
                onChange={(e) =>
                  onChangeSoundscapeVolume(s.id, parseFloat(e.target.value))
                }
                aria-label={`${s.label} volume`}
                className="w-full accent-[#5B47D6] cursor-pointer h-1.5"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
