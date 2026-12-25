// Where somebody breathes. A voice that reads a whole line at once runs over its full stops, so each sentence is said on its
// own and a real stop goes in between. '...' is a long one, also in front of the first word. Commas are left to the voice.
const STOP = .36, WAIT = .75, EDGE = .02;
/** 'a b. ... c' → what is said in one breath, and how many seconds of nothing come before it. */
export function breaths(said) {
  const out = []; let now = [], gap = 0, count = 0; // count: words on screen, some have no sound of their own
  const end = (next) => { if (now.length) { out.push({ said: now.join(' '), gap: now.gap, count }); count = 0; } now = []; gap = Math.max(gap, next); };
  for (const word of said.trim().split(/\s+/)) {
    let w = word; if (/^\.{3}./.test(w)) { end(WAIT); w = w.slice(3); } count++;
    if (/^[.?!]+$/.test(w)) { end(w === '...' ? WAIT : STOP); continue; }
    if (!now.length) { now.gap = gap; gap = 0; } now.push(w); if (/[.?!]$/.test(w)) end(/\.{3}$/.test(w) ? WAIT : STOP);
  }
  end(0); return out;
}
/** Puts the breaths together. The silence a voice leaves at its own ends is taken off first, so every stop is as long as it should be. */
export function joined(pcms, list, rate, pitch = 1) {
  if (list.length === 1 && !list[0].gap) return pcms[0];
  const trim = (p, first, last) => { let top = 0; for (const x of p) top = Math.max(top, Math.abs(x)); let a = 0, z = p.length; while (a < z && Math.abs(p[a]) < top * .03) a++; while (z > a && Math.abs(p[z - 1]) < top * .03) z--; const e = EDGE * rate | 0; return p.subarray(first ? 0 : Math.max(0, a - e), last ? p.length : Math.min(p.length, z + e * 3)); };
  const cut = pcms.map((p, i) => trim(p, !i, i === pcms.length - 1)), gaps = list.map((l) => l.gap * rate * pitch | 0), all = new Float32Array(cut.reduce((n, p, i) => n + p.length + gaps[i], 0)); let at = 0;
  cut.forEach((p, i) => { at += gaps[i]; all.set(p, at); at += p.length; }); return all;
}
