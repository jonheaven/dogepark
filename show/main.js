// The show: reads the script on the page, then paints whatever the timeline says is true right now.
import { story, clamp, ease, mix } from './story.js';
import { sing } from './sound.js';
import * as paper from './paper.js';
import { X, use, at, words, cut, box, hash, FONT, sin, min, max, PI, TAU } from './paper.js';
import { doll, look, stranger, who, read } from './cast.js';
import * as sets from './sets.js';
import { KIT, known, add, packs } from './kit.js';
import { tongue, shown, gapOf, leftward } from './tongue.js';

const el = document.createElement('canvas'), ctx = el.getContext('2d', { alpha: false }), D = document;
el.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;display:block;cursor:pointer;touch-action:manipulation'; D.body.style.cssText = 'margin:0;background:#14121c;overflow:hidden'; D.body.append(el);
let st, W, H, stage, view, grain, sound, audio, t0 = 0, now = 0, mode = 'poster', loading = 1, tongues = [], heard = '';

function size() {
  const d = min(devicePixelRatio || 1, 2), k = min(1, 2560 / (innerWidth * d)); W = el.width = max(2, innerWidth * d * k | 0); H = el.height = max(2, innerHeight * d * k | 0);
  const a = clamp(W / H, 1.15, 2.1), w = min(W, H * a), h = min(H, w / a); stage = { x: (W - w) / 2, y: h < H * .8 ? (H - h) * .32 : (H - h) / 2, w, h };
}
function paperGrain() { const c = D.createElement('canvas'), n = c.width = c.height = 256, x = c.getContext('2d'), im = x.createImageData(n, n); for (let i = 0; i < n * n; i++) { const v = hash(i * .731), w = hash((i >> 2) * 1.37 + 9); im.data.set(v > .5 ? [255, 255, 255, w * 17] : [40, 20, 30, w * 19], i * 4); } x.putImageData(im, 0, 0); grain = ctx.createPattern(c, 'repeat'); }

// Someone else's drawing can go wrong. Then it is left out and named on screen, and the show goes on.
function attempt(name, f) { const m = X.getTransform(); X.save(); try { f(); } catch (e) { const why = `${name} could not be drawn: ${e.message}`; if (!st.problems.includes(why)) st.problems.push(why); while (X.getTransform().a !== m.a && attempt.deep++ < 40) X.restore(); attempt.deep = 0; X.setTransform(m); X.globalAlpha = 1; X.globalCompositeOperation = 'source-over'; } X.restore(); }
attempt.deep = 0;
// Draws only within a window cut in a thing, which may be turned
function inside(p, hole, f) { const m = X.getTransform(); X.save(); X.translate(p.x, p.y + 720); X.rotate(p.turn); X.scale(p.size, p.size); X.translate(0, -720); X.clip(hole()); X.setTransform(m); f(); X.restore(); }
// A whole other place in a small frame, for a TV, a window or a split screen
function mini(name, flags, x, y, w, h, t) { const set = KIT.scenes[name], k = w / 1600; if (!set) return; X.save(); X.beginPath(); X.rect(x, y, w, h); X.clip(); X.translate(x, y); X.scale(k, k); const s = { name, flags, t: 0 }; set.draw({ t, hand: Math.floor(t * 12) / 12, s, st, flags, has: (f) => flags.includes(f), age: t, view: { x: 800, y: 450, w: 1600 }, prop: () => 0 }); X.restore(); }

// Paper bits that come out of something. Each one is born at its own moment and goes the same way every time, so seeking works
function bits(b, e, t) {
  const rate = b.rate || 20, life = b.life || 1.5, from = max(0, Math.floor((t - life - e.t) * rate)), to = Math.floor((min(t, e.end) - e.t) * rate);
  for (let i = from; i <= to; i++) {
    const born = e.t + i / rate, age = t - born; if (age < 0 || age > life) continue;
    const o = e.on ? st.where(e.on, born) : null, ox = o ? o.x + e.x * o.size : e.x, oy = o ? 720 + o.y + (e.on[0] === '#' ? 0 : -100 * o.size) + e.y * o.size : e.y, r = hash(i * 1.37 + e.t), q = hash(i * 2.11 + 5), s = b.spread ?? 200;
    at(ox + ((b.vx || 0) + (r - .5) * s) * age, oy + ((b.vy ?? -200) + (q - .5) * s * .3) * age + (b.g || 0) * age * age / 2, () => b.draw(age / life, i, r, q), (b.spin || 0) * age * (r - .5) * 4);
  }
}
// Two places at once, puppets stand in either half: scene split park store
const half = (part) => (v) => { v.flags.slice(0, 2).forEach((name, i) => { X.save(); X.beginPath(); X.rect(i ? 804 : -800, -900, i ? 1600 : 1596, 2700); X.clip(); X.translate(i ? 400 : -400, 0); KIT.scenes[name]?.[part]?.({ ...v, s: { ...v.s, name, flags: [] }, flags: [], has: () => false }); X.restore(); }); if (part === 'front') sets.flat('#fffaf0', -900, 2700, 796, 8); };
add({ scenes: { split: { draw: half('draw'), front: half('front'), light: half('light') } } });

