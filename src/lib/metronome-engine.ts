"use client";

export type ClickSound = "click" | "beep" | "wood";

const LOOKAHEAD_MS = 25;
const SCHEDULE_AHEAD_SEC = 0.1;

export interface MetronomeConfig {
  getBpm: () => number;
  getBeatsPerBar: () => number;
  getAccentFirst: () => boolean;
  getSound: () => ClickSound;
  onBeat: (beatIndex: number, time: number) => void;
}

export class MetronomeEngine {
  private ctx: AudioContext;
  private nextNoteTime = 0;
  private currentBeat = 0;
  private timerId: ReturnType<typeof setInterval> | null = null;
  private config: MetronomeConfig;

  constructor(ctx: AudioContext, config: MetronomeConfig) {
    this.ctx = ctx;
    this.config = config;
  }

  private scheduleClick(beatIndex: number, time: number) {
    const accent = beatIndex === 0 && this.config.getAccentFirst();
    const sound = this.config.getSound();
    const ctx = this.ctx;

    if (sound === "wood") {
      const bufferSize = ctx.sampleRate * 0.05;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize / 6));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = accent ? 1400 : 900;
      filter.Q.value = 6;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(accent ? 1 : 0.6, time);
      noise.connect(filter).connect(gain).connect(ctx.destination);
      noise.start(time);
      noise.stop(time + 0.05);
      return;
    }

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = sound === "beep" ? "sine" : "square";
    osc.frequency.value = accent ? 1500 : sound === "beep" ? 900 : 1000;
    const duration = sound === "beep" ? 0.08 : 0.035;
    gain.gain.setValueAtTime(accent ? 0.9 : 0.5, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
    osc.connect(gain).connect(ctx.destination);
    osc.start(time);
    osc.stop(time + duration);
  }

  private advanceNote() {
    const bpm = this.config.getBpm();
    const secondsPerBeat = 60 / bpm;
    this.nextNoteTime += secondsPerBeat;
    this.currentBeat = (this.currentBeat + 1) % this.config.getBeatsPerBar();
  }

  private scheduler = () => {
    while (this.nextNoteTime < this.ctx.currentTime + SCHEDULE_AHEAD_SEC) {
      this.scheduleClick(this.currentBeat, this.nextNoteTime);
      this.config.onBeat(this.currentBeat, this.nextNoteTime);
      this.advanceNote();
    }
  };

  start() {
    if (this.timerId !== null) return;
    this.currentBeat = 0;
    this.nextNoteTime = this.ctx.currentTime + 0.05;
    this.scheduler();
    this.timerId = setInterval(this.scheduler, LOOKAHEAD_MS);
  }

  stop() {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  get isRunning() {
    return this.timerId !== null;
  }
}
