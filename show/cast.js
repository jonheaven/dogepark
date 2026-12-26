// The puppets. Feet are at 0,0 and up is minus. Everyone is the same doll with other colours, ears and hats.
import { X, sin, cos, min, max, abs, PI, TAU, blob, both, box, oval, poly, cut, at, line, words, hash } from './paper.js';
import { MOODS } from './story.js';
import { KIT, known, add } from './kit.js';

const CAST = {
  doge: { skin: '#e2a552', pale: '#fff1d8', ear: '#c98a3c', wear: ['tag'], say: '#ffd75e', voice: [225, 1.1, 'soft'] },
  bork: { skin: '#3a3338', pale: '#e8c090', ear: '#29242a', brow: '#d59a58', wear: ['shades', 'cap'], big: 1.06, say: '#ff9a8a', voice: [122, .85, 'gruff'] },
  floof: { skin: '#fbf4e8', pale: '#ffffff', ear: '#f2d9d0', big: .68, wear: ['beanie'], say: '#9fe8ff', voice: [440, .95, 'tiny'] },
  rug: { cat: 1, skin: '#8b8d9e', pale: '#dfe0ea', ear: '#6f7184', wear: ['tie'], big: .98, say: '#d9b3ff', voice: [262, 1.1, 'cat'] },
  narrator: { say: '#ffffff', voice: [112, .8, 'calm'] }, // never on stage, only heard
  moon: { draw: (p) => moon(p), say: '#e6e9ff', voice: [92, .9, 'moon'] },
};
const FROM = [['#e2a552', '#fff1d8'], ['#3a3338', '#e8c090'], ['#fbf4e8', '#fff'], ['#b9693a', '#ffe9cf'], ['#d8b98a', '#fff6e6'], ['#8a5a3c', '#f4d9b8']];
export const stranger = (i) => ({ skin: FROM[i % 6][0], pale: FROM[i % 6][1], ear: '#7a4a30', brow: i % 6 === 1 ? '#d59a58' : 0, big: .62 + hash(i) * .28 });
export const who = (n) => known('cast', n) || stranger([...n].reduce((a, c) => (a * 31 + c.charCodeAt()) % 9973, 7)); // nobody by that name: an extra, always the same one

const HEAD = both([[0, -62], [36, -58], [64, -34], [77, 4], [70, 36], [42, 58], [0, 63]]), MASK = both([[0, 6], [24, 14], [46, -6], [72, 2], [72, 36], [42, 57], [0, 62]]);
const CAT = both([[0, -52], [40, -50], [70, -28], [78, 8], [62, 40], [34, 54], [0, 57]]), BODY = both([[0, -118], [34, -108], [50, -70], [56, -32], [40, -4], [0, -2]]), BELLY = both([[0, -100], [22, -92], [33, -54], [30, -18], [0, -10]]);
const EAR = blob([[-27, 14], [-20, -34], [-3, -58], [18, -34], [29, 16], [0, 24]]), INNER = blob([[-14, 8], [-9, -22], [-2, -38], [9, -20], [15, 8]]), POINT = poly([[-28, 18], [-12, -56], [30, 14]]), POINTIN = poly([[-15, 10], [-9, -32], [16, 9]]);
const ARM = blob([[-12, -6], [12, -6], [14, 30], [12, 52], [-12, 52], [-14, 30]]), PAW = oval(0, 50, 15, 13), FOOT = blob([[-20, 2], [-16, -14], [8, -17], [26, -8], [27, 3], [0, 6]]), SOLE = oval(0, 0, 19, 22), TAIL = blob([[-6, 16], [-40, 8], [-52, -26], [-30, -52], [-2, -42], [-6, -20], [-22, -26], [-26, -12], [-8, -6]]);
const STAR = poly([[0, -19], [5, -6], [18, -6], [8, 3], [12, 17], [0, 9], [-12, 17], [-8, 3], [-18, -6], [-5, -6]], 1), HEART = both([[0, -6], [8, -16], [19, -8], [12, 6], [0, 18]]), DROP = blob([[0, -13], [7, 2], [5, 9], [0, 11], [-5, 9], [-7, 2]], 1);
const NOSE = both([[0, -8], [11, -7], [12, 1], [0, 9]]);

