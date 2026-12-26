// Barks, music and noises, all worked out by the browser. No recordings.
import { TUNES } from './tunes.js';
import { KIT, known, add } from './kit.js';
for (const n of 'boing pop thud slam whoosh coin rumble boom crickets scratch whimper sparkle drag typing squeak gulp gasp zoom horn door whistle smash glass heartbeat alarm sob choir thunder'.split(' ')) KIT.sounds[n] = 1; // played by the table below
add({ tunes: TUNES });
const NOTE = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
const hz = (n) => { const m = n.match(/^([a-g])([#b]?)(\d)$/); return 440 * 2 ** ((NOTE[m[1]] + (m[2] === '#' ? 1 : m[2] ? -1 : 0) + (m[3] - 4) * 12 - 9) / 12); };

// Puts the whole soundtrack from second `from` on the sound card's clock at `t0`
export function sing(ctx, st, t0, from = 0, until = Infinity) {
  const jobs = [], soon = (t, f) => jobs.push([t, f]); // nothing is made before it is nearly time, so a long episode is as light as a short one
  const out = ctx.createGain(), press = ctx.createDynamicsCompressor(), echo = ctx.createDelay(1), again = ctx.createGain(), tunes = ctx.createGain();
  press.threshold.value = -20; press.ratio.value = 5; out.gain.value = .75;
  echo.delayTime.value = .19; again.gain.value = .28; echo.connect(again).connect(echo); again.connect(press); tunes.connect(press); tunes.gain.value = .5;
  const soft = ctx.createWaveShaper(), bend = new Float32Array(1025); for (let i = 0; i < 1025; i++) bend[i] = .89 * Math.tanh((i / 512 - 1) * 1.9); soft.curve = bend; // never louder than the speaker can take
  press.connect(out).connect(soft).connect(ctx.destination); if (ctx.tap) soft.connect(ctx.tap); // a clip being recorded hears it too
  const wave = (duty) => { const n = 24, re = new Float32Array(n), im = new Float32Array(n); for (let i = 1; i < n; i++) im[i] = 2 / (i * Math.PI) * Math.sin(Math.PI * i * duty); return ctx.createPeriodicWave(im, re); };
  const pulse = [wave(.25), wave(.125), wave(.5)], hissing = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), h = hissing.getChannelData(0);
  let r = 7; for (let i = 0; i < h.length; i++) h[i] = ((r = r * 16807 % 2147483647) / 1073741823.5) - 1;
  const when = (t) => t0 + t - from;
  const env = (t, pts, to) => { const g = ctx.createGain(); g.gain.setValueAtTime(pts[0][1], when(t + pts[0][0])); for (const [d, v] of pts.slice(1)) g.gain.linearRampToValueAtTime(v, when(t + d)); g.connect(to || press); return g; };
  const osc = (t, long, freqs, type, to) => { const o = ctx.createOscillator(); typeof type === 'string' ? o.type = type : o.setPeriodicWave(type); freqs.forEach(([d, f], i) => o.frequency[i ? 'exponentialRampToValueAtTime' : 'setValueAtTime'](f, when(t + d))); o.connect(to); o.start(when(t)); o.stop(when(t + long + .02)); return o; };
  const noise = (t, long, to) => { const s = ctx.createBufferSource(); s.buffer = hissing; s.loop = true; s.connect(to); s.start(when(t), t % 1.7); s.stop(when(t + long + .02)); };
  const band = (t, type, q, freqs, to) => { const f = ctx.createBiquadFilter(); f.type = type; f.Q.value = q; freqs.forEach(([d, v], i) => f.frequency[i ? 'exponentialRampToValueAtTime' : 'setValueAtTime'](v, when(t + d))); f.connect(to); return f; };
  const blip = (t, f0, f1, long, vol, type = 'triangle', to) => osc(t, long, [[0, f0], [long, f1]], type, env(t, [[0, 0], [.006, vol], [long, 0]], to));
  const puff = (t, long, f0, f1, q, vol, type = 'bandpass', to) => noise(t, long, band(t, type, q, [[0, f0], [long, f1]], env(t, [[0, 0], [min(.01, long / 4), vol], [long, 0]], to)));
  const min = Math.min, PI = Math.PI;

  // Talking is a mumble: one smooth sound for a whole word. The mouth moves through the vowels it is spelled with, and the
  // sentence has a tune that falls at the end, or rises for a question. size is how small the head is.
  const VOICES = {
    soft: { size: 1.05, tune: .1, breath: .3, body: .8 }, gruff: { size: .86, tune: .14, growl: .5, body: .9 }, tiny: { size: 1.45, tune: .26, breath: .15, body: .5 }, cat: { size: 1.22, tune: .1, glide: .3, body: .4 }, calm: { size: .92, tune: .08, breath: .2, body: 1 },
    warm: { size: .8, tune: .13, growl: .22, body: 1.1 }, old: { size: 1.16, tune: .16, breath: .4, wobble: .022, rate: 6, body: .7 }, wobble: { size: .95, tune: .2, wobble: .035, rate: 5, breath: .2, body: .9 }, person: { size: .88, tune: .2, body: .8 }, robot: { size: 1, tune: 0, robot: 1, body: .6 }, moon: { size: .66, tune: .07, breath: .3, body: 1.2 },
  };
  const VOWEL = { a: [740, 1250], e: [530, 1750], i: [370, 2050], y: [370, 1950], o: [500, 900], u: [370, 800] };
  const mouth = ctx.createBiquadFilter(); mouth.type = 'lowpass'; mouth.frequency.value = 3800; mouth.connect(press); // takes the edge off
  const mind = ctx.createBiquadFilter(); mind.type = 'lowpass'; mind.frequency.value = 1500; mind.connect(press); mind.connect(echo); // what somebody thinks comes from further in
  const level = (v, to) => { const g = ctx.createGain(); g.gain.value = v; g.connect(to); return g; };
  function talk(s, f, v, kind) {
    const c = typeof kind === 'object' ? kind : VOICES[kind] || { size: 1, tune: .18, body: .8 }, { size = 1, tune = .15, breath = 0, growl = 0, wobble = 0, rate = 6, glide = 0, body = .8 } = c, { t, beats, dur } = s, wob = (q) => Math.sin((s.t + q) * 91.7);
    const long = dur + .05, vowels = (s.w.match(/[aeiouy]+/g) || ['a']).map((q) => VOWEL[q.at(-1) === 'e' && q.length < 2 && s.w.length > 3 ? 'e' : q[0]]), high = (s.loud ? 1.2 : 1) * (s.soft ? .93 : 1) * (1.09 - s.far * .17), loud = v * (s.loud ? .62 : s.soft ? .34 : .46);
    const at = (d) => { let q = beats.findLastIndex((b) => b <= d); q = Math.max(0, q); const k = min(1, (d - beats[q]) / .15); return c.robot ? high * [1, 1.19, 1, .89][(q + s.w.length) % 4] : high * (1 + wob(q) * tune + (q ? 0 : tune * .3)) * (1 + glide * Math.sin(k * PI)) * (s.up ? 1 + .38 * d / dur : s.last ? 1 - .14 * d / dur : 1) * (1 + Math.sin((t + d) * rate * 6.28) * wobble); };
    const fr = []; for (let d = 0; d <= long; d += .03) fr.push([d, f * at(d)]);
    const path = (n) => { const o = [[0, vowels[0][n] * size * .8]]; beats.forEach((b, i) => { const q = vowels[i % vowels.length][n] * size; o.push([b + .05, q], [b + .1, q]); }); return o; };
    const shape = [[0, 0]]; beats.forEach((b, i) => { shape.push([b + .035, loud * (i ? .86 : 1)], [b + .1, loud * .8]); if (i < beats.length - 1) shape.push([beats[i + 1], loud * .42]); }); shape.push([long, 0]);
    const e = env(t, shape, s.mind ? mind : mouth), low = band(t, 'lowpass', .5, [[0, 420 * size]], level(body * .62, e)), one = band(t, 'bandpass', 3, path(0), level(1.5, e)), two = band(t, 'bandpass', 5, path(1), level(1.15, e));
    const o = osc(t, long, fr, c.robot ? pulse[0] : 'sawtooth', low); o.connect(one); o.connect(two);
    if (growl) osc(t, long, fr.map(([d, q]) => [d, q / 2]), 'sawtooth', band(t, 'lowpass', 1, [[0, 520 * size]], level(growl, e)));
    if (breath) noise(t, long, band(t, 'bandpass', 2, path(1), level(breath * .5, e)));
    if (/^[sfzcthkpx]/.test(s.w)) puff(t, .05, /^[sfzc]/.test(s.w) ? 3600 : 1700, 1500, 1, loud * .16);
  }
  // The last word of something shouted still ends in a real bark
  const arf = (t, f, v) => { const e = env(t, [[0, 0], [.012, v], [.05, v * .8], [.13, 0]], mouth), fr = [[0, f * .9], [.025, f * 1.4], [.12, f * .65]]; for (const [q, x, y] of [[1.6, 420, 900], [4, 1300, 1700]]) osc(t, .13, fr, 'sawtooth', band(t, 'bandpass', q, [[0, x + f * .5], [.035, y + f], [.12, x + f * .5]], e)); };
  // One clear word: oo, ah, oo
  const wow = (t, f, v) => { const fr = [[0, f * .75], [.2, f * 1.2], [.55, f * .6]]; for (const [q, g, a, b] of [[7, 1, 320, 760], [9, .7, 720, 1180], [12, .25, 2300, 2600]]) osc(t, .58, fr, 'sawtooth', band(t, 'bandpass', q, [[0, a], [.2, b], [.36, b], [.56, a]], env(t, [[0, 0], [.05, v * g * 1.7], [.4, v * g * 1.5], [.57, 0]]))); };

  // A scream climbs, shakes, breaks and runs out of breath
  const howl = (t, f, v, dur, oh) => {
    const top = Math.max(430, Math.min(880, f * 2.5)), fr = [[0, top * .55]]; for (let d = .06; d < dur; d += .045) { const k = d / dur; fr.push([d, top * (k < .12 ? .55 + k * 4 : k > .8 ? 1.03 - (k - .8) * 2.4 : 1.03 + k * .12) * (1 + Math.sin(d * 46) * .045 + Math.sin(d * 131) * .025)]); }
    const loud = (g) => [[0, 0], [.05, v * g], [dur * .8, v * g * .9], [dur, 0]]; for (const [q, hz, g] of oh ? [[2.4, 620, 1.7], [4, 1050, 1.1], [7, 2700, .5]] : [[2.4, 980, 1.7], [4, 1500, 1.2], [7, 3000, .7]]) osc(t, dur, fr, 'sawtooth', band(t, 'bandpass', q, [[0, hz * .6], [.12, hz], [dur, hz * .7]], env(t, loud(g))));
    osc(t, dur, fr.map(([d, q]) => [d, q * .5]), 'square', band(t, 'bandpass', 2, [[0, 700]], env(t, loud(.45)))); puff(t, dur, 2300, 1400, .9, v * .4);
  };

  const fx = {
    choir: (t) => { for (const f of [262, 330, 392, 523]) osc(t, 2.2, [[0, f], [2.2, f]], 'sine', env(t, [[0, 0], [.25, .07], [1.7, .05], [2.2, 0]])); }, // the way to Heaven
    thunder: (t) => { puff(t, .2, 4000, 800, 1, 1); puff(t + .1, 2.2, 600, 60, .7, .9, 'lowpass'); blip(t, 60, 30, 1.5, .5, 'sine'); }, // the way down
    whistle: (t) => blip(t, 2400, 500, .32, .3, 'sine'), glass: (t) => { for (let i = 0; i < 16; i++) { const f = 2300 + (i * 977 % 3900); blip(t + (i * 37 % 60) * .011, f, f * .97, .16, .1, 'sine', echo); } puff(t, .28, 6500, 3000, .7, .6); },
    smash: (t) => { blip(t, 120, 24, .9, 1, 'sine'); puff(t, .7, 1500, 70, .6, 1.1, 'lowpass'); blip(t, 75, 30, .45, .5, 'sawtooth'); fx.glass(t + .02); for (let i = 0; i < 6; i++) puff(t + .16 + i * .1, .06, 1500 - i * 150, 300, 1.4, .4); },
    heartbeat: (t) => { for (const d of [0, .24, 1, 1.24]) blip(t + d, 78, 38, .16, .9, 'sine'); }, alarm: (t) => { for (let i = 0; i < 4; i++) blip(t + i * .3, i % 2 ? 620 : 820, i % 2 ? 620 : 820, .26, .22, 'square'); }, sob: (t) => { for (let i = 0; i < 5; i++) osc(t + i * .19, .15, [[0, 640 - i * 40], [.05, 860 - i * 50], [.15, 520 - i * 30]], 'triangle', env(t + i * .19, [[0, 0], [.03, .3], [.15, 0]])); },
    boing: (t) => blip(t, 160, 520, .28, .35, 'square'), pop: (t) => blip(t, 300, 900, .07, .4), thud: (t) => { blip(t, 130, 42, .22, .9, 'sine'); puff(t, .12, 500, 120, .7, .5); },
    slam: (t) => { blip(t, 190, 50, .16, 1, 'sine'); puff(t, .08, 2400, 500, .6, .8); }, whoosh: (t) => puff(t, .45, 300, 2600, 1.4, .45), coin: (t) => { blip(t, 988, 988, .07, .25, pulse[2]); blip(t + .07, 1319, 1319, .38, .25, pulse[2]); },
    rumble: (t) => { puff(t, 2.2, 70, 260, .8, .7, 'lowpass'); blip(t, 38, 70, 2.2, .32, 'sine'); }, boom: (t) => { puff(t, 1.6, 1800, 60, .7, .6, 'lowpass'); blip(t, 160, 28, 1.1, .6, 'sine'); for (let i = 0; i < 9; i++) puff(t + .1 + i * .09, .05, 2600 - i * 180, 700, 2, .28); },
    crickets: (t) => { for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) blip(t + i * .62 + j * .05, 4300, 4200, .03, .16, 'sine'); }, scratch: (t) => { puff(t, .13, 700, 3600, 4, .9); puff(t + .13, .2, 3200, 300, 4, .9); },
    whimper: (t) => { for (const d of [0, .3]) osc(t + d, .26, [[0, 880], [.08, 1180], [.26, 690]], 'triangle', env(t + d, [[0, 0], [.05, .22], [.26, 0]])); }, sparkle: (t) => [1319, 1568, 2093, 2637, 3136].forEach((f, i) => blip(t + i * .06, f, f, .25, .14, 'sine', echo)),
    drag: (t) => { for (let i = 0; i < 12; i++) puff(t + i * .13, .09, 320 + i % 3 * 60, 180, 2, .5); }, typing: (t) => { for (let i = 0; i < 9; i++) puff(t + i * .09 + (i * 7 % 4) * .012, .018, 3200, 1500, 2, .35); }, squeak: (t) => blip(t, 1100, 1900, .09, .25),
    gulp: (t) => { blip(t, 260, 130, .09, .5, 'sine'); blip(t + .1, 150, 330, .1, .45, 'sine'); }, gasp: (t) => { puff(t, .28, 900, 2600, 2, .7); blip(t, 420, 1150, .2, .3, 'sawtooth'); },
    zoom: (t) => { blip(t, 90, 260, .7, .4, 'sawtooth'); blip(t + .7, 250, 70, .8, .4, 'sawtooth'); puff(t, 1.5, 500, 1500, .8, .35); },
    horn: (t) => [[0, 'c5'], [.12, 'e5'], [.24, 'g5'], [.36, 'c6']].forEach(([d, n]) => blip(t + d, hz(n), hz(n), d > .3 ? .5 : .11, .3, pulse[0], echo)), door: (t) => { puff(t, .3, 500, 900, 6, .3); fx.slam(t + .3); },
  };

  const tools = { blip, puff, osc, env, noise, band, pulse, echo, hz, fx, tunes }; // what a pack makes its own sounds with
  // Lofi goes through a worn tape: no bright top, and a pitch that is never quite still
  const tape = ctx.createDelay(.1), warm = ctx.createBiquadFilter(), drift = ctx.createOscillator(), deep = ctx.createGain(); tape.delayTime.value = .02; drift.frequency.value = .55; deep.gain.value = .0014; drift.connect(deep).connect(tape.delayTime); drift.start(when(from)); warm.type = 'lowpass'; warm.frequency.value = 3600; tape.connect(warm).connect(level(.52, tunes));
  const dust = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate), specks = dust.getChannelData(0); for (let i = 0; i < specks.length; i++) specks[i] = h[i % h.length] * .012; for (let i = 0; i < 46; i++) { const a = (h[i * 7] + 1) / 2 * (specks.length - 90) | 0; for (let q = 0; q < 60; q++) specks[a + q] += h[a % 9000 + q] * .5 * Math.exp(-q / 9) * (i % 9 ? .35 : 1); }
  // A tune is lines of notes: a note, - holds it, . is quiet. Drums are k, s and h.
  function tune(name, t, end) {
    const src = st.tunes[name] || KIT.tunes[name]; if (!src) return;
    const [head, ...parts] = src.split('|').map((x) => x.trim()), bpm = parseFloat(head), lofi = /lofi/.test(head), swing = lofi && !/straight/.test(head) ? .24 : 0, bus = lofi ? tape : tunes, step = 30 / bpm, voices = parts.map((p) => { const [kind, ...n] = p.split(/\s+/); return [kind, n]; });
    if (lofi) { const a = Math.max(t, from); if (a < end) soon(a, () => { const s = ctx.createBufferSource(); s.buffer = dust; s.loop = true; s.connect(level(.5, tunes)); s.start(when(a)); s.stop(when(end)); }); }
    voices.forEach(([kind, n]) => {
      for (let i = 0; t + i * step < end - .02; i++) {
        const c = n[i % n.length], at = t + (i + (i % 2) * swing) * step; if (at < from || c === '-' || c === '.') continue;
        soon(at, () => {
        if (kind === 'drum' && lofi) { if (/k/.test(c)) blip(at, 105, 42, .19, .85, 'sine', bus); if (/s/.test(c)) { puff(at + .012, .15, 1300, 700, .5, .42, 'bandpass', bus); blip(at + .012, 210, 150, .07, .16, 'triangle', bus); } if (/h/.test(c)) puff(at, .04, 5200, 4200, .8, i % 4 ? .3 : .44, 'bandpass', bus); return; }
        if (kind === 'drum') { if (/k/.test(c)) blip(at, 150, 44, .14, .75, 'sine', tunes); if (/s/.test(c)) puff(at, .11, 1900, 1400, .6, .5, 'bandpass', tunes); if (/h/.test(c)) puff(at, .03, 8000, 8000, .8, .22, 'highpass', tunes); return; }
        let q = 1; while (n[(i + q) % n.length] === '-' && q < 16) q++;
        const long = min(q * step * .94, end - at), v = { lead: .2, soft: .26, bass: .42, chip: .1, choir: .13 }[kind] || .15;
        // An electric piano, a hummed tune and a bass you feel more than hear
        if (/keys|hum|sub/.test(kind)) return c.split('+').forEach((one, k) => {
          const f = hz(one), a = at + k * .014, hum = kind === 'hum', sub = kind === 'sub', loud = sub ? .36 : hum ? .2 : .115, e = env(a, sub ? [[0, 0], [.02, loud], [long * .7, loud * .7], [long, 0]] : hum ? [[0, 0], [.05, loud], [long * .6, loud * .75], [long + .15, 0]] : [[0, 0], [.012, loud], [.3, loud * .55], [long, loud * .3], [long + .25, 0]], bus);
          if (!sub) e.connect(level(hum ? .5 : .2, echo)); osc(a, long + .26, [[0, f], [long, f]], sub ? 'sine' : 'triangle', e); if (!sub) blip(a, f * (hum ? 2 : 4), f * (hum ? 2 : 4), hum ? .22 : .16, loud * .7, 'sine', e);
        });
        for (const one of c.split('+')) {
          const f = hz(one), e = env(at, kind === 'choir' ? [[0, 0], [.08, v], [long, v * .7], [long + .12, 0]] : [[0, 0], [.008, v], [.09, v * .7], [long, v * (kind === 'chip' ? .1 : .4)], [long + .03, 0]], tunes);
          if (kind === 'lead' || kind === 'soft') { const s = ctx.createGain(); s.gain.value = .5; e.connect(s).connect(echo); }
          osc(at, long + .13, [[0, f], [long, f]], kind === 'bass' || kind === 'soft' ? 'triangle' : kind === 'choir' ? 'sawtooth' : pulse[kind === 'chip' ? 1 : 0], kind === 'choir' ? band(at, 'lowpass', .8, [[0, 700], [long, 2200]], e) : e);
        }
        });
      }
    });
  }
  const music = st.sounds.filter((s) => s.k === 'music');
  music.forEach((m, i) => { if (m.name !== 'off') tune(m.name, m.t, music[i + 1]?.t ?? st.end); });
  for (const s of st.sounds) {
    if (s.t < from) continue;
    soon(s.t, () => {
    if (s.k === 'fx') (fx[s.name] || KIT.sounds[s.name])?.(s.t, tools);
    else if (s.k === 'candle') { const n = max3(3, s.size / 4 | 0, 14); for (let i = 0; i < n; i++) { const f = 520 * 2 ** ((s.up ? i : -i) / 7); blip(s.t + s.dur * i / n, f, f, .06, .2, pulse[2]); } }
    else if (s.k === 'howl') { const [f, v] = known('cast', s.who)?.voice || [240, 1]; howl(s.t, f, v * .8, s.dur, s.oh); }
    else if (s.k === 'word' || s.k === 'wow') { const [f, v, kind] = known('cast', s.who)?.voice || [150 + s.who.length * 37 % 170, 1]; if (s.k === 'wow') wow(s.t, f, v * (s.loud ? .9 : .7)); else { talk(s, f, v, kind); if (s.loud && s.last && !s.mind && !/^(calm|robot|person|moon|cat)$/.test(kind)) arf(s.t + s.dur + .03, f * 1.25, v * .45); } }
    });
  }
  // What a place sounds like
  const places = []; for (let t = 0; t < st.end; t += .1) { const s = st.last('scene', t)?.v; if (s && places.at(-1)?.s !== s) places.push({ s, t }); }
  places.forEach(({ s, t }, i) => {
    const end = places[i + 1]?.t ?? st.end, a = Math.max(t, from); if (end <= a) return;
    soon(a, () => {
    KIT.scenes[s.name]?.sound?.(tools, a, end, s.flags);
    if (s.flags.includes('rain')) noise(a, end - a, band(a, 'bandpass', .5, [[0, 1100]], env(a, [[0, 0], [.3, .07], [end - a - .1, .07], [end - a, 0]])));
    if (s.flags.includes('birds')) for (let b = a + .4; b < end - .3; b += .9 + Math.sin(b * 9) * .4) for (let q = 0; q < 3; q++) blip(b + q * .09, 2700 + Math.sin(b * 31 + q) * 500, 3300, .06, .05, 'sine');
    });
  });
  jobs.sort((a, b) => a[0] - b[0]); let next = 0;
  const work = (to) => { while (next < jobs.length && jobs[next][0] < to) jobs[next++][1](); };
  const live = !ctx.startRendering, ahead = () => work(ctx.currentTime - t0 + from + 5); live ? ahead() : work(until);
  const timer = live && setInterval(ahead, 400);
  return { stop: () => { clearInterval(timer); out.disconnect(); } };
}
const max3 = (a, x, b) => Math.max(a, Math.min(b, x));