export function draw(t) {
  const s = st.last('scene', t)?.v || { name: 'title', flags: [], t: 0 }, set = KIT.scenes[s.name], hand = Math.floor(t * 12) / 12;
  const sheet = st.at('paper', t, 1); paper.stock(sheet); use(ctx, 1); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#14121c'; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.beginPath(); ctx.rect(stage.x, stage.y, stage.w, stage.h); ctx.clip();
  let x = st.at('cam.x', t, 800), y = st.at('cam.y', t, 450), w = st.at('cam.w', t, 1600); const led = st.at('follow', t, ''), far = led && st.where(led, t);
  if (led) { x = far.x; if (far.y) y = 450 + far.y; }
  if (led || w < 1600) { const half = w / 2; x = clamp(x, half + (set?.left ?? -60), (set?.right ?? 1660) - half); y = clamp(y, w * .28 + (set?.top ?? -40), 900 - w * .28); }
  const age = t - st.at('shaken', t, -9), amp = st.at('shake', t, 0) * 15 * max(0, 1 - age / 1.5); x += sin(hand * 71) * amp; y += sin(hand * 93 + 2) * amp;
  if (st.effects.some((e) => e.name === 'earthquake' && e.t <= t && t < e.end)) { x += sin(hand * 53) * 10; y += sin(hand * 67 + 1) * 10; } // the ground does not stop
  if (sheet > 1) { const q = Math.floor(t * 8); x += (hash(q) - .5) * 5; y += (hash(q + 7) - .5) * 5; } // old pictures never stand quite still
  const S = min(stage.w / w, stage.h / (w * .5625)); use(ctx, S);
  view = { x, y, S }; ctx.translate(stage.x + stage.w / 2, stage.y + stage.h / 2); ctx.scale(S, S); ctx.translate(-x, -y);
  const v = { t, hand, s, st, flags: s.flags, has: (f) => s.flags.includes(f), age: t - s.t, view: { x, y, w }, prop: (n, k) => st.at('#' + n + (k ? '.' + k : ''), t) };
  if (set) attempt(s.name, () => set.draw(v)); else sets.flat('#ffcf5c', -600, 2100);
  // Everything on stage, back to front. A rider goes just behind what it rides, or shows through its window.
  const show = [], people = st.cast.filter((n) => st.at(n + '.on', t)).map((n) => [n, look(st, n, hand, t)]);
  for (const k of st.things) if (st.at(k, t)) {
    const n = k.slice(1), spec = known('props', n); if (!spec) continue; const p = { ...st.where(k, t), mini, t, hand, st, v, used: people.some(([, q]) => q.z === .5), age: t - st.at(k + '.since', t), get: (q, none = 0) => st.at(k + '.' + q, t, none) }, put = (f) => attempt(n, () => at(p.x, p.y, () => at(0, 720, () => { X.translate(0, -720); f(p); }, p.turn, p.size))), z = p.host ? 2.1 : spec.z ?? 1;
    if (spec.back) show.push([.4, () => put(spec.back)]); show.push([z, () => put(spec.draw)]);
    for (const [r, q] of people) if (q.host === k) { q.done = 1; const hole = spec.seat?.window; show.push([z + (hole ? .01 : -.01), () => hole ? inside(p, hole, () => doll(who(r), q)) : doll(who(r), q)]); }
  }
  for (const [n, p] of people) if (!p.done) show.push([p.z, () => attempt(n, () => doll(who(n), p))]);
  for (const e of st.emits || []) { const b = known('bits', e.kind); if (b && e.t <= t && t < e.end + (b.life || 1.5)) show.push([b.z ?? 3, () => attempt(e.kind, () => bits(b, e, t))]); }
  if (set?.front) show.push([4, () => attempt(s.name, () => set.front(v))]);
  show.sort((a, b) => a[0] - b[0]).forEach(([, f]) => f());
  if (set?.light) attempt(s.name, () => set.light(v));
  for (const e of st.effects) if (e.t <= t && t < e.end) attempt(e.name, () => known('effects', e.name)?.draw({ ...e, t, age: t - e.t, k: e.end > 1e8 ? 0 : (t - e.t) / (e.end - e.t), v }));
  // Doge thoughts
  st.memes.forEach((m, i) => { if (m.t > t || t > m.end) return; const k = ease((t - m.t) / .18), x = m.x < 0 ? 300 + hash(i) * 1000 : m.x, y = m.x < 0 ? 140 + hash(i + 4) * 260 : m.y; at(x, y, () => words(m.text, 0, 0, 92, ['#ffe14d', '#ff6ad5', '#5df2ff', '#8dff6a'][i % 4], { edge: 14, high: 2, turn: (hash(i + 2) - .5) * .16 }), 0, .5 + k * .5); });
  // Where we are in the story, and the names of two halves
  const k = stage.w / 1600, tag = st.at('label', t, ''), sides = st.at('sides', t, ''); ctx.setTransform(1, 0, 0, 1, 0, 0); use(ctx, k); ctx.translate(stage.x, stage.y); ctx.scale(k, k);
  if (tag) { const [text, more] = tag.split('|').map((q) => q.trim()), pop = 1 + .25 * (1 - clamp((t - st.last('label', t).t) / .2)), w = 60 + text.length * 25; at(34, 62, () => { cut(paper.box(0, -38, w, 76, 3), '#ffd75e', 2); words(text, w / 2, 2, 44, '#33222b', { high: 0 }); if (more) { const q = 50 + more.length * 19; at(16, 70, () => { cut(paper.box(0, -26, q, 52, 3), '#33222b', 1.5); words(more, q / 2, 2, 32, '#fffbe8', { high: 0 }); }); } }, 0, pop); }
  let row = 0; for (const m in st.meters) { const n = st.at(m, t, -1), to = st.last(m, t)?.v; if (!(to >= 0)) continue; const f = clamp(n / 100), low = f < .25 && t % .5 < .25; at(1566, 60 + row++ * 74, () => { cut(paper.box(-330, -30, 330, 60, 3), '#33222b', 2); words(st.meters[m], -314, 2, 32, '#fffbe8', { high: 0, align: 'left' }); X.fillStyle = '#5a4450'; X.fillRect(-160, -14, 144, 28); X.fillStyle = low ? '#fff' : f < .25 ? '#e5484d' : f < .6 ? '#ffc53d' : '#5fcf6a'; X.fillRect(-160, -14, 144 * f, 28); }); }
  const pip = st.at('pip', t, ''); if (pip) { const [name, label] = pip.split('|'); cut(paper.box(1034, 34, 532, 312, 2), '#14121c', 3); mini(name, [], 1050, 50, 500, 281, t); X.fillStyle = '#e5484d'; X.fillRect(1050, 296, 500, 35); words(label, 1300, 314, 22, '#fff', { high: 0 }); if (t % 1.2 < .8) { X.fillStyle = '#e5484d'; X.beginPath(); X.arc(1076, 76, 10, 0, TAU); X.fill(); } } // live from somewhere else
  if (sides) sides.split('|').forEach((q, i) => words(q.trim(), 400 + i * 800, 74, 62, i ? '#ff9a8a' : '#9fe8a0', { edge: 14 }));
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const card = st.cards.find((c) => c.t <= t && t < c.end);
  if (card) { const k = stage.w / 1600; use(ctx, k); ctx.translate(stage.x, stage.y); ctx.scale(k, k); const mid = stage.h / k / 2; ctx.fillStyle = '#3b7fb8'; ctx.fillRect(0, 0, 1600, 1600); for (let i = 0; i < 9; i++) at(120 + i * 170, mid + (i % 2 ? 260 : -250), () => cut(paper.blob([[-70, 0], [-30, -60], [40, -50], [80, 10], [30, 60], [-50, 50]]), ['#5a9fd4', '#ffd23f', '#ff8ad4'][i % 3], 1), i); words(card.text, 800, mid, 128, '#fffbe8', { edge: 18, high: 3, turn: -.04 }); ctx.setTransform(1, 0, 0, 1, 0, 0); }
  if (sheet) { ctx.fillStyle = grain; ctx.fillRect(stage.x, stage.y, stage.w, stage.h); }
  if (sheet > 1) aged(t);
  const f = st.at('fade', t); if (f > 0) { ctx.fillStyle = `rgba(10,8,16,${f})`; ctx.fillRect(stage.x, stage.y, stage.w, stage.h); }
  ctx.restore();
  const line = st.lines.findLast((l) => l.t <= t && t < l.end); if (line) (line.mind && st.at(line.who + '.on', t) ? thought : subtitle)(shown(line, chosen()), t);
}

