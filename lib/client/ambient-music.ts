export type MusicThemeId = "shehnai" | "santoor" | "bansuri";

export const MUSIC_THEMES: Array<{
  id: MusicThemeId;
  en: string;
  hi: string;
}> = [
  { id: "shehnai", en: "Royal Mandap · Yaman", hi: "शाही मंडप · यमन" },
  { id: "santoor", en: "Shubh Vivah · Bhupali", hi: "शुभ विवाह · भूपाली" },
  { id: "bansuri", en: "Velvet Evening Pad", hi: "संध्या राग" },
];

export class AmbientWeddingPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private droneOscs: OscillatorNode[] = [];
  private melodyTimer: number | null = null;
  private step = 0;
  private theme: MusicThemeId = "shehnai";
  private running = false;

  // Auspicious Indian wedding raag phrases in Hz (warm mid-register, zero harsh highs)
  private readonly phrases: Record<MusicThemeId, number[]> = {
    shehnai: [261.63, 293.66, 329.63, 369.99, 392.0, 440.0, 392.0, 329.63],
    santoor: [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 440.0, 392.0],
    bansuri: [196.0, 261.63, 293.66, 329.63, 392.0, 329.63, 293.66, 261.63],
  };

  setTheme(theme: MusicThemeId): void {
    const changed = this.theme !== theme;
    this.theme = theme;
    this.step = 0;
    if (changed && this.running) {
      this.restartLoop();
    }
  }

  start(theme?: MusicThemeId): void {
    if (theme) this.theme = theme;
    if (typeof window === "undefined") return;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) {
      throw new Error("Web Audio API is not supported.");
    }

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }

    if (this.running) {
      this.restartLoop();
      return;
    }

    const now = this.ctx.currentTime;
    const master = this.ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.linearRampToValueAtTime(0.09, now + 2.2);

    // Warmth filter keeps everything velvety with 0 noise or harshness
    const warmthFilter = this.ctx.createBiquadFilter();
    warmthFilter.type = "lowpass";
    warmthFilter.frequency.setValueAtTime(780, now);
    warmthFilter.Q.setValueAtTime(0.5, now);

    warmthFilter.connect(master);
    master.connect(this.ctx.destination);
    this.masterGain = master;
    this.filterNode = warmthFilter;
    this.running = true;

    // Pure-sine tanpura-inspired warm pad (Sa + Pa)
    const droneFreqs = [
      { freq: 130.81, level: 0.2 },
      { freq: 196.0, level: 0.1 },
    ];

    this.droneOscs = droneFreqs.map(({ freq, level }) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(level, now);
      osc.connect(gain);
      gain.connect(warmthFilter);
      osc.start(now);
      return osc;
    });

    this.restartLoop();
  }

  private restartLoop(): void {
    if (this.melodyTimer !== null) {
      window.clearInterval(this.melodyTimer);
      this.melodyTimer = null;
    }
    this.playWeddingHarmony();
    const intervalMs = this.theme === "santoor" ? 2600 : 3200;
    this.melodyTimer = window.setInterval(() => {
      this.playWeddingHarmony();
    }, intervalMs);
  }

  private playWeddingHarmony(): void {
    if (!this.ctx || !this.filterNode || !this.running) return;
    const now = this.ctx.currentTime;
    const seq = this.phrases[this.theme];
    const freq = seq[this.step % seq.length]!;
    this.step += 1;

    // Two-voice pure-sine harmony (root + gentle fifth/octave shimmer)
    this.spawnSineVoice(freq, now, 0.14, 0.4, 3.2);
    this.spawnSineVoice(freq * 1.5, now + 0.15, 0.04, 0.45, 2.8);
  }

  private spawnSineVoice(
    freq: number,
    startTime: number,
    peakGain: number,
    attackSec: number,
    durationSec: number
  ): void {
    if (!this.ctx || !this.filterNode) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + attackSec);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec);

    osc.connect(gain);
    gain.connect(this.filterNode);

    osc.start(startTime);
    osc.stop(startTime + durationSec + 0.1);
  }

  stop(): void {
    this.running = false;
    if (this.melodyTimer !== null) {
      window.clearInterval(this.melodyTimer);
      this.melodyTimer = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.5);
    }

    const oscsToStop = this.droneOscs;
    this.droneOscs = [];
    window.setTimeout(() => {
      for (const osc of oscsToStop) {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // Already stopped
        }
      }
    }, 550);
  }

  dispose(): void {
    this.stop();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}
