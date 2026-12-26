// Voices that say words out loud. Put `aloud`, a voice and how the line sounds in front of any line, and it is said for real
// instead of mumbled:
//   aloud adam hi ɡˈɑt ɐ ʤˈɑb.
//   narrator: he got a job.
// After the voice may come a number, higher and quicker above 1, deeper and slower below: aloud fenrir 1.2 ...
// Two names with a + are a voice in between: aloud lewis+michael ... And `robot` puts it in a tin can: aloud adam .86 robot ...
// Without a name it is adam. The speech is worked out on the watcher's own device, ahead of time. When a line is not ready
// in time the show holds its breath, once and long enough: it knows how fast this device is, and goes on when the rest will be ready
// in time. What still comes too late is mumbled. Where a device cannot do it at all, everything is, so an episode always plays.
// The speech itself comes from Chotu-TTS (scripts/chotu-tts), which is loaded just before this. The builds put breath.js in front.
const { add, kit } = park, all = [globalThis.ChotuTTS, globalThis.ChotuES].filter(Boolean), tts = all[0], SOUNDS = tts.sounds, RATE = tts.rate; // Spanish has a library of its own, a page may have both
const whose = (who) => all.find((a) => a.voices.includes(who.split('+')[0])) || tts;
const clips = {}, doing = new Set(), open = typeof document !== 'undefined'; let asked = [], pending = 0, dead = 0, from = 0, waiting = [], held, since, pace = 0, hush = 0;

const weight = (l) => l.said.length + 30 * breaths(l.said).length; // a short line costs nearly as much as a long one
const done = (id, pcm) => { clips[id] = pcm; doing.delete(id); for (const l of asked) if (l.id === id) { settle(l); l.late?.(); l.late = 0; } heard(); next(); };
const never = () => { dead = 1; for (const l of asked) if (!clips[l.id]) quiet(l, 0); heard(); };
// What is needed soonest goes first. A line that was rewritten meanwhile is never made, so writing stays quick
const missing = () => (dead ? [] : asked.filter((l) => !clips[l.id]));
function next() {
  if (!open || dead) return; const at = park.mode === 'play' || held ? park.now - 1 : from;
  while (doing.size < tts.helpers) { const all = missing().filter((l) => !doing.has(l.id)), l = all.find((q) => q.t >= at) || all[0]; if (!l) return; doing.add(l.id); const list = breaths(l.said), began = performance.now(), many = doing.size; Promise.all(list.map((q) => whose(l.who).make(q.said.replace(/_/g, ' '), { voice: l.who }))).then((all) => { const mine = (performance.now() - began) / weight(l) / many; pace = pace ? pace * .7 + mine * .3 : mine; done(l.id, joined(all, list, RATE, l.pitch)); }, never); }
}
// Somebody waits for the lines between a and z. When only the start matters, it is enough that the rest will be there in time
function heard() { waiting = waiting.filter(([a, z, ok, start]) => { const lack = missing().filter((l) => l.t >= a && l.t < z); return lack.length && !(start && pace && lack[0].t > a + .4 && behind() < .1) ? 1 : ok(); }); }
const until = (a, z, start) => new Promise((ok) => { waiting.push([a, z, ok, start]); heard(); });
// How many seconds the voices are behind: when each missing line will be made at this speed, against when it is due
const behind = () => { let work = 0, late = 0; for (const l of missing()) { if (l.t < park.now - .1 || l.gave) continue; work += weight(l) * pace / 1000; late = Math.max(late, work - (l.t - park.now)); } return late; };
const PATIENCE = 12000, dots = () => { const { X } = park, c = X.canvas, k = Math.max(c.width / 60, 12), n = performance.now() / 300 % 4 | 0; X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = 1; X.fillStyle = '#14121c'; X.beginPath(); X.roundRect(k, k, k * 4.6, k * 1.8, k * .9); X.fill(); for (let i = 0; i < 3; i++) { X.fillStyle = i < n ? '#ffd75e' : '#5a5266'; X.beginPath(); X.arc(k * (2.1 + i * 1.2), k * 1.9, k * .32, 0, 7); X.fill(); } X.restore(); };
// A line that is not ready when it is due: everybody waits for it, but not forever
if (open) setInterval(() => {
  if (held && park.mode !== 'pause') { held = 0; park.hold = 0; } if (park.mode === 'still' && waiting.some((w) => w[3])) return dots(); // somebody jumped
  if (held) { const tired = performance.now() - since > PATIENCE; if (!dead && !tired && (!clips[held.id] || behind() > .1)) return dots(); if (document.hidden) return; if (tired) hush = performance.now() + 20000; if (!clips[held.id]) mumble(held); held = 0; park.hold = 0; if (park.mode === 'pause') park.pause(); return; }
  if (park.mode !== 'play') return; const l = asked.find((q) => q.line && !q.gave && !clips[q.id] && !dead && q.t > park.now - .1 && q.t < park.now + .35); if (l && performance.now() < hush) mumble(l); else if (l) { held = l; since = performance.now(); park.hold = 1; park.pause(); next(); }
}, 60);