// The language somebody watches in. The words come from the page, or from the chain with #es=<inscription id> behind the address
const chosen = () => tongues.find((q) => q.code === heard), home = () => st?.spoken || 'en', codes = () => [...new Set([home(), ...tongues.map((q) => q.code)])];
const called = (c) => tongues.find((q) => q.code === c)?.name || (c === 'en' ? 'English' : c);
function speakAs(code) { heard = codes().includes(code) ? code : home(); paper.speakIn(chosen()?.signs || {}); }
const theirs = () => { const all = codes(); for (const l of navigator.languages || [navigator.language || '']) { const c = l.toLowerCase(), hit = all.find((q) => q === c) || all.find((q) => q.split('-')[0] === c.split('-')[0]); if (hit) return hit; } return home(); };
let pill; // where to tap for another language: on the poster, on pause and at the end
function choice() {
  pill = 0; if (codes().length < 2) return; const k = max(stage.w / 1600, min(W, H) / 1100), text = called(heard), y = min(H - 44 * k, stage.y + stage.h - 46 * k);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = `700 ${34 * k}px ${FONT}`; const w = ctx.measureText(text).width / k + 104, x = stage.x + stage.w - (w / 2 + 26) * k; use(ctx, k); pill = { x: x - w * k / 2, y: y - 36 * k, w: w * k, h: 72 * k };
  at(x, y, () => { cut(paper.box(-w / 2, -32, w, 64, 2), '#fffaf0', 2); cut(paper.oval(-w / 2 + 38, -2, 21, 16), '#33222b', 0); X.fillStyle = '#33222b'; X.fill(paper.poly([[-w / 2 + 28, 8], [-w / 2 + 42, 10], [-w / 2 + 26, 24]])); words(text, 26, 2, 34, '#33222b', { high: 0 }); }, 0, k);
}
// Words into rows, as many as fit
function lay(list, rows, wide, gap) {
  let long = 0; list.forEach((q, i) => { const n = ctx.measureText(q).width, g = i ? gap * gapOf(list[i - 1], q) : 0; if (long && long + g + n > wide) { rows.push([]); long = 0; } else if (long) long += g; rows.at(-1).push([q, i, long, n]); long += n; });
  if (leftward(list)) for (const r of rows) { const all = r.at(-1)[2] + r.at(-1)[3]; for (const q of r) q[2] = all - q[2] - q[3]; r.wide = all; }
}
const across = (r) => r.wide ?? r.at(-1)[2] + r.at(-1)[3];

