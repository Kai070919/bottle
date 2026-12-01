class OceanSoundSystem {
  private audioCtx: AudioContext | null = null;
  private isMuted: boolean = false;
  private waveGainNode: GainNode | null = null;
  private isAmbiencePlaying: boolean = false;
  private ambienceTimer: any = null;

  private initContext() {
    if (!this.audioCtx) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        this.audioCtx = new AudioContextClass();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  // Toggle Mute
  public setMute(muted: boolean) {
    this.isMuted = muted;
    if (this.waveGainNode) {
      this.waveGainNode.gain.setValueAtTime(muted ? 0 : 0.15, this.audioCtx?.currentTime || 0);
    }
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  // Generate ocean wave ambient noise using filtered pink/white noise
  public toggleOceanAmbience(): boolean {
    this.initContext();
    if (!this.audioCtx) return false;

    if (this.isAmbiencePlaying) {
      this.stopOceanAmbience();
      return false;
    } else {
      this.startOceanAmbience();
      return true;
    }
  }

  public startOceanAmbience() {
    if (this.isAmbiencePlaying || !this.audioCtx) return;
    this.initContext();

    try {
      const bufferSize = this.audioCtx.sampleRate * 2;
      const noiseBuffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        output[i] = (b0 + b1 + b2) * 0.1;
      }

      const whiteNoise = this.audioCtx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      const filter = this.audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(320, this.audioCtx.currentTime);

      const gain = this.audioCtx.createGain();
      gain.gain.setValueAtTime(this.isMuted ? 0 : 0.08, this.audioCtx.currentTime);

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(this.audioCtx.destination);
      whiteNoise.start();

      this.waveGainNode = gain;
      this.isAmbiencePlaying = true;

      // Animate wave swell cycle
      let up = true;
      this.ambienceTimer = setInterval(() => {
        if (!this.audioCtx || !this.isAmbiencePlaying || this.isMuted) return;
        const now = this.audioCtx.currentTime;
        if (up) {
          filter.frequency.linearRampToValueAtTime(580, now + 3);
          gain.gain.linearRampToValueAtTime(0.18, now + 3);
        } else {
          filter.frequency.linearRampToValueAtTime(240, now + 3.5);
          gain.gain.linearRampToValueAtTime(0.04, now + 3.5);
        }
        up = !up;
      }, 3500);

    } catch (e) {
      console.warn('Audio initialization deferred:', e);
    }
  }

  public stopOceanAmbience() {
    this.isAmbiencePlaying = false;
    if (this.ambienceTimer) {
      clearInterval(this.ambienceTimer);
      this.ambienceTimer = null;
    }
    if (this.waveGainNode && this.audioCtx) {
      this.waveGainNode.gain.setValueAtTime(0, this.audioCtx.currentTime);
    }
  }

  // Play bottle throw / splash sound
  public playSplashSound() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.audioCtx) return;

    try {
      const now = this.audioCtx.currentTime;
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(80, now + 0.35);

      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start(now);
      osc.stop(now + 0.35);
    } catch {}
  }

  // Play cork pop sound
  public playCorkSound() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.audioCtx) return;

    try {
      const now = this.audioCtx.currentTime;
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.08);

      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start(now);
      osc.stop(now + 0.09);
    } catch {}
  }

  // Play gentle chime (for finding a bottle or seashell)
  public playChimeSound() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.audioCtx) return;

    try {
      const now = this.audioCtx.currentTime;
      const frequencies = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      frequencies.forEach((freq, idx) => {
        const osc = this.audioCtx!.createOscillator();
        const gain = this.audioCtx!.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.06);

        gain.gain.setValueAtTime(0.12, now + idx * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.6);

        osc.connect(gain);
        gain.connect(this.audioCtx!.destination);

        osc.start(now + idx * 0.06);
        osc.stop(now + idx * 0.06 + 0.6);
      });
    } catch {}
  }
}

export const soundSystem = new OceanSoundSystem();
