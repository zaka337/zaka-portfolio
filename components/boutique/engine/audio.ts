/* The boutique's sound, all made in the browser (no audio files): a slow generative lounge piece (a warm pad, a soft electric-piano tine now and then,
   a deep note under each chord), the hush of the room inside and of the street outside, footsteps that change with the floor, the doors, the click of
   glass as a bottle is picked up. It has its own AudioContext, started from the "Enter" button, and a mute switch. */

type Surface = "marble" | "rug" | "stone";

export interface Audio {
  start(): void;
  setMuted(m: boolean): void;
  setZone(inside: number, dt: number): void;
  step(surface: Surface, running: boolean): void;
  door(open: boolean): void;
  pick(): void;
  put(): void;
  ui(): void;
  chime(): void;
  dispose(): void;
}

const mtof = (m: number) => 440 * Math.pow(2, (m - 69) / 12);
const CHORDS: number[][] = [
  [48, 52, 55, 59, 62],            // C maj9
  [45, 48, 52, 55, 59],            // A min9
  [41, 45, 48, 52, 55],            // F maj9
  [43, 47, 50, 52, 57],            // G 6/9
];
const TINES = [[72, 74, 76, 79, 83, 86], [69, 71, 72, 76, 79, 83], [72, 76, 79, 81, 84, 88], [71, 74, 76, 79, 81, 86]];   // notes that sit well over each chord

