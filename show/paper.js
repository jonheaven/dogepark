// Cut paper: every piece is one flat colour, a little crooked, with the shadow of its height on the sheet below.
export const { sin, cos, min, max, abs, PI, floor } = Math, TAU = PI * 2;
// Comic first; for Japanese, Chinese and the rest a round font that has the letters, so nothing comes out as boxes
export const FONT = '"Comic Sans MS","Comic Neue","Chalkboard SE","Hiragino Maru Gothic ProN","Yu Gothic","Noto Sans JP","Noto Sans",system-ui,sans-serif';
export let X, S = 1;
export const use = (ctx, scale) => { X = ctx; S = scale; };
// How much like paper it looks: 0 flat, 1 as always, 2 old, thick and torn. A script says `paper old`
let sheet = 1;
export const stock = (n) => { sheet = n; };
export const hash = (n) => { const s = sin(n * 127.1 + 311.7) * 43758.5453; return s - floor(s); };
const made = {};
const keep = (id, make) => made[sheet > 1 ? 'old' + id : id] ??= make();
const crooked = (pts, by) => (by *= sheet > 1 ? 2.2 : 1, pts.map(([x, y], i) => [x + (hash(x * .37 + y * .73 + i) - .5) * by, y + (hash(x * .91 - y * .31 + i) - .5) * by]));
const smooth = (pts) => { const p = new Path2D(), n = pts.length, m = (i) => [(pts[i % n][0] + pts[(i + 1) % n][0]) / 2, (pts[i % n][1] + pts[(i + 1) % n][1]) / 2]; p.moveTo(...m(n - 1)); for (let i = 0; i < n; i++) p.quadraticCurveTo(...pts[i], ...m(i)); p.closePath(); return p; };
const straight = (pts) => { const p = new Path2D(); pts.forEach((q, i) => p[i ? 'lineTo' : 'moveTo'](...q)); p.closePath(); return p; };
// Shapes, each made once. `both` draws the right half and mirrors it.
export const blob = (pts, by = 2) => keep('b' + pts, () => smooth(crooked(pts, by)));
export const poly = (pts, by = 3) => keep('p' + pts, () => straight(crooked(pts, by)));
export const both = (pts) => blob([...pts, ...pts.slice().reverse().filter((p) => p[0]).map(([x, y]) => [-x, y])]);
export const oval = (x, y, a, b = a) => keep('o' + [x, y, a, b], () => smooth(crooked([...Array(10)].map((_, i) => [x + cos(i / 10 * TAU) * a * 1.05, y + sin(i / 10 * TAU) * b * 1.05]), min(a, b) * .05)));
export const box = (x, y, w, h, by) => poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], by);

export function cut(path, colour, high = 1) {
  if (high && sheet) {
    const m = X.getTransform();
    for (const [k, a] of sheet > 1 ? [[1.4, .22], [3.4, .17], [6, .09]] : [[1, .13], [2.4, .1]]) { X.setTransform(m.a, m.b, m.c, m.d, m.e + S * high * k * 1.3, m.f + S * high * k * 2); X.fillStyle = `rgba(35,15,30,${a})`; X.fill(path); }
    X.setTransform(m);
  }
  X.fillStyle = colour; X.fill(path);
  if (sheet) { X.strokeStyle = sheet > 1 ? 'rgba(255,250,235,.55)' : 'rgba(255,255,255,.16)'; X.lineWidth = sheet > 1 ? 3 : 1.4; X.stroke(path); } // the white inside of the sheet, where it was cut
}
export const at = (x, y, draw, turn = 0, sx = 1, sy = sx) => { X.save(); X.translate(x, y); if (turn) X.rotate(turn); if (sx !== 1 || sy !== 1) X.scale(sx, sy); draw(); X.restore(); };
export const line = (pts, colour, wide) => { X.beginPath(); pts.forEach((p, i) => X[i ? (p.length > 2 ? 'quadraticCurveTo' : 'lineTo') : 'moveTo'](...p)); X.strokeStyle = colour; X.lineWidth = wide; X.lineCap = X.lineJoin = 'round'; X.stroke(); };
// Everything written in the drawing can be in another language. It gets smaller when it would not fit where the first one did
let signs = {}; export const speakIn = (o) => { signs = o; };
// A sign with a number that keeps changing is written once: LEFT # = IZQ. #
const inOurs = (text) => { if (Object.hasOwn(signs, text)) return signs[text]; let n; const key = String(text).replace(/\d[\d.,]*/, (m) => { n = m; return '#'; }); return n && Object.hasOwn(signs, key) ? signs[key].replace('#', n) : ''; };
export function words(text, x, y, size, colour, { align = 'center', high = .8, edge = 0, turn = 0 } = {}) {
  const ours = inOurs(text); if (ours) { X.save(); X.font = `700 ${size}px ${FONT}`; const was = X.measureText(text).width; text = ours; size *= min(1, was * 1.12 / X.measureText(text).width); X.restore(); }
  X.save(); X.translate(x, y); X.rotate(turn); X.font = `700 ${size}px ${FONT}`; X.textAlign = align; X.textBaseline = 'middle'; X.lineJoin = 'round';
  if (high && sheet) { const m = X.getTransform(); X.setTransform(m.a, m.b, m.c, m.d, m.e + S * high * 2.4, m.f + S * high * 4); X.fillStyle = X.strokeStyle = 'rgba(35,15,30,.25)'; X.lineWidth = edge; if (edge) X.strokeText(text, 0, 0); X.fillText(text, 0, 0); X.setTransform(m); }
  if (edge) { X.strokeStyle = '#2a1a26'; X.lineWidth = edge; X.strokeText(text, 0, 0); }
  X.fillStyle = colour; X.fillText(text, 0, 0); X.restore();
}
