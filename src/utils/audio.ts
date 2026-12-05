// Background wedding song playback from /Music plus subtle Web Audio UI chimes
// Never autoplays before user interaction and degrades gracefully if blocked.

import weddingSongUrl from '../../Music/Drums_in_the_Courtyard.mp3';

type AudioCtx = AudioContext;

class FairytaleAudioEngine {
  private ctx: AudioCtx | null = null;
  private enabled = false;
  private masterGain: GainNode | null = null;
  private songAudio: HTMLAudioElement | null = null;

  private ensureSongAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') return null;
    if (!this.songAudio) {
      const audio = new Audio(weddingSongUrl);
      audio.loop = true;
      audio.preload = 'auto';
      audio.volume = 0.72;
      this.songAudio = audio;
    }
    return this.songAudio;
  }

  private ensureContext(): AudioCtx | null {
    if (typeof window === 'undefined') return null;
    try {
      if (!this.ctx) {
        const Ctor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!Ctor) return null;
        this.ctx = new Ctor();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.14;
        this.masterGain.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  public isAvailable(): boolean {
    if (typeof window === 'undefined') return false;
    return Boolean(
      typeof Audio !== 'undefined' ||
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    );
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(next: boolean): boolean {
    this.enabled = next;
    if (next) {
      const song = this.ensureSongAudio();
      if (!song) {
        this.enabled = false;
        return false;
      }
      try {
        const playPromise = song.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          void playPromise.catch(() => {
            // Gracefully handle browser autoplay restriction
          });
        }
      } catch {
        this.enabled = false;
        return false;
      }
      return true;
    } else {
      if (this.songAudio) {
        this.songAudio.pause();
      }
      return false;
    }
  }

  private playTone(
    freq: number,
    duration: number,
    volume: number,
    type: OscillatorType = 'sine',
    delay = 0
  ) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    try {
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      overtone.type = 'triangle';
      overtone.frequency.setValueAtTime(freq * 2, now);

      const overtoneGain = ctx.createGain();
      overtoneGain.gain.setValueAtTime(volume * 0.14, now);
      overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.65);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      overtone.connect(overtoneGain);
      overtoneGain.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + duration + 0.05);
      overtone.stop(now + duration + 0.05);
    } catch {
      // Silently ignore audio errors
    }
  }

  public playChime() {
    this.playTone(783.99, 0.9, 0.2, 'sine', 0);
    this.playTone(1046.5, 1.1, 0.18, 'sine', 0.09);
  }

  public playSparkle() {
    const notes = [880, 1046.5, 1318.5, 1567.98];
    notes.forEach((n, i) => this.playTone(n, 0.7, 0.14, 'sine', i * 0.065));
  }

  public playPortalOpen() {
    const chord = [392.0, 523.25, 659.25, 783.99, 1046.5, 1318.5];
    chord.forEach((n, i) => this.playTone(n, 2.0, 0.16, 'sine', i * 0.1));
  }

  public playPageTurn() {
    this.playTone(587.33, 0.35, 0.11, 'triangle', 0);
    this.playTone(659.25, 0.4, 0.09, 'sine', 0.05);
  }

  public playCelebration() {
    const fanfare = [523.25, 659.25, 783.99, 1046.5, 987.77, 1318.5, 1567.98];
    fanfare.forEach((n, i) => this.playTone(n, 1.4, 0.18, 'sine', i * 0.09));
  }

  public destroy() {
    if (this.songAudio) {
      this.songAudio.pause();
      this.songAudio.src = '';
      this.songAudio = null;
    }
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}

export const audioEngine = new FairytaleAudioEngine();

