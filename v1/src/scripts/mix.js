// Shared by every mix page: storage, synthesised sound, the two header switches, and the idle advice.
// The layout loads it once. A page script imports what it needs from here.
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const root = document.documentElement;
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const el = (tag, props) => Object.assign(document.createElement(tag), props);
export const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};

/* ── sound: synthesised, so the site ships no audio files ── */
let ac, master, noise, snd = store.get('mock-snd', true), vol = 6;
const gainOf = v => (v / 10) ** 1.6 * .9;
function audio() {
  // A context made before the first press stays suspended and logs a warning, so wait for a press.
  if (!snd || !ac && navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
  if (!ac) {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    master = ac.createGain(); master.gain.value = gainOf(vol);
    master.connect(ac.createDynamicsCompressor()).connect(ac.destination);
    noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ac.state === 'suspended') ac.resume();
  return ac;
}
const fade = (g, t, v, d) => { g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); };
function tone(t, type, f0, f1, d, v, bend = d) {
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + bend);
  fade(g, t, v, d); o.connect(g).connect(master); o.start(t); o.stop(t + d + .02);
}
function hiss(t, type, f, d, v, q = .8) {
  const s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = noise; s.loop = true; fl.type = type; fl.frequency.value = f; fl.Q.value = q;
  fade(g, t, v, d); s.connect(fl).connect(g).connect(master); s.start(t, Math.random() * .9); s.stop(t + d + .02);
}
const VOICE = {
  kick: t => { tone(t, 'sine', 160, 44, .46, .95, .1); tone(t, 'triangle', 320, 60, .03, .3); },
  snare: t => { tone(t, 'triangle', 220, 160, .09, .45); hiss(t, 'highpass', 1500, .17, .5); },
  clap: t => { [0, .012, .025].forEach(o => hiss(t + o, 'bandpass', 1400, .02, .55, 1.6)); hiss(t + .036, 'bandpass', 1400, .15, .45, 1.6); },
  hat: (t, v = 1) => hiss(t, 'highpass', 7600, .04, .3 * v),
  ohat: t => hiss(t, 'highpass', 7000, .3, .24),
  rim: t => { tone(t, 'triangle', 1760, 1700, .025, .4); tone(t, 'square', 480, 440, .018, .16); },
  tom: t => tone(t, 'sine', 200, 98, .28, .7, .18),
  cow: t => { tone(t, 'square', 800, 798, .26, .14); tone(t, 'square', 540, 538, .26, .14); },
  down: t => { tone(t, 'sine', 160, 64, .06, .5); hiss(t, 'highpass', 2000, .025, .2); },
  up: t => { tone(t, 'sine', 300, 150, .045, .28); hiss(t, 'highpass', 3400, .018, .12); },
  blip: t => tone(t, 'square', 990, 1480, .07, .12),
  tick: t => hiss(t, 'bandpass', 3800, .014, .5, 3),
  load: t => { VOICE.down(t); [.09, .17, .23, .31].forEach((o, i) => tone(t + o, 'square', i % 2 ? 96 : 72, 60, .05, .13)); },
  static: t => hiss(t, 'bandpass', 2600, .24, .3, .4),
  shutter: t => { hiss(t, 'highpass', 2400, .02, .4); hiss(t + .075, 'highpass', 1600, .03, .3); },
  flip: t => hiss(t, 'bandpass', 1100, .15, .32, .6),
  rip: t => hiss(t, 'bandpass', 1800, .3, .5, .5),
  pop: t => tone(t, 'sine', 320, 900, .08, .4),
  pluck: t => { tone(t, 'triangle', 587, 580, .4, .3); tone(t + .11, 'triangle', 880, 872, .5, .26); },
};
/** Play one voice. `at` delays it in seconds, and `v` scales the voices that take a level. */
export function sfx(kind, at = 0, v) { const a = audio(); if (a) VOICE[kind](a.currentTime + at, v); }
/** Master volume, 0 to 10. The home page knob drives it. */
export function setVol(v) { vol = v; if (master) master.gain.value = gainOf(v); }
export const getVol = () => vol;
export const soundOn = () => snd;

const pressable = e => e.target.closest?.('.btn,.fn,.sw,.plain');
addEventListener('pointerdown', e => { if (pressable(e)) sfx('down'); });
addEventListener('pointerup', e => { if (pressable(e)) sfx('up'); });

/* ── header switches ── */
const sndB = $('#snd'), themeB = $('#theme');
const paintSnd = () => { sndB.setAttribute('aria-pressed', snd); sndB.lastElementChild.textContent = snd ? 'sound on' : 'sound off'; };
// A page that shows the state somewhere else listens for mix:sound.
sndB.onclick = () => { snd = !snd; store.set('mock-snd', snd); paintSnd(); sfx('blip'); document.dispatchEvent(new CustomEvent('mix:sound', { detail: snd })); };
paintSnd();

// The layout sets data-theme before first paint. ?theme= forces a theme and must not change the stored one.
const paintTheme = () => themeB.setAttribute('aria-pressed', root.dataset.theme === 'night');
const setTheme = t => { root.dataset.theme = t; store.set('mock-theme', t); paintTheme(); };
themeB.onclick = () => {
  const t = root.dataset.theme === 'night' ? 'day' : 'night';
  if (!document.startViewTransition || calm) return setTheme(t);
  // A hidden tab aborts the transition. The theme still changes, so the rejection is safe to drop.
  const vt = document.startViewTransition(() => setTheme(t));
  ['ready', 'finished', 'updateCallbackDone'].forEach(k => vt[k].catch(() => {}));
};
paintTheme();

/* ── idle advice: one line after a minute without input ── */
const advice = $('#advice'), LINES = JSON.parse(advice.dataset.lines);
let idleT;
export const showAdvice = () => { $('p', advice).textContent = LINES[Math.random() * LINES.length | 0].toLowerCase(); advice.classList.add('in'); if (ac) sfx('blip'); };
const wake = () => { clearTimeout(idleT); idleT = setTimeout(showAdvice, 60000); };
['pointermove', 'pointerdown', 'keydown', 'scroll'].forEach(ev => addEventListener(ev, wake, { passive: true }));
$('#advice-ok').onclick = () => advice.classList.remove('in');
wake();
