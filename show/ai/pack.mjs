/**
 * Looks at one Doge Park pack the way the show would: loads it, draws everything in it on a canvas that throws nothing away but the
 * picture, and holds it against the plain rules in STYLE.md. `bad` would break the show, `look` is a matter of taste.
 */
import { story } from '../story.js';
import { add, KIT } from '../kit.js';
import { at, use } from '../paper.js';
import { doll, look as pose } from '../cast.js';

const HEX = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i, KINDS = Object.keys(KIT), VOICES = 'soft gruff tiny cat calm warm old wobble person robot moon'.split(' ');
const rgb = (h) => { const s = h.length === 4 ? [...h.slice(1)].map((c) => c + c).join('') : h.slice(1); return [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16)); };
const light = (h) => { const [r, g, b] = rgb(h); return (r * .299 + g * .587 + b * .114) / 255; };
const apart = (a, b) => Math.hypot(...rgb(a).map((v, i) => v - rgb(b)[i]));

// A canvas without a picture. It only remembers the two things the style rules ask about
const seen = { gradient: 0, font: 0 };
const canvas = new Proxy({ canvas: { width: 1600, height: 900 } }, {
  get: (o, k) => k in o ? o[k] : k === 'getTransform' ? () => ({ a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 }) : k === 'measureText' ? (s) => ({ width: String(s).length * 20 })
    : /Gradient$/.test(String(k)) ? () => { seen.gradient++; return { addColorStop() {} }; } : () => {},
  set: (o, k, v) => { if (k === 'font' && !/Comic/.test(v)) seen.font++; o[k] = v; return true; },
});
export const ready = () => use(canvas, 1);

