// Pure Web Audio API 8-bit Chiptune SFX Synthesizer (zero external assets)
(function () {
  class RetroAudio {
    constructor() {
      this.ctx = null;
      this.enabled = true;
    }

    init() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    }

    toggle() {
      this.enabled = !this.enabled;
      return this.enabled;
    }

    playTone({ type = 'square', startFreq = 440, endFreq = 440, duration = 0.08, gain = 0.09, delay = 0 }) {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(Math.max(20, startFreq), now);
      if (endFreq !== startFreq) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
      }

      g.gain.setValueAtTime(gain, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + duration);

      osc.connect(g);
      g.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + duration + 0.01);
    }

    playNoise({ duration = 0.12, gain = 0.1, delay = 0 }) {
      if (!this.enabled) return;
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime + delay;
      const bufferSize = Math.floor(this.ctx.sampleRate * duration);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        // Stepped 8-bit crunchy noise
        if (i % 3 === 0) {
          data[i] = Math.random() * 2 - 1;
        } else {
          data[i] = data[i - 1] || 0;
        }
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(gain, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + duration);

      noise.connect(g);
      g.connect(this.ctx.destination);
      noise.start(now);
    }

    shoot(tier = 1) {
      const base = 620 + Math.min(tier, 5) * 45;
      this.playTone({ type: 'square', startFreq: base, endFreq: 190, duration: 0.06, gain: 0.055 });
    }

    hitBoss(isCrit = false) {
      if (isCrit) {
        this.playTone({ type: 'square', startFreq: 880, endFreq: 420, duration: 0.07, gain: 0.08 });
        this.playTone({ type: 'triangle', startFreq: 1200, endFreq: 660, duration: 0.06, gain: 0.06, delay: 0.02 });
      } else {
        this.playTone({ type: 'square', startFreq: 260, endFreq: 120, duration: 0.05, gain: 0.06 });
      }
    }

    armorClink() {
      this.playTone({ type: 'triangle', startFreq: 1350, endFreq: 980, duration: 0.045, gain: 0.05 });
    }

    dash() {
      this.playTone({ type: 'sawtooth', startFreq: 220, endFreq: 640, duration: 0.09, gain: 0.065 });
    }

    playerHit() {
      this.playNoise({ duration: 0.16, gain: 0.13 });
      this.playTone({ type: 'sawtooth', startFreq: 180, endFreq: 55, duration: 0.18, gain: 0.1 });
    }

    ult() {
      this.playTone({ type: 'square', startFreq: 220, endFreq: 980, duration: 0.18, gain: 0.1 });
      this.playNoise({ duration: 0.24, gain: 0.12, delay: 0.05 });
      this.playTone({ type: 'sawtooth', startFreq: 660, endFreq: 110, duration: 0.28, gain: 0.09, delay: 0.08 });
    }

    bossPhase() {
      const notes = [330, 294, 262, 440];
      notes.forEach((n, idx) => {
        this.playTone({ type: 'sawtooth', startFreq: n, endFreq: n * 0.9, duration: 0.1, gain: 0.09, delay: idx * 0.08 });
      });
    }

    bossDefeat() {
      this.playNoise({ duration: 0.35, gain: 0.14 });
      const fanfare = [523, 659, 784, 1046];
      fanfare.forEach((n, idx) => {
        this.playTone({
          type: 'square',
          startFreq: n,
          endFreq: n,
          duration: idx === 3 ? 0.32 : 0.1,
          gain: 0.09,
          delay: 0.12 + idx * 0.1
        });
      });
    }

    defeat() {
      const notes = [392, 349, 311, 220];
      notes.forEach((n, idx) => {
        this.playTone({
          type: 'sawtooth',
          startFreq: n,
          endFreq: n * 0.85,
          duration: idx === 3 ? 0.35 : 0.12,
          gain: 0.09,
          delay: idx * 0.12
        });
      });
    }

    upgrade() {
      const notes = [440, 554, 659, 880];
      notes.forEach((n, idx) => {
        this.playTone({ type: 'square', startFreq: n, endFreq: n, duration: 0.07, gain: 0.07, delay: idx * 0.055 });
      });
    }

    studyGain() {
      const notes = [523, 659, 784];
      notes.forEach((n, idx) => {
        this.playTone({ type: 'triangle', startFreq: n, endFreq: n, duration: 0.08, gain: 0.08, delay: idx * 0.06 });
      });
    }

    uiClick() {
      this.playTone({ type: 'square', startFreq: 520, endFreq: 680, duration: 0.035, gain: 0.045 });
    }

    dialogueBlip(pitch = 420) {
      this.playTone({ type: 'square', startFreq: pitch, endFreq: pitch * 1.05, duration: 0.024, gain: 0.026 });
    }
  }

  window.retroAudio = new RetroAudio();
})();