const mumble = (l) => { l.gave = 1; l.late = 0; quiet(l, 0); }; // this one goes by without its voice
const long = (l) => clips[l.id].length / RATE / l.pitch;
const quiet = (l, on) => { for (const s of l.words || []) s.k = on ? 'said' : s.was; };
// The clip is there: its words show up as they are said, and the mouth moves while there is a voice to hear
function settle(l) {
  if (!l.line || (park.mode === 'play' && l.t < park.now)) return; quiet(l, 1);
  const { line } = l, pcm = clips[l.id], all = long(l), parts = l.said.split(' '), size = (p) => p.length + (/,$/.test(p) ? 3 : 0), stops = breaths(l.said), still = stops.reduce((n, q) => n + q.gap, 0), sum = parts.reduce((n, p) => n + size(p), 0); let n = 0, rest = 0, b = 0, left = 0;
  if (parts.length === line.when.length) { line.when = parts.map((p) => { if (!left && stops[b]) { rest += stops[b].gap; left = stops[b++].count; } const t = l.t + .06 + rest + (all - .1 - still) * n / sum; n += size(p); left = Math.max(0, left - 1); return t; }); line.done = l.t + all; }
  if (l.lips) return; l.lips = 1; const st = l.st, step = RATE / 100 | 0, loud = []; for (let i = 0; i < pcm.length; i += step) { let e = 0; for (let q = i; q < i + step && q < pcm.length; q++) e += pcm[q] ** 2; loud.push(Math.sqrt(e / step)); }
  const top = Math.max(...loud); for (const s of l.mouth) s.k = 'shut';
  for (let i = line.mind ? loud.length : 0; i < loud.length;) { if (loud[i] < top * .2) { i++; continue; } st.sounds.push({ t: l.t + .04 + i / 100 / l.pitch, k: 'bark', who: line.who, loud: l.loud && loud[i] > top * .4, soft: loud[i] < top * .4 }); i += Math.max(8, 12 * l.pitch | 0); }
}
// The show has read the whole script: find the line that follows each `aloud`
function meet() {
  pending = 0; for (const id in clips) if (Object.keys(clips).length > 160 && !asked.some((l) => l.id === id)) delete clips[id];
  const st = park.story, seen = new Set(); if (st?.lines) for (const l of asked) {
    l.line = st.lines.find((q) => q.t === l.t && !seen.has(q)); if (!l.line) continue; seen.add(l.line); l.st = st; l.loud = /!/.test(l.line.list.join(''));
    const mine = st.sounds.filter((s) => s.who === l.line.who && s.t >= l.t && s.t < l.line.end); l.words = mine.filter((s) => /^(word|wow|howl)$/.test(s.k)); l.mouth = mine.filter((s) => s.k === 'bark'); for (const s of l.words) s.was = s.k; if (open && !dead) quiet(l, 1); if (clips[l.id]) settle(l);
  }
  next(); heard();
}
// Plays the clip at the right moment. The show's own tools know when that is but do not say, so a stand-in listens
function sayIt(id) { return (t, tools) => {
  const l = asked.find((q) => q.id === id && q.t === t); if (!l || l.gave || (!clips[id] && dead)) return;
  const out = tools.env(t, [[0, l.loud ? 1.35 : 1.15]]), ctx = out.context; let when = 0;
  ctx.createGain = () => ({ gain: { setValueAtTime: (_, w) => { when = w; } }, connect() {} }); try { tools.env(t, [[0, 0]]); } finally { delete ctx.createGain; }
  const start = () => {
    const pcm = clips[id], b = ctx.createBuffer(1, pcm.length, RATE), s = ctx.createBufferSource(), at = when + .04, missed = Math.max(0, ctx.currentTime - at); b.getChannelData(0).set(pcm); s.buffer = b; s.playbackRate.value = l.pitch;
    if (l.robot) { const ring = ctx.createGain(), o = ctx.createOscillator(), deep = ctx.createGain(), tin = ctx.createDelay(.05), more = ctx.createGain(); ring.gain.value = .35; deep.gain.value = .65; o.type = 'square'; o.frequency.value = 52; o.connect(deep).connect(ring.gain); o.start(at); o.stop(at + long(l) + .1); tin.delayTime.value = .009; more.gain.value = .6; s.connect(ring).connect(out); s.connect(tin).connect(more).connect(out); }
    else if (l.line?.mind) { const near = ctx.createBiquadFilter(), low = ctx.createGain(); near.type = 'lowpass'; near.frequency.value = 2400; low.gain.value = .3; s.connect(near).connect(out); if (tools.echo) near.connect(low).connect(tools.echo); } // a thought: closer, softer, with a small room around it
    else s.connect(out);
    if (tools.tunes) { tools.tunes.gain.setTargetAtTime(l.line?.mind ? .16 : .3, Math.max(at, ctx.currentTime), .08); tools.tunes.gain.setTargetAtTime(.5, at + long(l) + .1, .3); } // the music makes room
    if (missed < 1) s.start(Math.max(at, ctx.currentTime), missed * l.pitch);
  };
  if (clips[id]) start(); else l.late = start;
}; }
const known = (n) => all.some((a) => n.split('+').every((q) => a.voices.includes(q)));
function split(words) { const w = [...words], l = { who: known(w[0] || '') ? w.shift() : tts.voices[0], pitch: 1, robot: 0 }; if (/^\d*\.?\d+$/.test(w[0])) l.pitch = Math.max(.5, Math.min(2, +w.shift())); if (w[0] === 'robot') { l.robot = 1; w.shift(); } l.said = w.join(' '); l.id = `aloud ${l.who} ${l.said}`; return l; }
add({ name: 'aloud', by: 'doginals.lol, voices: ' + all.map((a) => (a === globalThis.ChotuES ? 'Chotu-TTS-ES by Keiner-dev' : 'Chotu-TTS by KingNish')).join(', '), commands: { aloud(words, show) {
  const l = split(words), odd = [...l.said].find((c) => c !== '_' && !SOUNDS.includes(c)); if (!l.said) return show.trouble('aloud needs the sounds of the line after it.'); if (odd) return show.trouble(`aloud does not know the sound ${odd}`);
  kit.sounds[l.id] ??= sayIt(l.id); if (!pending) { pending = 1; asked = []; queueMicrotask(meet); }
  l.t = show.t; asked.push(l); show.sound(l.id);
} } });
park.aloud = { voices: all.flatMap((a) => a.voices), clips, seconds: (t) => { const l = asked.find((q) => q.t === t); return l && clips[l.id] ? long(l) : 0; }, ready: () => until(-1, 1e9), soon: (t) => { from = t; next(); return until(t - .05, t + 6, 1); } };
// The first lines are made before the show opens
if (open) { const first = [...(document.querySelector('script[type="text/dogepark"]')?.textContent || '').matchAll(/^\s*aloud\s+(.+)$/gm)].slice(0, 3).map((m) => split(m[1].trim().split(/\s+/))).filter(({ said }) => said && ![...said].some((q) => q !== '_' && !SOUNDS.includes(q))); if (first.length) {
  const tell = () => { if (waiting.length || !Object.keys(clips).length) { park.busy?.('everybody is clearing their throat', .7 + .3 * first.filter((l) => clips[l.id]).length / first.length); setTimeout(tell, 100); } }; tell();
  for (const l of first) asked.push({ ...l, t: 0 }); next(); return Promise.race([park.aloud.ready(), new Promise((ok) => setTimeout(ok, 12000))]);
} }
