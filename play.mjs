#!/usr/bin/env node
/**
 * Makes one web page out of a script, to watch in any browser. Nothing to install, nothing is sent anywhere.
 *   node play.mjs my.park              -> my.html
 *   node play.mjs my.park my-pack.js   -> my.html, with your characters, places and things
 *   node play.mjs my.park my.es.words  -> my.html, with a button for the other language
 *   node play.mjs --meet my-pack.js    -> meet-my-pack.html: everything in your pack, next to Doge
 * Here everybody mumbles. Real voices are added on doginals.lol/library/park.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { basename } from 'node:path';
const read = (f) => readFileSync(f, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').trim(), here = (f) => new URL(f, import.meta.url), args = process.argv.slice(2), meet = args[0] === '--meet';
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
const packs = mine.map(read), script = meet ? hello(packs.map(inside)) : read(file), title = /^title (.+)$/m.exec(script)?.[1] ?? 'no title', safe = (s) => s.replace(/<\/script/gi, '<\\/script');
const page = `<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width"><title>Doge Park: ${title.replace(/[<&]/g, '')}</title>
<body><script>${read(here('show/dogepark.js'))}</script>
${['mars', 'everyday', 'xmas', 'devarc', 'life', 'away', 'gear', 'nosy'].map((n) => [n, read(here(`show/packs/${n}.min.js`))]).concat(mine.map((f, i) => [basename(f, '.js'), packs[i]])).map(([n, code]) => `<script type="text/doge-pack" id="${n}">${safe(code)}</script>`).join('\n')}
${words.map((f) => `<script type="text/dogepark-words">\n${safe(read(f))}\n</script>\n`).join('')}<script type="text/dogepark">
${safe(script)}
</script>
`;
const to = meet ? `meet-${basename(mine[0], '.js')}.html` : `${basename(file, '.park')}.html`; writeFileSync(to, page);
console.log(`${to} is ready. Open it in a browser and press play.`);