export function checkPack(source, park) {
  const bad = [], look = [], before = Object.fromEntries(KINDS.map((k) => [k, { ...KIT[k] }])); let pack = null; seen.gradient = seen.font = 0;
  const code = source.replace(/\/\*[^]*?\*\/|(^|[^:'"`])\/\/.*$/gm, '$1');
  for (const [re, why] of [[/\bfetch\s*\(|\bXMLHttpRequest\b|\bWebSocket\b|\bimport\s*[({'"]|https?:\/\//, 'It reaches outside. A pack draws everything itself and loads nothing.'],
    [/\bMath\.random\b|\brandom\s*\(/, 'It uses random numbers. Use park.hash(i), so everybody sees the same film.'],
    [/\bDate\b|\bperformance\b|\bset(Timeout|Interval)\b/, 'It uses a clock of its own. Use v.t or p.t, so pausing and jumping work.'],
    [/\blocalStorage\b|\bdocument\b|\bwindow\s*[.[]|\bglobalThis\b|\bnavigator\b|\blocation\b|\bprocess\b|\brequire\b|\beval\b|\bFunction\b|\bconstructor\b/, 'It touches the page around the show. A pack only uses park.']]) if (re.test(code)) bad.push(why);
  if (bad.length) return { bad, look, pack }; // not run at all
  try { new Function('park', source)({ ...park, X: canvas, use: async () => {}, add: (p) => { pack = p; add(p); } }); } catch (e) { bad.push(`It does not load: ${e.message}`); return { bad, look, pack }; }
  if (!pack) { bad.push('It never calls park.add({ ... }).'); return { bad, look, pack }; }

  if (!/^[a-z][a-z0-9-]*$/.test(pack.name || '')) bad.push('Give the pack a name of its own in lower case, like name: \'joes-diner\'.');
  if (!pack.by) look.push('Nobody is credited. Add by: \'your name\', it is shown at the end of every episode that uses it.');
  for (const k of Object.keys(pack)) if (!KINDS.includes(k) && !['name', 'by'].includes(k)) bad.push(`"${k}" is not something a pack can have. It can have: ${KINDS.join(', ')}.`);
  const size = Buffer.byteLength(source); if (size > 25000) look.push(`${(size / 1000).toFixed(1)} KB is big for a pack, and it is paid for by the byte. Ours are 4 to 15 KB before they are squeezed.`);
  const every = (k) => Object.entries(pack[k] ?? {}), attempt = (what, f) => { try { f(); } catch (e) { bad.push(`${what} breaks when it is drawn: ${e.message}`); } };
  for (const k of KINDS) for (const [n] of every(k)) {
    if (!/^[a-z][a-z_]*$/.test(n)) bad.push(`"${n}" cannot be typed in a script. Names are lower case letters only, a number means a second one.`);
    if (before[k][n]) look.push(`The show already has a ${n}. Yours only answers to ${pack.name}/${n}. Another name is easier.`);
  }
  if (bad.length) return { bad, look, pack };

  for (const [n, c] of every('cast')) {
    if (!c.draw && c.skin === undefined && c.pale === undefined) look.push(`${n} has no colours, so he can only be heard.`);
    else if (!c.draw) for (const k of ['skin', 'pale', 'ear']) if (!HEX.test(c[k] ?? '')) bad.push(`${n} needs ${k}: '#rrggbb'.`);
    if (c.brow && !HEX.test(c.brow)) bad.push(`${n}: brow must be '#rrggbb'.`);
    if (!HEX.test(c.say ?? '')) bad.push(`${n} needs say: '#rrggbb', the colour of his words.`);
    else {
      if (light(c.say) < .6) look.push(`The words of ${n} (${c.say}) are dark, and they are read on dark. Take a lighter colour.`);
      const twin = Object.entries(before.cast).find(([m, o]) => !m.includes('/') && o.say && apart(o.say, c.say) < 28); if (twin) look.push(`The words of ${n} look like those of ${twin[0]} (${twin[1].say}).`);
    }
    if (c.big && (c.big < .5 || c.big > 1.2)) look.push(`${n} has size ${c.big}. The others are between .55 and 1.15.`);
    if ((c.wear ?? []).length > 2) look.push(`${n} wears ${c.wear.length} things. One or two are enough to know him by.`);
    for (const w of c.wear ?? []) if (!KIT.wear[w]) bad.push(`${n} wears ${w}, which does not exist.`);
    const v = c.voice; if (!Array.isArray(v) || !(v[0] > 40 && v[0] < 900) || !(v[1] > 0 && v[1] <= 1.5)) bad.push(`${n} needs voice: [pitch, loudness, kind], like [210, 1, 'soft'].`);
    else if (typeof v[2] === 'string' && !VOICES.includes(v[2])) bad.push(`${n}: there is no voice kind "${v[2]}". Kinds: ${VOICES.join(', ')}.`);
    if (!c.draw && c.skin && HEX.test(c.skin)) { const twin = Object.entries(before.cast).find(([m, o]) => !m.includes('/') && o.skin && !o.cat === !c.cat && apart(o.skin, c.skin) < 22 && Math.abs((o.big ?? 1) - (c.big ?? 1)) < .15); if (twin) look.push(`${n} has the fur of ${twin[0]} and is about as big. Change one of the two.`); }
  }
  if (bad.length) return { bad, look, pack };

  const people = every('cast').filter(([, c]) => c.draw || c.skin).map(([n]) => n);
  for (const n of [...people, 'doge']) for (const w of n === 'doge' ? every('wear').map(([m]) => m) : ['']) attempt(w || n, () => {
    const st = story(`scene park\nprop couch at 900\n${n} at 600${w ? `\n${n} wears ${w}` : ''}\nwait 1\n${['calm', 'smug', 'sobbing', 'rage', 'happy'].map((m) => `${n} ${m}\nwait .5\n${n}: hello.`).join('\n')}\n${n} left\nwait .5\n${n} walks to 900\nwait ${n}\n${n} on couch\nwait 1`);
    for (let t = .5; t < st.end; t += .5) doll(KIT.cast[n], pose(st, n, t));
  });
  const st = story('scene park\nwait 9'), draws = (what, draw, more) => attempt(what, () => { if (typeof draw !== 'function') throw new Error('draw is not a function'); for (const t of [0, .7, 4.1]) at(0, 0, () => draw({ t, hand: t, age: t, k: t / 5, s: { name: 'park', flags: [], t: 0 }, st, flags: [], has: () => false, view: { x: 800, y: 450, w: 1600 }, prop: () => 0, ...more })); });
  for (const [n, s] of every('scenes')) for (const flag of ['', 'night']) for (const part of ['draw', 'front', 'light']) if (part === 'draw' || s[part]) { const g = seen.gradient; draws(`scene ${n}${flag && ' ' + flag}`, s[part], { flags: flag ? [flag] : [], has: (f) => f === flag }); if (part === 'light') seen.gradient = g; }
  const v = { t: 1, has: () => false, flags: [], st, s: { name: 'park', flags: [], t: 0 } };
  for (const [n, s] of every('props')) draws(`prop ${n}`, s.draw, { x: 800, y: 0, size: 1, turn: 0, mini() {}, used: false, get: (q, none = 0) => none, v });
  for (const [n, s] of every('items')) draws(n, s.draw, { T: 1, dir: 1, v });
  for (const [n, s] of every('effects')) draws(`effect ${n}`, s.draw, { x: 800, y: 450, end: 5, v });
  for (const [n, s] of every('tunes')) if (typeof s !== 'string' && !Array.isArray(s) && typeof s !== 'object') bad.push(`The tune ${n} is not written as notes.`);
  if (seen.gradient) look.push('It uses gradients. Doge Park is flat paper: one colour a piece, and cut() for the shadow. (Lamps in light() are fine.)');
  if (seen.font) look.push('It sets a font of its own. Use park.words() or park.read(), so all letters in the show match.');
  return { bad, look, pack };
}
/** What `prop NAME ...` understands, read from the code of the thing itself. */
export const settingsOf = (spec) => [...Object.values(spec ?? {}).map(String).join(' ').matchAll(/\.get\(\s*["'`](\w+)/g)].map((m) => m[1]);
