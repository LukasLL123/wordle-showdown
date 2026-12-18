// Wordle Showdown – lyd til tv-skærmen.
// Al musik og alle lydeffekter laves direkte i browseren med Web Audio API,
// så der er ingen lydfiler og ingen ophavsret at tænke på.

let ctx = null, master, mus, fx, noiseBuf, cur = null, step = 0, nextT = 0, timer = null;
let muted = false;
try { muted = localStorage.getItem('ws-mute') === '1'; } catch (e) {}
const listeners = new Set();
const mtof = m => 440 * 2 ** ((m - 69) / 12);
const CH = { M: [0, 4, 7, 12], m: [0, 3, 7, 12], s: [0, 5, 7, 12] };

// Musik: hver takt er 8 ottendedele. prog = akkorder (grundtone som MIDI-tal + type).
const TRACKS = {
  lobby: {
    bpm: 100, lead: 'triangle', leadVol: 0.13,
    prog: [[60, 'M'], [57, 'm'], [53, 'M'], [55, 'M'], [60, 'M'], [57, 'm'], [62, 'm'], [55, 's']],
    arp: [0, 1, 2, 3, 2, 1, 2, 1], bass: [0, 3, 4], bassLen: 1.6, hat: [2, 6], kick: [0],
    mel: [[0, 12], [3, 14], [4, 16], [6, 14]], melEvery: 2,
  },
  play: {
    bpm: 140, lead: 'square', leadVol: 0.08,
    prog: [[57, 'm'], [57, 'm'], [53, 'M'], [55, 'M'], [57, 'm'], [57, 'm'], [52, 'M'], [52, 'M']],
    arp: [0, 2, 1, 2, 3, 2, 1, 2], bass: [0, 1, 2, 3, 4, 5, 6, 7], bassLen: 0.8, hat: [1, 3, 5, 7], kick: [0, 4],
    mel: [], melEvery: 0,
  },
};

function updListeners() { listeners.forEach(f => f()); }
function ready() { return !!ctx && ctx.state === 'running'; }

function unlock() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = muted ? 0 : 0.9; master.connect(ctx.destination);
    mus = ctx.createGain(); mus.gain.value = 0.5; mus.connect(master);
    fx = ctx.createGain(); fx.gain.value = 0.55; fx.connect(master);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    ctx.onstatechange = updListeners;
  }
  if (ctx.state === 'suspended') ctx.resume().then(updListeners).catch(() => {});
  if (!timer) timer = setInterval(schedule, 30);
  updListeners();
}

function osc(type, f, t, dur, vol, dest, f2) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(dest); o.start(t); o.stop(t + dur + 0.03);
}
function noise(t, dur, vol, dest, hp = 6000) {
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = noiseBuf; f.type = 'highpass'; f.frequency.value = hp;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f).connect(g).connect(dest); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.03);
}

function schedule() {
  if (!cur || !ready()) return;
  const tr = TRACKS[cur], dt = 60 / tr.bpm / 2;
  if (nextT < ctx.currentTime) nextT = ctx.currentTime + 0.06;
  while (nextT < ctx.currentTime + 0.15) {
    const barN = Math.floor(step / 8), s = step % 8;
    const [root, q] = tr.prog[barN % tr.prog.length], ch = CH[q];
    osc(tr.lead, mtof(root + 12 + ch[tr.arp[s]]), nextT, dt * 0.9, tr.leadVol, mus);
    if (tr.bass.includes(s)) osc('triangle', mtof(root - 12), nextT, dt * tr.bassLen, 0.32, mus);
    if (tr.hat.includes(s)) noise(nextT, 0.045, 0.12, mus);
    if (tr.kick.includes(s)) osc('sine', 140, nextT, 0.2, 0.55, mus, 40);
    if (tr.melEvery && barN % tr.melEvery === 1) for (const [at, iv] of tr.mel) if (at === s) osc('sine', mtof(root + 12 + iv), nextT, dt * 1.8, 0.12, mus);
    step++; nextT += dt;
  }
}

const SFX = {
  pop: t => osc('square', 520, t, 0.09, 0.18, fx, 900),
  tick: t => osc('square', 880, t, 0.08, 0.22, fx),
  go: t => [72, 76, 79, 84].forEach((m, i) => osc('triangle', mtof(m), t + i * 0.05, 0.7, 0.25, fx)),
  ding: t => { osc('triangle', 1319, t, 0.25, 0.3, fx); osc('triangle', 1760, t + 0.09, 0.4, 0.3, fx); },
  fail: t => osc('sawtooth', 220, t, 0.55, 0.16, fx, 90),
  whoosh: t => noise(t, 0.4, 0.22, fx, 1200),
  boom: t => { osc('sine', 95, t, 0.5, 0.35, fx, 30); noise(t, 0.35, 0.12, fx, 800); },
  drum: (t, dur = 2.6) => { for (let x = 0; x < dur; x += 0.045) noise(t + x, 0.04, 0.05 + 0.3 * (x / dur), fx, 1500); },
  crash: t => { noise(t, 1.8, 0.45, fx, 2500); osc('sine', 60, t, 0.5, 0.5, fx, 35); },
  fanfare: t => {
    [[67, 0, 0.18], [72, 0.15, 0.18], [76, 0.3, 0.18], [79, 0.45, 0.3], [76, 0.75, 0.15], [79, 0.9, 1.2]]
      .forEach(([m, at, d]) => { osc('square', mtof(m), t + at, d, 0.12, fx); osc('triangle', mtof(m - 12), t + at, d, 0.2, fx); });
    osc('triangle', mtof(48), t + 0.9, 1.2, 0.3, fx);
  },
  newyear: t => { SFX.fanfare(t); SFX.crash(t + 0.9); },
};

export const Snd = {
  unlock,
  ready,
  get muted() { return muted; },
  toggle() {
    if (!ready()) { muted = false; unlock(); }
    else muted = !muted;
    try { localStorage.setItem('ws-mute', muted ? '1' : '0'); } catch (e) {}
    if (master) master.gain.setTargetAtTime(muted ? 0 : 0.9, ctx.currentTime, 0.05);
    updListeners();
  },
  music(name) { if (name === cur) return; cur = name || null; step = 0; if (ctx) nextT = ctx.currentTime + 0.1; },
  play(name, ...a) { if (!ready() || muted || !SFX[name]) return; try { SFX[name](ctx.currentTime + 0.01, ...a); } catch (e) {} },
  onChange(f) { listeners.add(f); },
};
