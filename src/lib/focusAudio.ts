export type SoundscapeId =
  | "rain"
  | "cafe"
  | "fireplace"
  | "wind"
  | "ocean"
  | "brown";

export type MusicTrackId =
  | "lofi-girl"
  | "tokyo-cafe"
  | "kyoto-chill"
  | "fireplace-jazz"
  | "sunday-study"
  | "alpha"
  | "piano"
  | "zen";

export type AlertSoundId = "chime" | "bell" | "gong" | "pulse";

interface ActiveNodeGroup {
  stop: () => void;
  setVolume: (vol: number) => void;
}

class FocusAudioEngine {
  private ctx: AudioContext | null = null;
  private soundscapes = new Map<SoundscapeId, ActiveNodeGroup>();
  private musicNode: ActiveNodeGroup | null = null;
  private currentMusicId: MusicTrackId | null = null;

  private getContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private createNoiseBuffer(
    ctx: AudioContext,
    type: "white" | "pink" | "brown",
    seconds = 4
  ): AudioBuffer {
    const length = ctx.sampleRate * seconds;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    if (type === "white") {
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
    } else if (type === "pink") {
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.08;
        b6 = white * 0.115926;
      }
    } else {
      let lastOut = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i];
        data[i] *= 2.8;
      }
    }
    return buffer;
  }

  public toggleSoundscape(
    id: SoundscapeId,
    enabled: boolean,
    volume: number
  ): void {
    if (!enabled) {
      const existing = this.soundscapes.get(id);
      if (existing) {
        existing.stop();
        this.soundscapes.delete(id);
      }
      return;
    }

    const existing = this.soundscapes.get(id);
    if (existing) {
      existing.setVolume(volume);
      return;
    }

    const ctx = this.getContext();
    if (!ctx) return;

    const gain = ctx.createGain();
    gain.gain.value = Math.max(0, Math.min(1, volume)) * 0.45;
    gain.connect(ctx.destination);

    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();

    if (id === "rain") {
      source.buffer = this.createNoiseBuffer(ctx, "pink");
      filter.type = "bandpass";
      filter.frequency.value = 1100;
      filter.Q.value = 0.6;
    } else if (id === "cafe") {
      source.buffer = this.createNoiseBuffer(ctx, "pink");
      filter.type = "lowpass";
      filter.frequency.value = 520;
    } else if (id === "fireplace") {
      source.buffer = this.createNoiseBuffer(ctx, "brown");
      filter.type = "bandpass";
      filter.frequency.value = 340;
      filter.Q.value = 0.9;
    } else if (id === "wind") {
      source.buffer = this.createNoiseBuffer(ctx, "pink");
      filter.type = "bandpass";
      filter.frequency.value = 440;
      filter.Q.value = 1.8;
    } else if (id === "ocean") {
      source.buffer = this.createNoiseBuffer(ctx, "brown");
      filter.type = "lowpass";
      filter.frequency.value = 380;
    } else {
      source.buffer = this.createNoiseBuffer(ctx, "brown");
      filter.type = "lowpass";
      filter.frequency.value = 260;
    }

    source.loop = true;
    source.connect(filter);
    filter.connect(gain);
    source.start();

    let lfo: OscillatorNode | null = null;
    if (id === "ocean" || id === "wind") {
      lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = id === "ocean" ? 0.12 : 0.18;
      lfoGain.gain.value = id === "ocean" ? 0.18 : 160;
      lfo.connect(lfoGain);
      if (id === "ocean") {
        lfoGain.connect(gain.gain);
      } else {
        lfoGain.connect(filter.frequency);
      }
      lfo.start();
    }

    this.soundscapes.set(id, {
      stop: () => {
        try {
          source.stop();
          lfo?.stop();
          source.disconnect();
          filter.disconnect();
          gain.disconnect();
        } catch {
          // ignore
        }
      },
      setVolume: (v: number) => {
        gain.gain.setTargetAtTime(
          Math.max(0, Math.min(1, v)) * 0.45,
          ctx.currentTime,
          0.08
        );
      },
    });
  }

  public setSoundscapeVolume(id: SoundscapeId, volume: number): void {
    this.soundscapes.get(id)?.setVolume(volume);
  }

  public setMusic(
    trackId: MusicTrackId | null,
    playing: boolean,
    volume: number
  ): void {
    if (!playing || !trackId) {
      this.musicNode?.stop();
      this.musicNode = null;
      this.currentMusicId = null;
      return;
    }

    if (this.currentMusicId === trackId && this.musicNode) {
      this.musicNode.setVolume(volume);
      return;
    }

    this.musicNode?.stop();
    this.musicNode = null;

    const ctx = this.getContext();
    if (!ctx) return;

    const masterGain = ctx.createGain();
    masterGain.gain.value = Math.max(0, Math.min(1, volume)) * 0.28;
    masterGain.connect(ctx.destination);

    const oscillators: OscillatorNode[] = [];
    let intervalId: ReturnType<typeof setInterval> | null = null;

    if (trackId === "alpha") {
      // Soft binaural alpha wave (200Hz & 210Hz) + warm 100Hz sub
      const freqs = [100, 200, 210];
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = f;
        g.gain.value = idx === 0 ? 0.25 : 0.18;
        osc.connect(g);
        g.connect(masterGain);
        osc.start();
        oscillators.push(osc);
      });
    } else if (trackId === "zen") {
      // Warm harmonic drone pad
      [146.83, 220, 293.66, 369.99].forEach((f) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.value = f;
        g.gain.value = 0.12;
        osc.connect(g);
        g.connect(masterGain);
        osc.start();
        oscillators.push(osc);
      });
    } else {
      // Popular Lo-Fi & Ambient Piano progressions
      const chordMap: Record<string, number[][]> = {
        "lofi-girl": [
          [261.63, 329.63, 392.0, 493.88], // Cmaj7
          [220.0, 261.63, 329.63, 392.0], // Am7
          [174.61, 220.0, 261.63, 329.63], // Fmaj7
          [196.0, 246.94, 293.66, 349.23], // G7
        ],
        "tokyo-cafe": [
          [293.66, 349.23, 440.0, 523.25], // Dm9
          [196.0, 246.94, 293.66, 392.0], // G13
          [261.63, 329.63, 392.0, 493.88], // Cmaj7
          [220.0, 261.63, 329.63, 440.0], // Am7
        ],
        "kyoto-chill": [
          [220.0, 293.66, 329.63, 440.0],
          [196.0, 246.94, 293.66, 392.0],
          [174.61, 220.0, 261.63, 349.23],
          [164.81, 246.94, 329.63, 392.0],
        ],
        "fireplace-jazz": [
          [246.94, 293.66, 369.99, 440.0], // Bm7
          [164.81, 246.94, 293.66, 392.0], // Em7
          [220.0, 277.18, 329.63, 392.0], // A7
          [146.83, 220.0, 293.66, 369.99], // Dmaj7
        ],
        "sunday-study": [
          [174.61, 220.0, 261.63, 329.63], // Fmaj7
          [196.0, 246.94, 293.66, 392.0], // G6
          [164.81, 246.94, 293.66, 392.0], // Em7
          [220.0, 261.63, 329.63, 493.88], // Am9
        ],
        piano: [
          [293.66, 440.0],
          [329.63, 493.88],
          [392.0, 587.33],
          [369.99, 554.37],
        ],
      };
      const chords = chordMap[trackId] || chordMap["lofi-girl"];
      const isPiano = trackId === "piano";

      let step = 0;
      const playStep = () => {
        const chord = chords[step % chords.length];
        step++;
        const now = ctx.currentTime;
        chord.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const env = ctx.createGain();
          const filter = ctx.createBiquadFilter();
          osc.type = isPiano ? "sine" : "triangle";
          osc.frequency.value = freq;
          filter.type = "lowpass";
          filter.frequency.value = isPiano ? 1600 : 880;

          const start = now + idx * (isPiano ? 0.25 : 0.045);
          env.gain.setValueAtTime(0.0001, start);
          env.gain.exponentialRampToValueAtTime(0.15, start + 0.12);
          env.gain.exponentialRampToValueAtTime(0.0001, start + 2.6);

          osc.connect(filter);
          filter.connect(env);
          env.connect(masterGain);
          osc.start(start);
          osc.stop(start + 2.7);
        });
      };

      playStep();
      intervalId = setInterval(playStep, trackId === "kyoto-chill" ? 3100 : 2700);
    }

    this.currentMusicId = trackId;
    this.musicNode = {
      stop: () => {
        if (intervalId) clearInterval(intervalId);
        oscillators.forEach((o) => {
          try {
            o.stop();
            o.disconnect();
          } catch {
            // ignore
          }
        });
        try {
          masterGain.disconnect();
        } catch {
          // ignore
        }
      },
      setVolume: (v: number) => {
        masterGain.gain.setTargetAtTime(
          Math.max(0, Math.min(1, v)) * 0.28,
          ctx.currentTime,
          0.08
        );
      },
    };
  }

  public playAlert(sound: AlertSoundId, volume = 0.7): void {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.value = Math.max(0, Math.min(1, volume)) * 0.5;
    master.connect(ctx.destination);

    const notes =
      sound === "chime"
        ? [523.25, 659.25, 783.99, 1046.5]
        : sound === "bell"
        ? [880, 1318.5]
        : sound === "gong"
        ? [196, 293.66, 392]
        : [440, 440];

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = sound === "gong" ? "triangle" : "sine";
      osc.frequency.value = freq;
      const start = now + idx * (sound === "pulse" ? 0.25 : 0.12);
      const dur = sound === "gong" ? 2.2 : 1.1;

      env.gain.setValueAtTime(0.0001, start);
      env.gain.exponentialRampToValueAtTime(0.35, start + 0.03);
      env.gain.exponentialRampToValueAtTime(0.0001, start + dur);

      osc.connect(env);
      env.connect(master);
      osc.start(start);
      osc.stop(start + dur + 0.05);
    });
  }

  public stopAll(): void {
    this.soundscapes.forEach((node) => node.stop());
    this.soundscapes.clear();
    this.musicNode?.stop();
    this.musicNode = null;
    this.currentMusicId = null;
  }
}

export const focusAudio = new FocusAudioEngine();