// What somebody thinks hangs over their head in a cloud, and the world goes a little quiet
const clouds = {}, puffs = (a, b, r) => clouds[[a, b]] ??= (() => { const p = new Path2D(paper.box(-a, -b, a * 2, b * 2)), n = Math.round((a + b) / 24) + 4; for (let i = 0; i < n; i++) { const q = (i + .5) / n * TAU, c = Math.cos(q), d = sin(q), z = r * (.86 + hash(i * 3 + a) * .34); p.addPath(paper.oval(Math.sign(c) * Math.abs(c) ** .55 * a | 0, Math.sign(d) * Math.abs(d) ** .55 * (b - r * .3) | 0, z | 0)); } return p; })();
function thought(l, t) {
  const px = max(stage.w * .036, min(W, H) * .034), k = px / 58, born = ease((t - l.t) / .22), gone = clamp((l.end - t) / .15), rows = [[]], gap = px * .28, wide = min(stage.w * .5, px * 11); let w = 0;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = .2 * min(born, gone); ctx.fillStyle = '#1a1838'; ctx.fillRect(stage.x, stage.y, stage.w, stage.h); ctx.globalAlpha = 1;
  ctx.font = `700 ${px}px ${FONT}`; lay(l.list, rows, wide, gap); w = max(...rows.map((r) => r.at(-1)[2] + r.at(-1)[3]));
  const p = st.where(l.who, t), X0 = stage.x + stage.w / 2, Y0 = stage.y + stage.h / 2, hx = X0 + (p.x - view.x) * view.S, r = p.size * view.S, hy = Y0 + (720 + p.y - (st.at(l.who + '.body', t) === 2 ? 60 : 175) * p.size - view.y) * view.S;
  const wide0 = Math.round(w / 2 / k) + 14, high0 = rows.length * 36, puff = 50, a = (wide0 + puff * 1.12) * k, b = (high0 + puff * .82) * k, m = px * .35, fit = (v, lo, hi) => (lo > hi ? (lo + hi) / 2 : clamp(v, lo, hi)), up = hy - 105 * r - b * 2 > stage.y + m, side = hx > X0 ? -1 : 1; // over the head, or next to it when there is no room
  const cx = fit(hx + side * (up ? a * .55 : 105 * r + a), stage.x + a + m, stage.x + stage.w - a - m), cy = fit(up ? hy - 118 * r - b : hy - 150 * r, stage.y + b + m, stage.y + stage.h - b - m);
  use(ctx, k); const cloud = puffs(wide0, high0, puff);
  const tx = hx - Math.sign(hx - cx || 1) * 20 * r, ty = up ? hy - 88 * r : hy - 40 * r, ex = up ? fit(tx, cx - a * .7, cx + a * .7) : cx + Math.sign(hx - cx) * a, ey = up ? cy + b * 1.1 : cy;
  ctx.globalAlpha = gone; for (const [f, s] of [[.72, .2], [.32, .34]]) at(ex + (tx - ex) * f, ey + (ty - ey) * f, () => cut(paper.oval(0, 0, 40), '#fffaf0', 1.4), 0, k * s * 1.7 * born);
  at(cx, cy + sin(t * 1.7) * px * .05, () => { cut(cloud, '#fffaf0', 2.2); }, 0, k * (.6 + .4 * born)); ctx.font = `700 ${px}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#3a2c44'; ctx.direction = leftward(l.list) ? 'rtl' : 'ltr';
  rows.forEach((row, q) => { const all = across(row); for (const [word, i, x, n] of row) { ctx.globalAlpha = gone * born * clamp((t - l.when[i] + .03) / .12); ctx.fillText(word, cx - all / 2 + x + n / 2, cy + (q - (rows.length - 1) / 2) * px * 1.22 + sin(t * 1.7) * px * .05); } }); ctx.globalAlpha = 1; ctx.direction = 'ltr';
}

// Long ago: the colours have gone, the sheet is rough, somebody folded it once, and the corners are dark
let worn = {}; // the grain, the folds and the corners are always the same, so they are drawn once
function wear() {
  const w = Math.ceil(stage.w), h = Math.ceil(stage.h), id = w + 'x' + h; if (worn.id === id) return worn.c; const c = D.createElement('canvas'), q = c.getContext('2d'), k = w / 1600; c.width = w; c.height = h; worn = { id, c };
  const all = (z) => { q.save(); q.scale(z, z); q.fillStyle = grain; q.fillRect(0, 0, w / z, h / z); q.restore(); }; all(2.6 * k); all(1.2 * k); all(2.1 * k);
  const crease = (...p) => { for (const [d, ink] of [[0, '#fff3d8'], [3 * k, '#3a2010']]) { q.strokeStyle = ink; q.beginPath(); p.forEach(([a, b], i) => q[i ? 'lineTo' : 'moveTo'](a * w + d, b * h + d)); q.stroke(); } };
  q.lineWidth = 2.4 * k; q.globalAlpha = .34; crease([.335, 0], [.33, .4], [.338, 1]); crease([.668, 0], [.672, .55], [.666, 1]); crease([0, .505], [.33, .5], [.67, .507], [1, .5]); q.globalAlpha = 1;
  const g = q.createRadialGradient(w / 2, h / 2, h * .42, w / 2, h / 2, w * .66); g.addColorStop(0, '#2a140600'); g.addColorStop(1, '#2a1406b8'); q.fillStyle = g; q.fillRect(0, 0, w, h); return c;
}
function aged(t) {
  const all = (how, a, c) => { ctx.globalCompositeOperation = how; ctx.globalAlpha = a; ctx.fillStyle = c; ctx.fillRect(stage.x, stage.y, stage.w, stage.h); };
  all('color', .5, '#a8743c'); all('multiply', .5 + hash(Math.floor(t * 8)) * .06, '#f3d9a6'); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; ctx.drawImage(wear(), stage.x, stage.y, stage.w, stage.h);
}

// Subtitles arrive with the barks, in the colour of whoever is barking
function subtitle(l, t) {
  const below = H - stage.y - stage.h > H * .16, px = below ? min(W * .075, H * .05) : min(stage.w * .042, stage.h * .077), wide = stage.w * .9; use(ctx, px / 46);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = `700 ${px}px ${FONT}`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.direction = leftward(l.list) ? 'rtl' : 'ltr'; const gap = px * .3, rows = [[]]; lay(l.list, rows, wide, gap);
  const y = below ? stage.y + stage.h + px * 1.5 : stage.y + stage.h - px * (.95 + (rows.length - 1) * 1.25);
  rows.forEach((r, q) => { const all = across(r); for (const [w, i, x, n] of r) { const k = clamp((t - l.when[i] + .03) / .09); if (!k) continue; ctx.save(); ctx.globalAlpha = k; ctx.translate(W / 2 - all / 2 + x + n / 2, y + q * px * 1.25 + (1 - k) * px * .3); if (/(.)\1{3,}/i.test(w)) { ctx.translate(sin(t * 83 + i) * px * .09, sin(t * 71) * px * .09); ctx.scale(1.3, 1.3); } ctx.scale(1.18 - .18 * k, 1.18 - .18 * k); ctx.textAlign = 'center'; ctx.strokeStyle = '#1b121b'; ctx.lineWidth = px * .27; ctx.strokeText(w, 0, 0); ctx.fillStyle = known('cast', l.who)?.say || '#fff'; ctx.fillText(w, 0, 0); ctx.restore(); } }); ctx.direction = 'ltr';
}
function invite() { const k = stage.w / 1600, x = stage.x + stage.w * .5 + 330 * k, y = stage.y + stage.h - 190 * k; ctx.setTransform(1, 0, 0, 1, 0, 0); use(ctx, k); at(x, y, () => { cut(paper.oval(0, 0, 74), '#ffd75e', 3); ctx.fillStyle = '#2a1a26'; ctx.fill(paper.poly([[-22, -36], [-22, 36], [40, 0]])); }, 0, k); }
function button(text) { const k = min(W, H) / 900, x = W / 2, y = stage.y + stage.h * .5; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#14121c88'; ctx.fillRect(0, 0, W, H); use(ctx, k); at(x, y, () => { cut(paper.oval(0, 0, 104), '#ffd75e', 3); ctx.fillStyle = '#2a1a26'; ctx.fill(paper.poly([[-32, -50], [-32, 50], [54, 0]])); words(text, 0, 176, 58, '#fffbe8', { edge: 12 }); }, 0, k); }
function troubles() { if (!st.problems.length || window.park.quiet) return; // a page that lists them itself is quiet
  ctx.setTransform(1, 0, 0, 1, 0, 0); const px = max(14, H / 40); ctx.fillStyle = '#c0282dee'; ctx.fillRect(0, 0, W, px * (st.problems.length + 1.4) * 1.3); ctx.font = `600 ${px}px sans-serif`; ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.fillStyle = '#fff'; ['I did not understand:', ...st.problems].forEach((p, i) => ctx.fillText(p, px, px * (.4 + i) * 1.3)); }

const clock = () => (audio ? audio.currentTime - (audio.outputLatency || 0) : performance.now() / 1000);
function play(from = 0) {
  sound?.stop(); sound = null;
  try { audio ??= new AudioContext(); audio.resume(); } catch { audio = 0; }
  t0 = clock() + .12; if (audio) sound = sing(audio, st, audio.currentTime + .12, from); t0 -= from; mode = 'play'; now = from;
}
function pause() { if (mode === 'play') { mode = 'pause'; if (audio) audio.suspend(); else t0 = clock() - t0; } else if (mode === 'pause') { mode = 'play'; if (audio) audio.resume(); else t0 = clock() - t0; } else play(mode === 'still' ? now : 0); paint(); }
function paint() { if (loading) return; draw(mode === 'poster' ? min(st.poster, st.end) : now); const own = !window.park.plain; if (own && mode === 'poster') invite(); if (own && mode === 'pause' && !window.park.hold) button('paused'); if (own && mode === 'over') button('again'); pill = 0; if (own && /poster|pause|over/.test(mode) && !window.park.hold) choice(); troubles(); }
function frame() { if (mode === 'play') { now = clamp(clock() - t0, 0, st.end); if (now >= st.end) { mode = 'over'; now = st.end - .02; } paint(); } requestAnimationFrame(frame); }

const swap = () => { const all = codes(); speakAs(all[(all.indexOf(heard) + 1) % all.length]); paint(); };
el.onclick = (e) => { const k = W / innerWidth, x = e?.clientX * k, y = e?.clientY * k; if (pill && x > pill.x && x < pill.x + pill.w && y > pill.y && y < pill.y + pill.h) return swap(); mode === 'over' ? play() : pause(); };
addEventListener('keydown', (e) => { if (e.key === ' ') { e.preventDefault(); el.onclick(); } if (e.key === 'l' && !loading) swap(); const d = { ArrowLeft: -5, ArrowRight: 5 }[e.key]; if (d && !loading) play(clamp(now + d, 0, st.end - .1)); });
addEventListener('resize', () => { size(); paint(); }); D.addEventListener('visibilitychange', () => { if (D.hidden && mode === 'play') pause(); });

// Packs and pictures come from the chain, by inscription id, before the story starts
const ID = /^[0-9a-f]{64}i\d+$/i, failed = [];
// A busy server gets asked again, one that never answers is given up on, and nothing is fetched twice
const once = {}, nap = (ms) => new Promise((ok) => setTimeout(ok, ms));
async function ask(id, as) { for (let i = 0; ; i++) { let r; try { r = await fetch('/content/' + id, { signal: AbortSignal.timeout(25000) }); if (r.ok) return await r[as](); } catch (e) { if (i > 1) throw new Error('nobody answered'); } if (r && r.status < 500 && r.status !== 429 || i > 1) throw new Error('not found'); await nap(700 * (i + 1)); } }
const get = (id, as = 'text') => once[id + as] ??= ask(id, as);
// What is on screen until the story can start: how far it is, and what it waits for. Nothing for the first moment, most shows are there by then
const wait = { text: 'setting up the park', part: 0 }, opened = performance.now();
function busy(text, part) { wait.text = text; wait.part = Math.max(wait.part, Math.min(part, 1)); }
function curtain() {
  if (!loading) return; const t = (performance.now() - opened) / 1000, px = max(15, min(W / 26, H / 16)), w = min(W * .62, px * 20), x = W / 2 - w / 2, y = H / 2; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.fillStyle = '#14121c'; ctx.fillRect(0, 0, W, H);
  if (t > .3) { ctx.font = `700 ${px}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff3d8'; ctx.fillText(wait.text, W / 2, y - px * 1.6, W * .92); for (const [q, c] of [[1, '#3a3346'], [max(.04, wait.part), '#ffd75e']]) { ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(x, y, w * q, px * .6, px * .3); ctx.fill(); }
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(W / 2 + (i - 1) * px, y + px * 2 - Math.abs(sin(t * 4 - i * .7)) * px * .5, px * .2, 0, 7); ctx.fill(); } }
  setTimeout(curtain, 60);
}
async function plug(text, name) {
  try {
    if (text.startsWith('deflate:')) text = await new Response(new Blob([Uint8Array.from(atob(text.slice(8).trim()), (c) => c.charCodeAt())]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();
    await new Function('park', text)(window.park);
  } catch (e) { failed.push(`the pack ${name} did not load: ${e.message}`); }
}
const had = {}, borrow = (id) => had[id] ??= get(id).then((text) => plug(text, id.slice(0, 8)), (e) => { failed.push(`the pack ${id.slice(0, 8)} could not be loaded: ${e.message}`); }); // a pack may build on another pack
async function load(text) {
  // Everything from the chain is asked for at once, and put in place in the order of the script
  const want = [...new Set([...text.matchAll(/^\s*use\s+(\S+)/gm)].map((m) => m[1]).filter((id) => ID.test(id)))], pictures = [...text.matchAll(/^\s*image\s+(\w+)\s+(\S+)(?:\s+(\d+))?/gm)], total = want.length + pictures.length; let there = 0;
  const come = () => { there++; busy(`${there} of ${total} things for the stage`, .6 * there / total); }; if (total) busy(`0 of ${total} things for the stage`, 0);
  for (const id of want) get(id).then(come, come); for (const [, , id] of pictures) if (ID.test(id)) get(id, 'blob').then(come, come); else come();
  const own = [...D.querySelectorAll('script[type="text/doge-pack"]')], voices = own.filter((s) => s.id === 'voices'); for (const s of own) if (s.id !== 'voices') await plug(s.textContent, s.id || 'on this page');
  const talking = (async () => { for (const s of voices) { busy('the voices are on their way', .6); await plug(s.textContent, s.id); } })();
  for (const id of want) await borrow(id);
  await Promise.all(pictures.map(async ([, name, id, w = 300]) => {
    try { if (!ID.test(id)) throw new Error('that is not an inscription id'); const i = new Image(); i.src = URL.createObjectURL(await get(id, 'blob')); await i.decode(); picture(name, i, +w); } catch (e) { failed.push(`the picture ${name} did not load: ${e.message}`); add({ props: { [name]: { draw() {} } } }); }
  }));
  await talking;
}
// Any picture inscription as a thing on stage, on a paper card, standing on the ground unless it is given a height
function picture(name, i, w) { const h = w * i.height / i.width, small = i.width < 200; add({ props: { [name]: { z: 1.5, draw: () => { cut(box(-w / 2 - 10, 720 - h - 20, w + 20, h + 20, 2), '#fffaf0', 2); X.imageSmoothingEnabled = !small; X.drawImage(i, -w / 2, 720 - h - 10, w, h); X.imageSmoothingEnabled = true; } } } }); }

// Another script on the same stage, for a page where you write one: the packs stay, the story starts over
const dress = () => { st.credit = 'every bark, note and drawing is code on Dogecoin'; const by = packs.map((p) => p.name + (p.by && ' by ' + p.by)); if (by.length) st.thanks = 'packs: ' + by.join(', '); };
function tell(text) { if (mode === 'play') sound?.stop(); sound = null; st = story(text); st.failed = failed; dress(); speakAs(heard); return st; }

async function start() {
  const hash = location.hash.slice(1).split('&'), id = hash.find((q) => ID.test(q)) || '', on = (t) => t.match(/<script type="?text\/dogepark"?>([^]*?)<\/script>/)?.[1] ?? t; let text = D.querySelector('script[type="text/dogepark"]')?.textContent || 'title Doge Park\nscene title\nwait 6';
  use(ctx, 1); size(); curtain(); if (ID.test(id)) try { text = on(await get(id)); } catch { /* keep the script on the page */ }
  for (const s of D.querySelectorAll('script[type="text/dogepark-words"]')) tongues.push(tongue(s.textContent));
  for (const q of hash) { const [c, from] = q.split('='); if (ID.test(from || '')) try { const w = tongue(await get(from)); w.code ||= c; tongues = tongues.filter((o) => o.code !== w.code).concat(w); } catch { failed.push(`the words ${c} could not be found`); } }
  await load(text); st = story(text); const ask = hash.find((q) => /^[a-z]{2,3}(-\w+)?(=|$)/.test(q))?.split('=')[0]; speakAs(ask || theirs()); st.problems.unshift(...failed);
  st.failed = failed; dress();
  loading = 0; paperGrain(); paint(); frame(); window.park.up = 1; window.park.ready?.(); D.fonts?.ready.then(paint);
}
// What a page can ask the show, and everything a pack may draw and play with
window.park = Object.assign({ get length() { return st.end; }, get story() { return st; }, show: (t) => { mode = 'still'; now = t; draw(t); troubles(); }, play, pause, sing, get mode() { return mode; }, get waiting() { return loading ? wait : null; }, get now() { return now; }, get audio() { return audio; }, get languages() { return codes().map((code) => ({ code, name: called(code) })); }, get language() { return heard; }, set language(c) { speakAs(c); paint(); } },
  { version: 1, busy, plain: 0, tell, packs, add, use: borrow, kit: KIT, X: ctx, clamp, ease, mix, doll, who, stranger, read, mini, get }, sets, Object.fromEntries(Object.entries(paper).filter(([k]) => !['X', 'S', 'use'].includes(k))));
D.readyState === 'loading' ? D.addEventListener('DOMContentLoaded', start) : start();