// Lettering stays readable when the puppet is turned round
export const read = (text, x, y, size, colour, p) => at(x, y, () => words(text, 0, 0, size, colour, { high: 0 }), 0, p.dir < 0 ? -1 : 1, 1);

// What one doll can become with a word: it floats, it is a ghost, it glows. Nothing changes for a doll without them
const AURA = { gold: '#ffd75e', holy: '#fff2b0', hell: '#ff4a1a', neon: '#ff4fd8', green: '#7cff6b', blue: '#5fc8ff' };
export function doll(c, p) {
  if (!p.float && !p.ghost && !p.aura) return puppet(c, p);
  X.save(); const f = p.float || 0, s = p.size || 1, y = p.y - f * (40 + sin(p.T * 2.2) * 14) * s;
  if (p.aura) { const col = AURA[p.aura] || p.aura, k = 1 + sin(p.T * 3) * .06, g = X.createRadialGradient(p.x, 720 + y - 110 * s, 10, p.x, 720 + y - 110 * s, 210 * s * k); g.addColorStop(0, col + 'cc'); g.addColorStop(.5, col + '55'); g.addColorStop(1, col + '00'); X.fillStyle = g; X.fillRect(p.x - 260 * s, 720 + y - 360 * s, 520 * s, 520 * s); }
  if (f) { X.fillStyle = 'rgba(35,15,30,.1)'; X.beginPath(); X.ellipse(p.x + 4, 722 + p.y, 50 * s / (1 + f * .4), 9 * s, 0, 0, TAU); X.fill(); }
  if (p.ghost) X.globalAlpha *= 1 - clampG(p.ghost) * .7;
  puppet(c, { ...p, y, shade: 0, host: p.host || (f ? 1 : 0) }); X.restore();
}
const clampG = (k) => Math.max(0, Math.min(1, k));
function puppet(c, p) {
  if (c.draw) return c.draw(p, c);
  p.clothes = [...(c.wear || []), ...(p.wear ? p.wear.split(' ') : [])].map((w) => known('wear', w)).filter(Boolean);
  const T = p.T, step = p.walk ? T * (p.run ? 17 : 9.5) * (p.gravity || 1) ** .5 : 0, swing = p.walk ? sin(step) : 0, g = p.gravity || 1, dance = p.dance ? T * 9.2 : 0, big = (c.big || 1) * 1.2, sit = p.body === 1 ? 1 : 0, breath = sin(T * 2.6 + p.x) * .012;
  const hop = p.walk ? abs(swing) * (p.run ? 26 : 11) / g : dance ? abs(sin(dance)) * 20 : 0, squash = 1 + breath - (p.jump > 0 ? .05 : 0) + (p.talk || 0) * .025 + (p.felt < .22 ? sin(p.felt / .22 * PI) * .09 : 0);
  X.save(); X.translate(p.x, 720 + p.y); if (p.turn) X.rotate(p.turn); if (p.size && p.size !== 1) X.scale(p.size, p.size);
  if (!p.jump && !p.y && !p.host || p.shade) { X.fillStyle = 'rgba(35,15,30,.16)'; X.beginPath(); X.ellipse(4, 2, 62 * big, 11 * big, 0, 0, TAU); X.fill(); }
  X.translate(0, -hop - (p.jump || 0)); X.scale(big, big); X.rotate((p.walk ? swing * (p.run ? .12 : .07) : 0) + (dance ? sin(dance) * .12 : 0) + (p.lean || 0));
  const pop = p.felt < .22 ? sin(p.felt / .22 * PI) * .07 : 0, face = abs(p.dir) < .12 ? .12 * (p.dir < 0 ? -1 : 1) : p.dir; X.scale(face, 1); X.scale(2 - squash, squash);
  const wag = sin(T * (p.smile > .6 ? 16 : 3)) * (p.smile > .6 ? .22 : .06);
  if (c.cat) at(-40, -24, () => { X.rotate(wag * 1.4); line([[0, 0], [-60, 10, -52, -48], [-46, -86, -76, -84]], c.skin, 19); }); else at(-38, -50 + sit * 24, () => cut(TAIL, c.skin), wag);
  if (sit) X.translate(0, 26);
  const legs = () => { for (const q of [-1, 1]) sit ? at(q * 36, -30, () => { cut(SOLE, c.pale); X.fillStyle = '#e9a7a0'; X.fill(oval(0, 3, 8, 7)); }, q * .2) : at(q * 23 + swing * q * 15, -max(0, swing * q) * 14, () => cut(FOOT, c.pale)); };
  for (const w of p.clothes) w.back?.(p, c, T);
  if (!sit) legs();
  const arm = (q, a) => at(q * 40, -92, () => { cut(ARM, q < 0 ? c.ear : c.skin); cut(PAW, c.pale, .4); if (q > 0 && p.item) known('items', p.item)?.draw(p, T); }, -q * a);
  const typing = p.busy === 'type' ? sin(T * 26) * .12 : p.busy === 'pat' ? sin(T * 7) * .16 : p.busy === 'wave' || p.busy === 'up' ? sin(T * 12) * .22 : 0, arms = [p.a0 - swing * .5 + typing * (p.busy === 'pat' ? 0 : 1), p.a1 + swing * .5 + (p.busy === 'type' ? -typing : typing)];
  if (dance) { arms[0] = 1.9 + sin(dance) * .7; arms[1] = 1.9 - sin(dance) * .7; }
  arm(-1, arms[0]);
  cut(BODY, c.skin); X.fillStyle = c.pale; X.fill(BELLY);
  if (sit) legs();
  arm(1, arms[1]);
  for (const w of p.clothes) w.body?.(p, c, T);
  at(0, -154 - (p.nod || 0), () => head(c, p, T), (p.tilt || 0) + (dance ? sin(dance + 1) * .1 : 0) + swing * .04);
  X.restore();
}

