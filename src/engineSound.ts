// Engine sound, generated in the browser with Web Audio (Stage 3). No recordings, no network.
//
// The V4 S fires "Twin Pulse": at 0, 90, 290 and 380 degrees of the 720 degree cycle [Official, Ducati engine page].
// One engine cycle is two crank turns, so the cycle repeats at rpm / 120 Hz. The firing pattern is built once as a
// periodic wave (the Fourier series of four pressure pulses at those angles); an oscillator then plays that wave at
// the cycle frequency, so the uneven V4 beat follows the rpm exactly. Filters, a soft clipper and noise layers add
// the exhaust, intake and wind. Every level and filter value here is a [Placeholder] tuned by ear.

export type SoundInput = {
  running: boolean;
  rpm: number;
  throttle: number; // 0 to 1
  speedKmh: number;
  limiter: boolean;
  turnLamp: boolean; // indicator lamp currently lit (the relay ticks on each change)
};

const FIRING_DEG = [0, 90, 290, 380];
const HARMONICS = 96;
const PULSE_WIDTH = 0.025; // pressure pulse length as a share of the cycle
const MASTER = 0.35; // moderate default level

function twinPulseWave(ctx: BaseAudioContext): PeriodicWave {
  const real = new Float32Array(HARMONICS + 1);
  const imag = new Float32Array(HARMONICS + 1);
  for (let n = 1; n <= HARMONICS; n++) {
    // Decaying pulse g(t): its Fourier term is 1 / (1 + i 2 pi n w).
    const a = 2 * Math.PI * n * PULSE_WIDTH;
    const gRe = 1 / (1 + a * a);
    const gIm = -a / (1 + a * a);
    let sRe = 0;
    let sIm = 0;
    for (const deg of FIRING_DEG) {
      const ph = -2 * Math.PI * n * (deg / 720);
      sRe += Math.cos(ph);
      sIm += Math.sin(ph);
    }
    real[n] = gRe * sRe - gIm * sIm;
    imag[n] = gRe * sIm + gIm * sRe;
  }
  return ctx.createPeriodicWave(real, imag);
}

function noiseBuffer(ctx: BaseAudioContext, seconds = 2): AudioBuffer {
  const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * seconds), ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return buf;
}

function softClip(drive: number): Float32Array<ArrayBuffer> {
  const curve = new Float32Array(1024);
  for (let i = 0; i < curve.length; i++) {
    const x = (i / (curve.length - 1)) * 2 - 1;
    curve[i] = Math.tanh(drive * x) / Math.tanh(drive);
  }
  return curve;
}

export class EngineSound {
  readonly ctx: BaseAudioContext;
  private master: GainNode;
  private engineGain: GainNode;
  private osc: OscillatorNode;
  private exhaust: BiquadFilterNode;
  private intakeGain: GainNode;
  private intakeFilter: BiquadFilterNode;
  private windGain: GainNode;
  private noise: AudioBuffer;
  private wasRunning = false;
  private lastTurn = false;
  private muted = false;
  private t = 0;

  constructor(ctx: BaseAudioContext, destination: AudioNode = ctx.destination) {
    this.ctx = ctx;
    this.noise = noiseBuffer(ctx);
    this.master = ctx.createGain();
    this.master.gain.value = MASTER;
    this.master.connect(destination);

    // Engine: Twin Pulse wave, a little cycle-to-cycle wobble, soft clipping, exhaust low-pass.
    this.osc = ctx.createOscillator();
    this.osc.setPeriodicWave(twinPulseWave(ctx));
    this.osc.frequency.value = 1300 / 120;
    const wobble = ctx.createOscillator();
    wobble.frequency.value = 6.3;
    const wobbleDepth = ctx.createGain();
    wobbleDepth.gain.value = 6; // cents
    wobble.connect(wobbleDepth).connect(this.osc.detune);
    const shaper = ctx.createWaveShaper();
    shaper.curve = softClip(2.2);
    this.exhaust = ctx.createBiquadFilter();
    this.exhaust.type = "lowpass";
    this.exhaust.Q.value = 0.8;
    this.engineGain = ctx.createGain();
    this.engineGain.gain.value = 0;
    this.osc.connect(shaper).connect(this.exhaust).connect(this.engineGain).connect(this.master);

    // Intake roar: band-passed noise that opens with the throttle.
    const intake = this.loopNoise();
    this.intakeFilter = ctx.createBiquadFilter();
    this.intakeFilter.type = "bandpass";
    this.intakeFilter.Q.value = 1.1;
    this.intakeGain = ctx.createGain();
    this.intakeGain.gain.value = 0;
    intake.connect(this.intakeFilter).connect(this.intakeGain).connect(this.master);

    // Wind: low-passed noise that grows with the square of the speed.
    const wind = this.loopNoise();
    const windFilter = ctx.createBiquadFilter();
    windFilter.type = "lowpass";
    windFilter.frequency.value = 700;
    this.windGain = ctx.createGain();
    this.windGain.gain.value = 0;
    wind.connect(windFilter).connect(this.windGain).connect(this.master);

    this.osc.start();
    wobble.start();
  }

