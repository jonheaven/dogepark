#!/usr/bin/env node
/**
 * Makes one web page out of a script, to watch in any browser. Nothing to install, nothing is sent anywhere.
 *   node play.mjs my.park              -> my.html
 *   node play.mjs my.park my-pack.js   -> my.html, with your characters, places and things
 *   node play.mjs my.park my.es.words  -> my.html, with a button for the other language
 *   node play.mjs --meet my-pack.js    -> meet-my-pack.html: everything in your pack, next to Doge
 *   node play.mjs my.park --mumble     -> the old way, everybody mumbles
 * Everybody talks with real voices (Chotu-TTS by KingNish), like on doginals.lol/library/park. The speech library is not in this repo:
 * play.mjs uses --voices path/to/chotu-tts.js, or ./chotu-tts.js, or the copy it saved before, or downloads it once from doginals.lol.
 * Without it, or offline, everybody mumbles and the show still plays.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename } from 'node:path';
const read = (f) => readFileSync(f, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').trim(), here = (f) => new URL(f, import.meta.url), args = process.argv.slice(2), meet = args[0] === '--meet';
const flag = (f) => { const i = args.indexOf(f); return i < 0 ? undefined : args.splice(i, 2)[1] ?? ''; }, voicesAt = flag('--voices'), mumble = args.includes('--mumble');
const mine = args.filter((f) => f.endsWith('.js')), file = args.find((f) => f.endsWith('.park')), words = args.filter((f) => f.endsWith('.words'));
if (meet ? !mine.length : !file) { console.log('Use it like this: node play.mjs my.park my-pack.js   or   node play.mjs --meet my-pack.js'); process.exit(2); }

// Loads the pack only to hear what is in it. It is drawn by the show, in the browser
function inside(source) { let got = {}; const any = new Proxy(function () {}, { get: (_, k) => k === Symbol.toPrimitive ? () => 0 : k === Symbol.iterator ? function* () {} : any, apply: () => any, construct: () => any }); new Function('park', source)(new Proxy({}, { get: (_, k) => k === 'add' ? (p) => { got = p; } : any })); return got; }
function hello(packs) {
  const out = ['title Meet The New One', 'credit does he belong here?'], all = (k) => packs.flatMap((p) => Object.keys(p[k] ?? {}));
  for (const n of packs.flatMap((p) => Object.entries(p.cast ?? {}).filter(([, c]) => c.draw || c.skin).map(([m]) => m))) out.push('scene park birds', 'music stroll', 'doge at 560', `${n} at 1000 left`, 'wait 1', 'poster', 'wait 1', `${n}: hello. i am ${n}.`, 'doge side', 'doge: such new. wow.', `camera close ${n} over .5`,
    ...['happy', 'smug', 'side', 'worried', 'shock', 'sad', 'cope', 'furious', 'rage', 'hollow', 'sobbing', 'deadpan'].flatMap((m) => [`${n} ${m}`, `level ${m}`, 'wait 1.1']), 'level off', `${n} calm`, 'camera wide over .5', `${n} walks to 1400`, `wait ${n}`, `${n} walks to 900`, `wait ${n}`, `${n} jumps`, 'wait 1');
  for (const s of all('scenes')) out.push(`scene ${s}`, 'doge at 600', 'floof at 950 left', `level ${s}`, 'wait 2.5', `scene ${s} night`, 'doge at 600', 'wait 2', 'level off');
  for (const s of all('props')) out.push('scene park', 'doge at 450', `prop ${s} at 900`, `level ${s}`, 'wait 2.5', 'level off');
  for (const s of all('wear')) out.push('scene park', 'doge at 600', 'bork at 1000 left', `doge wears ${s}`, `bork wears ${s}`, `level ${s}`, 'wait 2.5', 'level off');
  return [...out, 'scene end', 'wait 3'].join('\n');
}
// Real voices: the library, then an `aloud` with the sounds above every line, the same way the site does it
async function library() {
  const cached = here('.cache/chotu-tts.js');
  for (const f of [voicesAt, 'chotu-tts.js', cached]) if (f && existsSync(f)) return readFileSync(f, 'utf8');
  try { const res = await fetch('https://doginals.lol/library/chotu-tts.js'); if (!res.ok) throw new Error('HTTP ' + res.status); const code = await res.text(); mkdirSync(here('.cache/'), { recursive: true }); writeFileSync(cached, code); console.log('Downloaded the speech library once, to .cache/chotu-tts.js'); return code; } catch (e) { console.log('No speech library (' + e.message + '), so everybody mumbles. Use --voices path/to/chotu-tts.js'); return ''; }
}
async function talking(text) {
  if (mumble || !existsSync(here('show/voice/speak.mjs'))) return { text, extra: '' };
  const lib = await library(); if (!lib) return { text, extra: '' };
  const { castVoices, fillSounds, readSounds } = await import(here('show/voice/speak.mjs')), { inflateRawSync } = await import('node:zlib');
  const dict = (l) => readSounds(l, inflateRawSync(readFileSync(here('show/voice/sounds-' + l + '.bin'))).toString()), made = fillSounds(castVoices(text), { us: dict('us'), gb: dict('gb') });
  for (const g of made.guessed) console.log('line ' + (g.row + 1) + ': guessed how to say "' + g.word + '". Respell it after the voice: aloud adam ' + g.word + '=...');
  return { text: made.text, extra: '<script>' + safe(lib) + '</script>\n<script type="text/doge-pack" id="aloud">' + safe(read(here('show/voice/aloud.txt'))) + '</script>\n' };
}
const packs = mine.map(read), plain = meet ? hello(packs.map(inside)) : read(file), safe = (s) => s.replace(/<\/script/gi, '<\\/script'), { text: script, extra } = await talking(plain), title = /^title (.+)$/m.exec(script)?.[1] ?? 'no title';
const page = `<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width"><title>Doge Park: ${title.replace(/[<&]/g, '')}</title>
<body><script>${read(here('show/dogepark.js'))}</script>
${extra}${JSON.parse(read(here('show/registry.json'))).packs.map((p) => p.name).map((n) => [n, read(here(`show/packs/${n}.min.js`))]).concat(mine.map((f, i) => [basename(f, '.js'), packs[i]])).map(([n, code]) => `<script type="text/doge-pack" id="${n}">${safe(code)}</script>`).join('\n')}
${words.map((f) => `<script type="text/dogepark-words">\n${safe(read(f))}\n</script>\n`).join('')}<script type="text/dogepark">
${safe(script)}
</script>
`;
const to = meet ? `meet-${basename(mine[0], '.js')}.html` : `${basename(file, '.park')}.html`; writeFileSync(to, page);
console.log(`${to} is ready. Open it in a browser and press play.`);
