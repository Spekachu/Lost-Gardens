export class AmbientAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private breezeGain: GainNode | null = null;
  private enabled = false;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public toggle(): boolean {
    if (this.enabled) {
      this.disable();
    } else {
      this.enable();
    }
    return this.enabled;
  }

  public enable(): void {
    if (this.enabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.0001;
        this.masterGain.connect(this.ctx.destination);
        this.startMeadowAmbience();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      if (this.masterGain) {
        this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.masterGain.gain.linearRampToValueAtTime(0.45, this.ctx.currentTime + 0.5);
      }
      this.enabled = true;
      this.playTalk();
    } catch {
      this.enabled = false;
    }
  }

  public disable(): void {
    this.enabled = false;
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, this.ctx.currentTime + 0.35);
    }
  }

  private startMeadowAmbience(): void {
    if (!this.ctx || !this.masterGain) return;
    // Soft filtered pink-ish noise for gentle woodland breeze & distant creek
    const bufferSize = this.ctx.sampleRate * 3;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2) * 0.6;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 480;
    filter.Q.value = 0.7;

    this.breezeGain = this.ctx.createGain();
    this.breezeGain.gain.value = 0.08;

    noise.connect(filter);
    filter.connect(this.breezeGain);
    this.breezeGain.connect(this.masterGain);
    noise.start();
  }

  private playTone(freq: number, delaySec: number, durationSec: number, volume = 0.14): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime + delaySec;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + durationSec + 0.04);
  }

  public playTalk(): void {
    this.playTone(392.0, 0, 0.16, 0.1); // G4 warm wood tap
  }

  public playPlant(): void {
    this.playTone(329.63, 0, 0.24, 0.12); // E4
    this.playTone(440.0, 0.09, 0.32, 0.12); // A4
  }

  public playHarvest(): void {
    this.playTone(392.0, 0, 0.22, 0.12); // G4
    this.playTone(493.88, 0.08, 0.24, 0.12); // B4
    this.playTone(587.33, 0.16, 0.36, 0.14); // D5
  }

  public playSeason(): void {
    this.playTone(261.63, 0, 0.55, 0.1); // C4
    this.playTone(329.63, 0.06, 0.55, 0.1); // E4
    this.playTone(392.0, 0.12, 0.65, 0.11); // G4
  }

  public playQuestComplete(): void {
    this.playTone(392.0, 0, 0.25, 0.13); // G4
    this.playTone(493.88, 0.1, 0.25, 0.13); // B4
    this.playTone(587.33, 0.2, 0.28, 0.14); // D5
    this.playTone(783.99, 0.32, 0.52, 0.15); // G5
  }

  public dispose(): void {
    this.disable();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}
