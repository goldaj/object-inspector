// Original miniature score for the station counter, synthesized on the device.
const NOTE = n => 440 * 2 ** ((n - 69) / 12);
const random = (lo, hi) => lo + Math.random() * (hi - lo);
const BIRDS = [[2180,3060,2500],[1770,2500,2160],[2540,3140,2740]];

export class StationAudio {
  constructor() {
    this.enabled = false;
    this.paused = false;
    this.context = null;
    this.timer = 0;
    this.sleepTimer = 0;
    this.ambienceIndex = 0;
    this.nextCall = 0;
    this.epoch = 0;
    this.noise = null;
    this.onVisibility = () => { void this.sync(); };
    document.addEventListener('visibilitychange', this.onVisibility);
  }

  prepare() {
    if (this.context) return true;
    const Audio = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!Audio) return false;
    try {
      const ctx = this.context = new Audio();
      this.output = ctx.createGain();
      this.output.gain.value = 0;
      this.output.connect(ctx.destination);
      // One reusable, short soft-noise buffer serves both the room tone and paper.
      this.noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const data = this.noise.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      const air = ctx.createBufferSource();
      const filter = ctx.createBiquadFilter();
      const level = ctx.createGain();
      air.buffer = this.noise;
      air.loop = true;
      filter.type = 'lowpass';
      filter.frequency.value = 660;
      filter.Q.value = 0.3;
      level.gain.value = 0.03;
      air.connect(filter).connect(level).connect(this.output);
      air.start();
      return true;
    } catch {
      this.context = null;
      return false;
    }
  }

  async setEnabled(flag) {
    this.enabled = Boolean(flag);
    if (this.enabled && !this.prepare()) return;
    await this.sync();
  }

  suspend(flag) {
    this.paused = Boolean(flag);
    void this.sync();
  }

  get active() {
    return this.enabled && !this.paused && !document.hidden;
  }

  async sync() {
    const revision = ++this.epoch;
    clearTimeout(this.timer);
    clearTimeout(this.sleepTimer);
    const ctx = this.context;
    if (!ctx || ctx.state === 'closed') return;
    if (!this.active) {
      this.fade(0);
      this.sleepTimer = setTimeout(() => {
        if (revision === this.epoch && !this.active && ctx.state === 'running') {
          void ctx.suspend().catch(() => {});
        }
      }, 180);
      return;
    }
    try {
      if (ctx.state !== 'running') await ctx.resume();
    } catch { return; }
    if (revision !== this.epoch || !this.active || ctx.state !== 'running') return;
    this.fade(0.62);
    this.nextCall = ctx.currentTime + random(48, 64);
    this.scheduleAmbience(random(5000, 9500));
  }

  fade(to) {
    const { currentTime:t } = this.context;
    const gain = this.output.gain;
    if (gain.cancelAndHoldAtTime) gain.cancelAndHoldAtTime(t);
    else {
      gain.cancelScheduledValues(t);
      gain.setValueAtTime(gain.value, t);
    }
    gain.linearRampToValueAtTime(to, t + 0.12);
  }

  tone(frequency, t, duration, volume, type = 'sine', endFrequency) {
    const ctx = this.context;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, t);
    if (endFrequency) osc.frequency.exponentialRampToValueAtTime(endFrequency, t + duration * 0.8);
    const attack = Math.min(0.018, duration * 0.2);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(volume, t + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(gain).connect(this.output);
    osc.start(t);
    osc.stop(t + duration + 0.02);
    osc.onended = () => { osc.disconnect(); gain.disconnect(); };
  }

  bell(note, t, duration = 0.7, volume = 0.095) {
    const f = NOTE(note);
    this.tone(f, t, duration, volume);
    this.tone(f * 2.004, t, duration * 0.48, volume * 0.23);
    this.tone(f * 3.01, t, duration * 0.24, volume * 0.06);
  }

  paper(t) {
    const ctx = this.context;
    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    source.buffer = this.noise;
    source.playbackRate.value = random(0.85, 1.15);
    filter.type = 'bandpass';
    filter.Q.value = 0.62;
    filter.frequency.setValueAtTime(2100, t);
    filter.frequency.exponentialRampToValueAtTime(820, t + 0.19);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.10, t + 0.022);
    gain.gain.exponentialRampToValueAtTime(0.012, t + 0.073);
    gain.gain.exponentialRampToValueAtTime(0.048, t + 0.106);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
    source.connect(filter).connect(gain).connect(this.output);
    source.start(t, random(0, 1.3));
    source.stop(t + 0.22);
    source.onended = () => { source.disconnect(); filter.disconnect(); gain.disconnect(); };
  }

  cue(type) {
    if (!this.active || this.context?.state !== 'running') return;
    const t = this.context.currentTime + 0.015;
    if (type === 'paper') { this.paper(t); return; }
    if (type === 'retry') {
      this.tone(NOTE(57), t, 0.20, 0.076, 'triangle');
      this.tone(NOTE(55), t + 0.13, 0.28, 0.048);
      return;
    }
    const score = {
      start: [[62,0], [69,0.15], [74,0.42]],
      correct: [[69,0], [74,0.11], [78,0.24]],
      complete: [[62,0], [66,0.18], [69,0.37], [76,0.65], [74,0.98]]
    }[type];
    if (!score) return;
    for (const [note, delay] of score) this.bell(note, t + delay, type === 'complete' ? 1.15 : 0.66);
  }

  bird(t) {
    const [start, peak, tail] = BIRDS[Math.floor(Math.random() * BIRDS.length)];
    this.tone(start, t, 0.09, 0.012, 'sine', peak);
    this.tone(peak * 0.95, t + 0.13, 0.13, 0.011, 'sine', tail);
    if (Math.random() > 0.5) this.tone(start * 1.08, t + 0.42, 0.10, 0.007, 'sine', peak * 0.99);
  }

  scheduleAmbience(delay) {
    this.timer = setTimeout(() => {
      if (!this.active || this.context?.state !== 'running') return;
      const t = this.context.currentTime + 0.04;
      if (t >= this.nextCall) {
        // The platform announcement chime carries faintly through the open window.
        [[69,0], [66,0.4], [62,0.8], [64,1.4]].forEach(([n,d]) => this.bell(n, t+d, 1.25, 0.044));
        this.nextCall = t + random(63, 89);
      } else if (this.ambienceIndex % 3 === 2) {
        const notes = [[62,66,69],[64,69,73],[66,69,74]][Math.floor(this.ambienceIndex/3)%3];
        notes.forEach((note,i) => this.bell(note, t+i*0.67, 1.6, 0.030));
      } else {
        this.bird(t);
      }
      this.ambienceIndex++;
      this.scheduleAmbience(random(11000, 18000));
    }, delay);
  }
}
