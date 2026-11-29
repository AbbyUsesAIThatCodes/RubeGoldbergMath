// Tiny synthesized sound effects (no audio files needed).
export class Sound {
  constructor() { this.muted = false; this.ctx = null; }
  ensure() {
    if (this.muted) return null;
    if (!this.ctx) { try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  }
  tone({ freq = 440, to = null, dur = 0.12, type = 'sine', vol = 0.12, delay = 0 }) {
    const ctx = this.ensure(); if (!ctx) return;
    const t = ctx.currentTime + delay;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + dur + 0.02);
  }
  play(name) {
    switch (name) {
      case 'click': return this.tone({ freq: 660, dur: 0.05, type: 'triangle', vol: 0.06 });
      case 'test': return this.tone({ freq: 392, to: 523, dur: 0.15, type: 'triangle' });
      case 'bonk': return this.tone({ freq: 180, to: 70, dur: 0.25, type: 'square', vol: 0.08 });
      case 'clank': return this.tone({ freq: 140, to: 120, dur: 0.12, type: 'sawtooth', vol: 0.05 });
      case 'success': [523, 659, 784].forEach((f, i) => this.tone({ freq: f, dur: 0.18, type: 'triangle', delay: i * 0.1 })); return;
      case 'fanfare': [523, 659, 784, 1047].forEach((f, i) => this.tone({ freq: f, dur: 0.25, type: 'triangle', delay: i * 0.12, vol: 0.14 })); return;
      case 'fail': return this.tone({ freq: 330, to: 165, dur: 0.45, type: 'sawtooth', vol: 0.06 });
      case 'cluck': [0, 0.12].forEach((d) => this.tone({ freq: 900, to: 500, dur: 0.07, type: 'square', vol: 0.05, delay: d })); return;
      case 'hum': return this.tone({ freq: 220, to: 260, dur: 0.4, type: 'sine', vol: 0.1 });
      case 'tock': return this.tone({ freq: 1200, to: 900, dur: 0.04, type: 'triangle', vol: 0.08 });
      default: return undefined;
    }
  }
}
