/**
 * Procedural Web Audio API Sound Engine
 * Zero external audio assets. Disabled by default until toggled by user.
 */

class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = false;

  setEnabled(value: boolean) {
    this.enabled = value;
    if (value && typeof window !== "undefined") {
      this.ensureContext();
    }
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private tone(
    freq: number,
    duration: number,
    type: OscillatorType = "sine",
    gainPeak = 0.06,
    delay = 0,
    endFreq?: number
  ) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  /** Crisp UI tick */
  tick() {
    this.tone(760, 0.045, "triangle", 0.03, 0, 520);
  }

  /** Genshin-inspired soft pentatonic chime */
  chime() {
    this.tone(587.33, 0.22, "sine", 0.045, 0);
    this.tone(880, 0.28, "sine", 0.035, 0.06);
  }

  /** Relic discovered harmonic */
  relic() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.tone(n, 0.32, "triangle", 0.045, idx * 0.075);
    });
  }

  /** Achievement unlocked fanfare */
  achievement() {
    const notes = [440, 554.37, 659.25, 880];
    notes.forEach((n, idx) => {
      this.tone(n, 0.36, "sine", 0.055, idx * 0.085);
      this.tone(n * 1.5, 0.26, "triangle", 0.02, idx * 0.085 + 0.02);
    });
  }

  /** Minecraft-inspired block break crunch */
  blockBreak() {
    this.tone(180, 0.09, "square", 0.045, 0, 75);
    this.tone(110, 0.12, "sawtooth", 0.025, 0.02, 50);
  }

  /** Minecraft-inspired block place thud */
  blockPlace() {
    this.tone(240, 0.075, "triangle", 0.055, 0, 140);
  }

  /** Cyberpunk terminal key click */
  key() {
    this.tone(920, 0.025, "square", 0.018, 0, 620);
  }

  /** Evangelion alert / breach signal */
  alert() {
    this.tone(620, 0.12, "sawtooth", 0.04, 0, 580);
    this.tone(620, 0.14, "sawtooth", 0.04, 0.15, 580);
  }

  /** Success verification pulse */
  success() {
    this.tone(523.25, 0.15, "triangle", 0.05, 0);
    this.tone(783.99, 0.22, "triangle", 0.05, 0.09);
  }

  /** Error buzz */
  error() {
    this.tone(190, 0.16, "sawtooth", 0.04, 0, 130);
  }
}

export const soundEngine = new SoundEngine();