export function createAudio(): Audio | null {
  const C = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!C) return null;
  let ctx: AudioContext;
  try { ctx = new C({ latencyHint: "interactive" }); } catch { return null; }

  const master = ctx.createGain(); master.gain.value = 0;
  const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 3.5; comp.attack.value = 0.01; comp.release.value = 0.3;
  master.connect(comp); comp.connect(ctx.destination);
  const music = ctx.createGain(); music.gain.value = 0.5; music.connect(master);
  const sfx = ctx.createGain(); sfx.gain.value = 0.9; sfx.connect(master);
  const amb = ctx.createGain(); amb.gain.value = 1; amb.connect(master);

  // a long soft reverb made from decaying noise
  const reverb = ctx.createConvolver();
  {
    const len = Math.floor(ctx.sampleRate * 3.2), buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = buf.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
    reverb.buffer = buf;
  }
  const wet = ctx.createGain(); wet.gain.value = 0.55; reverb.connect(wet); wet.connect(music);

  // noise buffers
  const white = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const brown = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
  { const w = white.getChannelData(0); for (let i = 0; i < w.length; i++) w[i] = Math.random() * 2 - 1;
    const b = brown.getChannelData(0); let l = 0; for (let i = 0; i < b.length; i++) { l = (l + 0.02 * (Math.random() * 2 - 1)) / 1.02; b[i] = l * 3.4; } }
  const loop = (buf: AudioBuffer) => { const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; return s; };

  // ---- ambience: the room (inside) and the street (outside), faded by where the visitor stands
  const roomG = ctx.createGain(), streetG = ctx.createGain();
  roomG.gain.value = 0; streetG.gain.value = 0.0;
  {
    const r = loop(brown), f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 260;
    const air = loop(white), af = ctx.createBiquadFilter(); af.type = "bandpass"; af.frequency.value = 5200; af.Q.value = 0.7; const ag = ctx.createGain(); ag.gain.value = 0.0045;
    r.connect(f); f.connect(roomG); air.connect(af); af.connect(ag); ag.connect(roomG); roomG.connect(amb);
    const s = loop(brown), sf = ctx.createBiquadFilter(); sf.type = "lowpass"; sf.frequency.value = 170; const sg = ctx.createGain(); sg.gain.value = 0.6;
    s.connect(sf); sf.connect(sg); sg.connect(streetG); streetG.connect(amb);
    r.start(); air.start(); s.start();
  }
  let inside = 0.5;

  // ---- the music
  let started = false, timer = 0, nextChord = 0, chordNo = 0, nextTine = 0, t0 = 0;
  const voice = (freq: number, t: number, dur: number, kind: "pad" | "tine" | "bass", vel: number) => {
    const g = ctx.createGain();
    if (kind === "pad") {
      const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.setValueAtTime(500, t); f.frequency.linearRampToValueAtTime(1500, t + dur * 0.5); f.frequency.linearRampToValueAtTime(600, t + dur); f.Q.value = 0.4;
      for (const det of [-7, 0, 6]) {
        const o = ctx.createOscillator(); o.type = "sawtooth"; o.frequency.value = freq; o.detune.value = det; o.connect(f); o.start(t); o.stop(t + dur + 2.5);
      }
      f.connect(g);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel * 0.055, t + dur * 0.4); g.gain.linearRampToValueAtTime(vel * 0.04, t + dur); g.gain.linearRampToValueAtTime(0, t + dur + 2.4);
    } else if (kind === "bass") {
      const o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = freq / 2; o.connect(g); o.start(t); o.stop(t + dur + 1.5);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel * 0.2, t + 0.5); g.gain.linearRampToValueAtTime(vel * 0.13, t + dur); g.gain.linearRampToValueAtTime(0, t + dur + 1.4);
    } else {
      // an electric-piano tine: a sine with a bell overtone that dies faster
      const o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = freq;
      const o2 = ctx.createOscillator(); o2.type = "sine"; o2.frequency.value = freq * 4.0;
      const g2 = ctx.createGain(); g2.gain.setValueAtTime(0.35, t); g2.gain.exponentialRampToValueAtTime(0.001, t + 0.6);
      o.connect(g); o2.connect(g2); g2.connect(g); o.start(t); o2.start(t); o.stop(t + dur + 0.2); o2.stop(t + 0.8);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel * 0.16, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    }
    g.connect(music); const s = ctx.createGain(); s.gain.value = kind === "bass" ? 0 : 0.5; g.connect(s); s.connect(reverb);
  };
  const schedule = () => {
    const now = ctx.currentTime;
    while (nextChord < now + 2.5) {
      const ch = CHORDS[chordNo % 4], len = 8.5;
      ch.forEach((n, i) => voice(mtof(n), nextChord + i * 0.07, len, "pad", 0.9 - i * 0.08));
      voice(mtof(ch[0]), nextChord, len, "bass", 1);
      nextChord += len; chordNo++;
    }
    while (nextTine < now + 2.5) {
      const tines = TINES[Math.max(0, Math.floor((nextTine - t0) / 8.5)) % 4];
      if (Math.random() < 0.62) voice(mtof(tines[Math.floor(Math.random() * tines.length)]), nextTine, 2.2, "tine", 0.5 + Math.random() * 0.5);
      nextTine += 0.55 + Math.random() * 0.9;
    }
  };

  // ---- one-shot sounds
  const noiseHit = (dest: AudioNode, t: number, dur: number, type: BiquadFilterType, freq: number, q: number, gain: number, buf = white) => {
    const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain(); g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0005, t + dur);
    s.connect(f); f.connect(g); g.connect(dest); s.start(t, Math.random()); s.stop(t + dur + 0.05);
  };
  const tone = (dest: AudioNode, t: number, freq: number, dur: number, gain: number, type: OscillatorType = "sine") => {
    const o = ctx.createOscillator(); o.type = type; o.frequency.value = freq;
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0005, t + dur);
    o.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + 0.05);
  };
  const bell = (t: number, midi: number, gain: number) => {
    const f = mtof(midi), g = ctx.createGain(); g.connect(sfx); const s = ctx.createGain(); s.gain.value = 0.35; g.connect(s); s.connect(reverb);
    for (const [r, a, d] of [[1, 1, 1.6], [2.01, 0.4, 1.0], [3.98, 0.22, 0.6]]) tone(g, t, f * r, d, gain * a);
  };

  let lastStep = 0;
  const api: Audio = {
    start() {
      if (started) return; started = true;
      void ctx.resume();
      master.gain.setTargetAtTime(0.85, ctx.currentTime, 0.8);
      nextChord = t0 = ctx.currentTime + 0.3; nextTine = ctx.currentTime + 3.2;
      schedule(); timer = window.setInterval(schedule, 400);
    },
    setMuted(m) { master.gain.setTargetAtTime(m ? 0 : 0.85, ctx.currentTime, 0.12); if (!m) void ctx.resume(); },
    setZone(target, dt) {
      inside += (target - inside) * Math.min(1, dt * 2.2);
      roomG.gain.value = 0.05 * inside; streetG.gain.value = 0.1 * (1 - inside) + 0.015;
      music.gain.value = 0.34 + 0.2 * inside;
    },
    step(surface, running) {
      const t = ctx.currentTime;
      if (t - lastStep < 0.12) return; lastStep = t;
      const v = 0.8 + Math.random() * 0.4, k = running ? 1.25 : 1;
      if (surface === "marble") { noiseHit(sfx, t, 0.05, "bandpass", 2300 * v, 2.2, 0.09 * k); tone(sfx, t, 105 * v, 0.07, 0.07 * k); }
      else if (surface === "rug") { noiseHit(sfx, t, 0.09, "lowpass", 520 * v, 0.7, 0.07 * k, brown); }
      else { noiseHit(sfx, t, 0.07, "bandpass", 1500 * v, 1.2, 0.09 * k); tone(sfx, t, 82 * v, 0.08, 0.06 * k); }
    },
    door(open) {
      const t = ctx.currentTime;
      const s = ctx.createBufferSource(); s.buffer = white; s.loop = true;
      const f = ctx.createBiquadFilter(); f.type = "bandpass"; f.Q.value = 0.9;
      f.frequency.setValueAtTime(open ? 260 : 900, t); f.frequency.exponentialRampToValueAtTime(open ? 950 : 240, t + 0.9);
      const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.07, t + 0.25); g.gain.linearRampToValueAtTime(0, t + 1.0);
      s.connect(f); f.connect(g); g.connect(sfx); s.start(t, Math.random()); s.stop(t + 1.1);
      if (open) { bell(t + 0.05, 88, 0.05); bell(t + 0.22, 93, 0.04); }
    },
    pick() { const t = ctx.currentTime; tone(sfx, t, 2950, 0.18, 0.05); tone(sfx, t + 0.004, 4380, 0.12, 0.03); noiseHit(sfx, t, 0.03, "highpass", 4000, 1, 0.05); },
    put() { const t = ctx.currentTime; tone(sfx, t, 2300, 0.14, 0.04); tone(sfx, t, 3180, 0.1, 0.025); noiseHit(sfx, t, 0.03, "highpass", 3000, 1, 0.04); },
    ui() { const t = ctx.currentTime; tone(sfx, t, 1250, 0.05, 0.04, "triangle"); },
    chime() { const t = ctx.currentTime; bell(t, 88, 0.06); bell(t + 0.11, 91, 0.05); bell(t + 0.22, 96, 0.05); },
    dispose() { window.clearInterval(timer); try { void ctx.close(); } catch { /* already closed */ } },
  };
  return api;
}