  private loopNoise(): AudioBufferSourceNode {
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    src.loop = true;
    src.start(0, Math.random() * 1.5);
    return src;
  }

  // A short burst of filtered noise: indicator relay, overrun pop, starter crank.
  private burst(at: number, seconds: number, filterHz: number, level: number, type: BiquadFilterType = "bandpass") {
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    const f = this.ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = filterHz;
    f.Q.value = 1.5;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(level, at);
    g.gain.exponentialRampToValueAtTime(0.0001, at + seconds);
    src.connect(f).connect(g).connect(this.master);
    src.start(at, Math.random() * 1.5, seconds + 0.02);
  }

  // Starter motor: a geared whirr for about 0.6 s before the engine catches.
  private starter(at: number) {
    const o = this.ctx.createOscillator();
    o.type = "sawtooth";
    o.frequency.setValueAtTime(95, at);
    o.frequency.linearRampToValueAtTime(140, at + 0.55);
    const trem = this.ctx.createOscillator();
    trem.frequency.value = 16;
    const tremDepth = this.ctx.createGain();
    tremDepth.gain.value = 0.05;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.linearRampToValueAtTime(0.09, at + 0.05);
    g.gain.setValueAtTime(0.09, at + 0.5);
    g.gain.exponentialRampToValueAtTime(0.0001, at + 0.65);
    trem.connect(tremDepth).connect(g.gain);
    const f = this.ctx.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.value = 900;
    o.connect(f).connect(g).connect(this.master);
    o.start(at);
    trem.start(at);
    o.stop(at + 0.7);
    trem.stop(at + 0.7);
  }

  // Quickshifter: the ignition cut is a brief drop in level.
  shift() {
    const at = this.ctx.currentTime;
    const g = this.engineGain.gain;
    g.cancelScheduledValues(at);
    g.setTargetAtTime(g.value * 0.25, at, 0.008);
    g.setTargetAtTime(g.value, at + 0.05, 0.02);
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    this.master.gain.setTargetAtTime(muted ? 0 : MASTER, this.ctx.currentTime, 0.03);
  }

  isMuted() {
    return this.muted;
  }

  update(s: SoundInput, dt: number) {
    const now = this.ctx.currentTime;
    this.t += dt;
    const tc = 0.03;
    const load = Math.min(1, s.rpm / 14500);

    if (s.running && !this.wasRunning) this.starter(now);
    const catchDelay = s.running && !this.wasRunning ? 0.45 : 0;
    this.wasRunning = s.running;

    this.osc.frequency.setTargetAtTime(Math.max(5, s.rpm / 120), now + catchDelay, 0.02);
    this.exhaust.frequency.setTargetAtTime(260 + s.rpm * 0.22 + s.throttle * 1400, now, tc);
    let level = s.running ? 0.32 + 0.38 * s.throttle + 0.2 * load : 0;
    // Rev limiter: the cut makes the note stutter at about 25 Hz.
    if (s.limiter && Math.floor(this.t * 25) % 2 === 1) level *= 0.35;
    this.engineGain.gain.setTargetAtTime(level, now + catchDelay, s.running ? tc : 0.12);

    this.intakeFilter.frequency.setTargetAtTime(500 + s.rpm * 0.09, now, tc);
    this.intakeGain.gain.setTargetAtTime(s.running ? 0.22 * s.throttle * (0.3 + load) : 0, now, tc);
    this.windGain.gain.setTargetAtTime(Math.min(0.32, 0.32 * (s.speedKmh / 250) ** 2), now, 0.1);

    // Overrun: an occasional pop when the throttle shuts at high rpm.
    if (s.running && s.throttle < 0.05 && s.rpm > 6500 && Math.random() < 1.2 * dt) this.burst(now, 0.05, 900, 0.35, "highpass");
    // Indicator relay: a tick each time the lamp changes.
    if (s.turnLamp !== this.lastTurn) this.burst(now, 0.012, 2600, 0.25);
    this.lastTurn = s.turnLamp;
  }
}
