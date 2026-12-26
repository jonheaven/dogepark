// The words of an episode in another language. One small text, beside the script or on chain:
//
//   language es español
//   No Chart On Mars = No Hay Gráfica En Marte      anything written on a sign, a card or the title
//   LEFT # = IZQ. #                                 # is a number that changes. Any other line that starts with # is a note
//   floof: ¿a la LUNA??                             the spoken lines, in the same order as in the script
//
// Without spaces between words (Japanese, Chinese) a space only says where a line may break, and is not shown.
export function tongue(text) {
  const out = { code: '', name: '', signs: {}, lines: [], odd: [] };
  text.split('\n').forEach((raw, i) => {
    const line = raw.replace(/^\s*#(?!.* = ).*/, '').trim(); if (!line) return; let m;
    if (m = /^language\s+([a-z]{2,3}(?:-\w+)?)\s*(.*)$/i.exec(line)) { out.code = m[1].toLowerCase(); out.name = m[2] || m[1]; }
    else if (!/^\+?[a-z][\w/]*(?: +thinks)?: (?!= )/.test(line) && (m = /^(.+?)\s+=\s+(.+)$/.exec(line))) out.signs[m[1]] = m[2]; // AIR: FREE is a sign, and rug: 1 doge = 1 doge is spoken
    else if (m = /^\+?([\w/]+)(?: +thinks)?:\s*(.+)$/i.exec(line)) out.lines.push({ who: m[1].toLowerCase(), text: m[2], list: m[2].split(/\s+/), row: i + 1 });
    else out.odd.push(`${i + 1}: ${line}`);
  });
  return out;
}
const CJK = /[\u3040-\u30ff\u3400-\u9fff\uff00-\uffef\u3000-\u303f]/;
/** The space between two words on screen, as a part of the usual one. */
export const gapOf = (a, b) => (a && b && CJK.test(a.at(-1)) && CJK.test(b[0]) ? 0 : 1);
/** Arabic and Hebrew run the other way. */
export const leftward = (list) => /[\u0590-\u08ff]/.test(list[0] || '');
/** What to show for a line: its own words, or the ones in the chosen language. `when` says at what time each word is there. */
export function shown(l, t) {
  const own = t?.lines[l.n], list = own?.who === l.who ? own.list : l.list; if (list === l.list) return l;
  return { ...l, list, when: list.map((_, i) => l.when[Math.min(l.when.length - 1, Math.floor(i * l.when.length / list.length))]) };
}
/** About how many syllables a word has, for the mumble and for how long it stands there. */
export function beatsIn(word) {
  const w = word.toLowerCase().normalize('NFD').replace(/\p{M}/gu, ''), latin = w.match(/[aeiouy0-9]+/g); if (latin || /[a-z]/.test(w)) return Math.max(1, Math.min(4, latin?.length || 1));
  const n = [...w].reduce((n, c) => n + (/[\u3400-\u9fff]/.test(c) ? 1.7 : CJK.test(c) ? 1 : /\p{L}/u.test(c) ? .4 : 0), 0); return Math.max(1, Math.min(9, Math.round(n)));
}
/** How long it is to read, in letters of ours. */
export const lengthOf = (text) => [...text].reduce((n, c) => n + (/[\u3400-\u9fff]/.test(c) ? 3 : CJK.test(c) ? 1.8 : c.length), 0);