// One colour on its way to another
const tint = (from, to, k) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(from.slice(i, i + 2), 16) * (1 - k) + parseInt(to.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const full = (h) => (h.length === 4 ? '#' + [...h.slice(1)].map((q) => q + q).join('') : h);
function head(c, p, T) {
  const red = p.red || 0; if (red) { const k = abs(red) * .86, [a, b] = red > 0 ? ['#d3170f', '#ff6a58'] : ['#8d93a8', '#d5d9e4']; c = { ...c, skin: tint(full(c.skin), a, k), pale: tint(full(c.pale), b, k), ear: tint(full(c.ear), red > 0 ? '#8c0d0d' : '#747a90', k), brow: red > 0 ? '#5a0808' : 0 }; if (red > .6) { const k = 1 + sin(T * 21) * .025 * red; X.scale(k, k); } }
  if (p.extra?.includes('steam')) for (const q of [-1, 1]) for (const d of [0, .33, .66]) { const k = (T * 1.7 + d) % 1; at(q * (78 + k * 74), -52 - k * 34 + sin(T * 9 + d * 7) * 5, () => { X.globalAlpha = 1 - k; cut(oval(0, 0, 22, 18), '#fff', .5); X.globalAlpha = 1; }, 0, .4 + k); }
  const has = (w) => p.extra?.includes(w), eyes = ['stars', 'hearts', 'coins', 'spiral'].find(has); if (has('wobble')) X.translate(sin(T * 90) * 1.6, 0);
  const drop = p.ears - (p.felt < .3 ? .35 : 0), twitch = hash(floorT(T, 2.3) + p.x) > .85 ? sin(T * 40) * .06 : 0;
  for (const q of [-1, 1]) at(q * 47, -38 + drop * 12, () => { X.scale(q, 1); cut(c.cat ? POINT : EAR, c.skin); X.fillStyle = c.cat ? '#e9a7a0' : c.ear; X.fill(c.cat ? POINTIN : INNER); }, q * (.16 + drop * 1.15 + twitch));
  cut(c.cat ? CAT : HEAD, c.skin);
  const turn = 9 + p.px * 7;
  X.save(); X.clip(c.cat ? CAT : HEAD);
  if (!c.cat) { X.translate(turn * .35, 0); X.fillStyle = c.pale; X.fill(MASK); X.fillStyle = c.pale; X.fill(oval(0, 26, 34, 26)); }
  X.restore();
  if (c.cat) { X.fillStyle = c.pale; X.fill(oval(turn - 13, 25, 17, 14)); X.fill(oval(turn + 13, 25, 17, 14)); for (const q of [-1, 1]) { line([[turn + q * 22, 22], [turn + q * 62, 14]], '#f4f4fa', 2); line([[turn + q * 22, 28], [turn + q * 62, 32]], '#f4f4fa', 2); } X.fillStyle = c.ear; for (const x of [-16, 0, 16]) X.fill(poly([[x - 5, -52], [x + 5, -52], [x, -30]])); }
  // Eyes: white paper, a dark dot that looks about, and a lid
  const blink = hash(floorT(T, 3.1) + p.x * .01 + 5) > .35 && T % 3.1 < .12 ? 1.1 : 0;
  for (const q of [-1, 1]) at(q * 29 + turn, -10, () => {
    const w = q > 0 ? 17 : 18.5;
    if (eyes) { const k = 1 + sin(T * 13) * .1, r = 21; cut(oval(0, 0, r), '#fffdf6', .4); at(0, 0, () => { if (eyes === 'coins') { X.fillStyle = '#f6c52e'; X.fill(oval(0, 0, 17)); read('Ð', 0, 1, 25, '#8a5a00', p); } else if (eyes === 'spiral') { const pts = []; for (let a = 0; a < 15; a += .5) pts.push([cos(a + T * 9) * a * 1.2, sin(a + T * 9) * a * 1.2]); line(pts, '#33222b', 3.4); } else { X.fillStyle = eyes === 'stars' ? '#ffb400' : '#ff4f7b'; X.fill(eyes === 'stars' ? STAR : HEART); } }, 0, k); return; }
    if (has('twitch') && q > 0) p = { ...p, lid: sin(T * 38) > .2 ? .72 : .12 };
    if (p.joy > .5) { line([[-14, 5], [0, -16, 14, 5]], '#33222b', 6); return; }
    const eye = oval(0, 0, w, 17), lid = max(p.lid, blink);
    if (lid < 1) {
      cut(eye, '#fffdf6', .4); X.save(); X.clip(eye);
      if (has('bloodshot')) for (let i = 0; i < 7; i++) { const a = i * .9 + q; line([[cos(a) * 18, sin(a) * 17], [cos(a + .2) * 12, sin(a + .2) * 11, cos(a) * 8, sin(a) * 7]], '#e0261c', 1.7); }
      const r = 10.5 * p.pupil; X.fillStyle = '#2b1a1c'; X.beginPath(); X.ellipse(p.px * 8.5, p.py * 7 + 1, c.cat ? r * .62 : r, r, 0, 0, TAU); X.fill(); X.fillStyle = '#fff'; X.beginPath(); X.arc(p.px * 8.5 + 3.5, p.py * 7 - 3, r * (has('shine') ? .4 : .28), 0, TAU); X.fill(); if (has('shine')) { X.beginPath(); X.arc(p.px * 8.5 - 4, p.py * 7 + 5, r * .2, 0, TAU); X.fill(); }
      if (lid > .02 || abs(p.brow) > .1) { X.rotate(-q * p.brow * .32); X.fillStyle = c.skin; X.fillRect(-30, -40, 60, 23 + lid * 34); X.fillStyle = '#33222b'; X.fillRect(-30, -19 + lid * 34, 60, 3.5); }
      X.restore();
    } else line([[-14, 0], [0, 11, 14, 0]], '#33222b', 5);
    if (has('bags')) for (const r of [0, 7]) line([[-15, 17 + r], [0, 27 + r, 15, 17 + r]], '#5b607699', 3);
    if (has('fountain')) for (let i = 0; i < 6; i++) { const k = (T * 1.5 + i / 6) % 1; at(q * (10 + k * 78), 2 - sin(k * PI) * 44 + k * 58, () => cut(DROP, '#7cc7f2', .3), q * -.8, 1.25); }
    if (p.tears > .1) { const k = (T * .8 + q * .25 + 1) % 1; cut(blob([[0, 8 + k * 62], [7, 20 + k * 62], [0, 28 + k * 62], [-7, 20 + k * 62]].map(([x, y]) => [x, Math.round(y)])), '#7cc7f2', .3); }
  });
  if (!c.cat) for (const q of [-1, 1]) at(q * 28 + turn, -39 - (p.brow < 0 ? 3 : 0) - (has('raise') && q > 0 ? 9 : 0) - (p.pupil < .6 ? 5 : 0), () => { X.fillStyle = c.brow || c.pale; X.fill(oval(0, 0, 10, 6)); }, -q * p.brow * .5);
  if (has('blush')) { X.fillStyle = '#ff7d7d66'; for (const q of [-1, 1]) X.fill(oval(turn + q * 48, 16, 12, 7)); }
  for (const w of p.clothes) w.eyes?.(p, c, T, turn, has);
  // Mouth: the little w, bent up or down, or a hole when he barks
  const m = turn * 1.35, open = max(p.open, p.talk || 0), s = p.smile * 9;
  if (has('maw') && open > .5) { const h = 30 + open * 17, w = 30 + open * 6, hole = blob([[m - w * .8, 24], [m, 18], [m + w * .8, 24], [m + w, 24 + h * .7], [m, 24 + h], [m - w, 24 + h * .7]].map((q) => q.map(Math.round))); cut(hole, '#3d0c12', .6); X.save(); X.clip(hole); X.fillStyle = '#e8606a'; X.beginPath(); X.ellipse(m, 28 + h, w * .75, h * .36, 0, 0, TAU); X.fill(); X.fillStyle = '#fffdf0'; X.fillRect(m - 60, 10, 120, 18); X.fillStyle = '#c9b9a8'; for (let i = -4; i < 5; i++) X.fillRect(m + i * 11 - 1, 10, 2, 18); for (const q of [-1, 1]) { X.fillStyle = '#fffdf0'; X.fill(poly([[m + q * 14, 26], [m + q * 28, 26], [m + q * 21, 42]])); } X.restore(); }
  else if (has('teeth') && open < .3) { const w = 34, up = s * .5, jaw = blob([[m - w, 26 - up], [m, 22], [m + w, 26 - up], [m + w - 4, 47 - up * .6], [m, 51], [m - w + 4, 47 - up * .6]].map((q) => q.map(Math.round))); cut(jaw, '#fffdf0', .5); X.save(); X.clip(jaw); line([[m - w, 37], [m + w, 37]], '#5c1a24', 2.6); for (let i = -4; i < 5; i++) line([[m + i * 9, 14], [m + i * 9, 58]], '#5c1a24', 1.8); X.restore(); X.strokeStyle = '#33222b'; X.lineWidth = 3.4; X.stroke(jaw); }
  else if (open > .08) { const h = 8 + open * 21, w = 15 + open * 5; X.save(); X.beginPath(); X.ellipse(m, 27 + h * .42, w, h * .62, 0, 0, TAU); X.fillStyle = '#5c1a24'; X.fill(); X.clip(); X.fillStyle = '#f08a8f'; X.beginPath(); X.ellipse(m, 30 + h, w * .8, h * .55, 0, 0, TAU); X.fill(); X.restore(); if (has('tongue')) { cut(blob([[m - 8, 34], [m + 10, 34], [m + 13, 62 + Math.round(sin(T * 12) * 3)], [m + 2, 68], [m - 8, 58]].map(([x, y]) => [Math.round(x), y])), '#f08a8f', .4); } }
  if (!has('maw') && !has('teeth')) line([[m - 23, 28 - s], [m - 12, 33 + s * .7, m, 25], [m + 12, 33 + s * .7, m + 23, 28 - s]], '#33222b', 4.2);
  at(m, 14, () => { cut(NOSE, c.cat ? '#e98d8d' : '#2b1f26', .4); X.fillStyle = '#ffffff55'; X.fill(oval(-3, -4, 4, 2)); }, 0, c.cat ? .72 : 1);
  if (has('veins')) { const b = 1 + sin(T * 21) * .16; for (const [x, y, r] of [[-46, -56, .2], [62, -34, .9]]) at(x, y, () => { for (let i = 0; i < 4; i++) at(0, 0, () => line([[5, 14], [5, 5, 14, 5]], '#7d0606', 4.6), i * PI / 2); }, r, b); line([[turn - 6, -62], [turn - 1, -54, turn - 9, -46], [turn - 4, -38]], '#7d0606aa', 3.4); for (const q of [-1, 1]) line([[turn + q * 7, -26], [turn + q * 5, -12]], '#7d0606', 3.4); }
  if (has('sweat')) for (const [x, d] of [[62, 0], [-58, .5]]) { const k = (T * .9 + d) % 1; at(x, -44 + k * 46, () => cut(DROP, '#7cc7f2', .4), 0, 1.1 - k * .3); }
  if (has('snore')) at(turn + 12, 20, () => { cut(oval(0, 0, 14), '#bfe6fb', .3); X.fillStyle = '#fff'; X.fill(oval(-4, -5, 4)); }, 0, .5 + sin(T * 2.4) * .45 + .3);
  for (const w of p.clothes) w.head?.(p, c, T, turn, has);
}
const floorT = (T, n) => Math.floor(T / n);

add({
  cast: CAST,
  wear: {
    tie: { body: () => cut(poly([[-9, -104], [9, -104], [5, -92], [13, -56], [0, -44], [-13, -56], [-5, -92]]), '#7b3fa0', .5) },
    tag: { body: (p) => { cut(both([[0, -98], [30, -104], [38, -112], [0, -112]]), '#c23b3b', .5); at(0, -92, () => { cut(oval(0, 0, 13), '#f6c52e', .6); read('Ð', 0, 1, 17, '#8a5a00', p); }); } },
    shades: { eyes: (p, c, T, turn, has) => at(turn, has('up') ? -44 : has('peek') ? 12 : -11, () => { cut(poly([[-52, -14], [52, -14], [48, 12], [12, 14], [4, -2], [-4, -2], [-12, 14], [-48, 12]]), '#15151d', .5); X.fillStyle = '#ffffff30'; X.fill(poly([[-40, -9], [-26, -9], [-34, 8], [-44, 8]])); X.fill(poly([[16, -9], [30, -9], [22, 8], [14, 8]])); }) },
    cap: { head: (p) => at(4, -48, () => { cut(both([[0, -34], [38, -26], [56, 2], [0, 8]]), '#d8433f'); cut(blob([[-40, 0], [-92, 2], [-98, 14], [-50, 14]]), '#a92f30', .6); read('HODL', 4, -12, 20, '#fff', p); }) },
    beanie: { head: (p, c, T) => at(0, -56, () => { cut(both([[0, -26], [30, -18], [40, 6], [0, 10]]), '#4cb3e8'); X.fillStyle = '#ffd23f'; X.fill(blob([[-12, -24], [12, -24], [14, 8], [-14, 8]])); X.scale(cos(T * (p.smile > .8 ? 25 : 4)), 1); cut(oval(-20, -32, 20, 6), '#e8534a', .4); cut(oval(20, -32, 20, 6), '#e8534a', .4); }) },
  },
  items: {
    phone: { draw: () => at(6, 66, () => { cut(box(-19, -34, 38, 64, 2), '#23232e'); X.fillStyle = '#7dffb0'; X.fill(box(-15, -28, 30, 50, 1)); line([[-11, 14], [-4, 4], [2, 8], [11, -22]], '#137a3e', 4); }, PI - 1.6) },
    coin: { draw: (p) => at(6, 62, () => { cut(oval(0, 0, 20), '#f6c52e'); read('Ð', 0, 2, 26, '#8a5a00', p); }) },
  },
});

// The moon has been waiting for a while
function moon(p) {
  X.save(); X.translate(p.x, 420); X.rotate(sin(p.T * .7) * .03);
  X.globalAlpha = .12; X.fillStyle = '#fff6c8'; X.beginPath(); X.arc(0, 0, 290, 0, TAU); X.fill(); X.beginPath(); X.arc(0, 0, 250, 0, TAU); X.fill(); X.globalAlpha = 1;
  cut(oval(0, 0, 205), '#f2ebc9', 3); X.fillStyle = '#ddd3a6'; for (const [x, y, r] of [[-120, -70, 34], [105, -115, 25], [140, 40, 30], [-95, 110, 27], [40, 155, 20], [-160, 30, 16]]) X.fill(oval(x, y, r, r * .85));
  const star = p.extra?.includes('stars'), love = p.extra?.includes('hearts'); if (p.extra?.includes('blush')) { X.fillStyle = '#ff9d8a55'; for (const q of [-1, 1]) X.fill(oval(q * 112, 36, 26, 15)); }
  for (const q of [-1, 1]) at(q * 62, -20, () => { if (star || love) { cut(oval(0, 0, 38), '#fff', .8); X.fillStyle = star ? '#ffb400' : '#ff4f7b'; return at(0, 0, () => X.fill(star ? STAR : HEART), 0, 1.75 + sin(p.T * 13) * .15); }
    if (p.tears > .1) for (const d of [0, .5]) { const k = (p.T * .6 + q * .2 + d + 1) % 1; at(q * 8, 34 + k * 130, () => cut(DROP, '#7cc7f2', .6), 0, 1.7); }
    const eye = oval(0, 0, 36, 34), lid = p.lid; cut(eye, '#fff', .8); X.save(); X.clip(eye); X.fillStyle = '#2b1a1c'; X.beginPath(); X.arc(p.px * 17, p.py * 14, 18 * p.pupil, 0, TAU); X.fill(); X.fillStyle = '#e3dab2'; X.fillRect(-60, -80, 120, 44 + lid * 72); X.restore(); });
  const o = max(p.open, p.talk || 0); if (o > .08) { X.fillStyle = '#5b4a3a'; X.beginPath(); X.ellipse(0, 72, 28 + o * 12, 6 + o * 32, 0, 0, TAU); X.fill(); } else line([[-34, 74], [0, 74 + p.smile * 24, 34, 74]], '#5b4a3a', 8);
  X.restore();
}
export const look = (st, n, t, now = t) => { // everything a puppet needs to know about this moment
  const g = (k, none = 0) => st.at(n + '.' + k, t, none), m = MOODS.calm, w = st.moving(n + '.x', t), j = st.jumps.findLast((q) => q.n === n && q.t <= t && t < q.t + q.long);
  let talk = 0; const howl = st.sounds.findLast((s) => s.k === 'howl' && !s.mind && s.who === n && s.t <= t && t < s.t + s.dur); if (howl) talk = 1.5 + sin(t * 60) * .12; for (const s of st.sounds) if (s.who === n && !s.mind && (s.k === 'bark' || s.k === 'wow') && s.t <= t && t < s.t + (s.k === 'wow' ? .6 : .13)) talk = max(talk, sin((t - s.t) / (s.k === 'wow' ? .6 : .13) * PI) * (s.loud ? 1 : s.soft ? .4 : .75));
  // Nobody stands still while someone else is talking: they turn their eyes to whoever barks, glance off, and flinch at shouting
  const speaks = st.lines.findLast((l) => l.t <= t && t < l.end), aim = g('px', .25), told = st.last(n + '.px', t)?.t ?? -9; let px = aim, lean = 0;
  if (speaks && !speaks.mind && speaks.who !== n && told < speaks.t && st.at(speaks.who + '.on', t)) { px = (st.where(speaks.who, t).x < st.where(n, t).x ? -1 : 1) * g('dir', 1); if (hash(floorT(t, .9) + n.length) > .78) px *= -.2; lean = speaks.list.some((q) => /!/.test(q)) && t - speaks.t < .35 ? -.09 * g('dir', 1) * px : 0; }
  else if (!speaks && t - told > 1.6 && hash(floorT(t, .8) + n.length * 3) > .7) px = aim > 0 ? -.6 : .7;
  const k = j ? (t - j.t) / j.long : 0, at_ = st.where(n, now);
  return { T: t, x: at_.x, y: at_.y, turn: at_.turn, size: at_.size, host: at_.host, wear: g('wear', ''), gravity: KIT.scenes[st.last('scene', t)?.v.name]?.gravity || 1, z: g('z', 2), dir: g('dir', 1), body: g('body'), walk: !!w, run: g('run'), a0: g('a0', .12), a1: g('a1', .12), busy: g('busy', ''), item: g('item', ''), dance: g('dance'), tilt: g('tilt'), px, lean, felt: t - g('felt', -9), extra: g('extra', ''), py: g('py'), talk, jump: j ? sin(k * PI) * j.high : 0,
    lid: g('lid', m[0]), brow: g('brow', m[1]), smile: g('smile', m[2]), open: g('open', m[3]), ears: g('ears', m[4]), pupil: g('pupil', m[5]), joy: g('joy', m[6]), tears: g('tears', m[7]), red: g('red'), float: g('float'), ghost: g('ghost'), aura: g('aura', '') };
};
