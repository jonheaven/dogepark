#!/usr/bin/env node
/**
 * A page for somebody who speaks the language: English and the translation side by side, with the show next to it.
 *   node review.mjs es                    makes review-es.html. Send it to them, it needs nothing else and sends nothing anywhere
 *   node review.mjs --take corrections.txt  puts the file they send back into words/. Then run build.mjs
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
const root = new URL('.', import.meta.url), here = existsSync(new URL('show/words/', root)) ? new URL('show/', root) : root; // the open repo keeps the show in show/
const read = (f) => readFileSync(new URL(f, here), 'utf8').replace(/\r\n/g, '\n'), words = (code) => readdirSync(new URL('words/', here)).filter((f) => f.endsWith(`.${code}.words`));
const { tongue, lengthOf } = await import(new URL('tongue.js', here));
const [what, file] = process.argv.slice(2);
if (what === '--take' && file) take(readFileSync(file, 'utf8')); else if (/^[a-z]{2,3}(-\w+)?$/.test(what || '') && words(what).length) await make(what);
else { console.log('Use it like this: node review.mjs es   or   node review.mjs --take corrections.txt'); process.exitCode = 2; }

// ── The file that comes back ─────────────────────────────────────────────────

function take(text) {
  const rows = text.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').split('\n'), code = /^language ([a-z]{2,3}(?:-\w+)?)$/m.exec(rows.join('\n'))?.[1]; if (!code) throw new Error('This is not a corrections file: it does not say which language');
  const jobs = []; for (const r of rows) { const at = /^\[([\w*-]+)\] (line|sign) (.+)$/.exec(r); if (at) jobs.push({ in: at[1], kind: at[2], key: at[3] }); else if (jobs.length && /^[-+?] /.test(r)) jobs.at(-1)[r[0]] = r.slice(2).trim(); else if (/^(by|note): /.test(r)) console.log(r); }
  const files = Object.fromEntries(words(code).map((f) => [f.split('.')[0], { f, rows: read(`words/${f}`).split('\n') }])); let done = 0; const left = [];
  for (const j of jobs) {
    const name = `${j.in} ${j.kind} ${j.key}`; if (j['?']) console.log(`note on ${name}: ${j['?']}`); if (!j['+'] || j['+'] === j['-']) continue; let hit = 0;
    for (const [n, w] of Object.entries(files)) {
      if (j.in !== '*' && j.in !== n) continue; const t = tongue(w.rows.join('\n'));
      if (j.kind === 'line') { const l = t.lines[Number(j.key) - 1]; if (l?.text === j['-']) { w.rows[l.row - 1] = `${l.who}: ${j['+']}`; hit++; } }
      else if (Object.hasOwn(t.signs, j.key) && t.signs[j.key] === j['-']) { const i = w.rows.findIndex((r) => r.startsWith(`${j.key} = `)); if (i >= 0) { w.rows[i] = `${j.key} = ${j['+']}`; hit++; } }
    }
    if (hit) { done++; console.log(`${name}: ${j['-']}  ->  ${j['+']}`); } else left.push(`${name}: ${j['+']}`);
  }
  // A corrected line must still be read as what it was, or nothing is written
  for (const w of Object.values(files)) { const a = tongue(read(`words/${w.f}`)), b = tongue(w.rows.join('\n')), who = (t) => t.lines.map((l) => l.who).join(); if (who(a) !== who(b) || b.odd.length || Object.keys(a.signs).join('|') !== Object.keys(b.signs).join('|')) throw new Error(`${w.f} would no longer follow its script. Nothing was changed.`); }
  for (const w of Object.values(files)) writeFileSync(new URL(`words/${w.f}`, here), w.rows.join('\n'));
  console.log(`\n${done} corrections are in.`); if (left.length) { console.log(`\nThese no longer fit, because the text here changed since:\n${left.join('\n')}`); process.exitCode = 1; }
}

// ── The page they get ────────────────────────────────────────────────────────

async function make(code) {
  globalThis.Path2D = class { moveTo() {} lineTo() {} quadraticCurveTo() {} closePath() {} };
  const load = (f) => import(new URL(f, here)), { story, clamp, ease, mix } = await load('story.js'), { add, KIT } = await load('kit.js'), paper = await load('paper.js'), cast = await load('cast.js'), sets = await load('sets.js'); await load('sound.js'); add({ scenes: { split: {} } });
  const packs = {}; for (const p of ['mars', 'everyday', 'xmas', 'devarc', 'life', 'away', 'gear', 'nosy']) { packs[p] = read(`packs/${p}.min.js`); new Function('park', read(`packs/${p}.js`))({ add, clamp, ease, mix, kit: KIT, ...paper, ...cast, ...sets }); }
  const order = ['god-candle', 'mars', 'long-term-investor', 'supercycle', 'dev-arc', 'left-or-right'], rank = (n) => (order.indexOf(n) + 1 || 99), count = {}, shows = [];
  let language = '';
  for (const f of words(code).sort((a, b) => rank(a.split('.')[0]) - rank(b.split('.')[0]))) {
    const key = f.split('.')[0], script = read(`episodes/${key}.park`).trim(), text = read(`words/${f}`).trim(), t = tongue(text), told = story(script), own = told.lines.filter((l) => l.n !== undefined); language = t.name;
    // The notes in a script say what happens in each part. They become the headings
    const heads = []; let head = ''; for (const r of script.split('\n')) { const h = /^# -+ *\d*\.? *(.+)$/.exec(r); if (h) head = h[1]; else if (/^\s*\+?[\w/]+(?: +thinks)?:\s/.test(r)) { heads.push(head); head = ''; } }
    shows.push({ key, title: told.title, script, text, signs: Object.entries(t.signs), lines: own.map((l, i) => ({ who: l.who, thinks: !!l.thinks, en: l.list.join(' '), to: t.lines[i].text, at: +l.t.toFixed(1), long: +(l.end - l.t).toFixed(1), head: heads.length === own.length ? heads[i] : '' })) });
    for (const [k, v] of Object.entries(t.signs)) (count[`${k} = ${v}`] ??= []).push(key);
  }
  const common = [...new Map(shows.flatMap((s) => s.signs.filter(([k, v]) => count[`${k} = ${v}`].length > 1).map((p) => [p[0], p]))).values()]; for (const s of shows) s.signs = s.signs.filter(([k, v]) => count[`${k} = ${v}`].length < 2);
  const data = JSON.stringify({ code, language, shows, common, packs, engine: read('dogepark.js').trim(), length: lengthOf.toString() }).replace(/</g, '\\u003c');
  const html = read(new URL('review.html', here).href).replace('/*DATA*/null', () => data), out = new URL(`review-${code}.html`, root); writeFileSync(out, html);
  console.log(`review-${code}.html ${Buffer.byteLength(html)}: ${shows.length} episodes, ${shows.reduce((n, s) => n + s.lines.length, 0)} lines, ${common.length + shows.reduce((n, s) => n + s.signs.length, 0)} signs`);
}
