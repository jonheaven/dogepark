#!/usr/bin/env node
/**
 * Checks a Doge Park script: node dogepark-check.mjs my.park
 * With packs of your own (characters, places, things): node dogepark-check.mjs my.park my-pack.js, or only my-pack.js
 * An episode in another language: node dogepark-check.mjs my.park my.es.words
 * This is the show's own script reader with everything it can put on stage, so a line it accepts is a line that plays.
 * It reads your file and prints. It sends nothing anywhere. Guide: https://doginals.lol/dogepark.md
 */
import './paths.mjs';
import { readFileSync } from 'node:fs';
import { deflateRawSync } from 'node:zlib';
import { story, clamp, ease, mix } from '../story.js';
import { add, KIT } from '../kit.js';
import * as paper from '../paper.js';
import * as cast from '../cast.js';
import * as sets from '../sets.js';
import '../sound.js';
import { lengthOf, tongue } from '../tongue.js';
import { HEARD, flagsOf } from './flags.mjs';
import { checkPack, ready, settingsOf } from './pack.mjs';
import { SETTINGS } from './words.mjs';

add({ scenes: { split: {} } }); ready();
const park = { add, clamp, ease, mix, kit: KIT, mini() {}, ...paper, ...cast, ...sets };
for (const code of globalThis.DOGEPARK_PACK_CODE) new Function('park', code)(park);

const given = process.argv.slice(2), mine = given.filter((f) => f.endsWith('.js')), file = given.find((f) => !/\.(js|words)$/.test(f)), other = given.filter((f) => f.endsWith('.words')), made = new Set();
for (const f of mine) {
  const { bad, look, pack } = checkPack(readFileSync(f, 'utf8').replace(/^\uFEFF/, ''), park), what = Object.entries(pack ?? {}).filter(([, v]) => v && typeof v === 'object').map(([k, v]) => `${k}: ${Object.keys(v).join(' ')}`).join(' · ');
  for (const n of Object.keys(pack?.props ?? {})) made.add(n);
  console.log(`${f}${what && `\n    ${what}`}`);
  if (bad.length) { console.log(`\nThis has to be fixed:\n${bad.join('\n')}\n`); process.exitCode = 1; } else console.log('    It loads, and everything in it can be drawn.');
  if (look.length) console.log(`\nWorth a look:\n${look.join('\n')}`);
  console.log('');
}
if (process.exitCode || (mine.length && !file)) process.exit();
if (!file) { console.log('Use it like this: node dogepark-check.mjs my.park (and my-pack.js, if you made one)'); process.exit(2); }
const text = readFileSync(file === '-' ? 0 : file, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').trim(), told = story(text), rows = text.split('\n');
const kinds = { scenes: 'places', props: 'things', moods: 'faces', wear: 'outfits', items: 'things to hold', effects: 'effects', sounds: 'sounds', tunes: 'music', poses: 'paws' };
const problems = told.marks.map((m) => `line ${m.row}: ${rows[m.row - 1].trim()}\n    ${m.why}`), look = told.notes.map((n) => `line ${n.row}: ${n.why}${n.voice ? ' Fine if you want a voice from outside.' : ''}`);
// What the show skips without a word: a place word it does not know, a setting a thing does not have
const MOVES = /^(at|to|on|flies|opens|closes|turns|size|gone|x|y|z)$/;
rows.forEach((raw, i) => {
  if (/^\s*\+?[\w/]+(?: +thinks)?:/i.test(raw)) return;
  const [first, name, ...rest] = raw.replace(/(^|\s)#.*/, '').trim().split(/[ ,]+/);
  if (first === 'scene' && KIT.scenes[name] && !/^(split|brain)$/.test(name)) for (const f of rest) if (!HEARD.includes(f) && !flagsOf(KIT.scenes[name]).includes(f)) look.push(`line ${i + 1}: ${name} does not know the word ${f}, so nothing changes.${KIT.effects[f] ? ` Write effect ${f} on the next line.` : ''}`);
  const thing = name?.replace(/\d+$/, '');
  if (first === 'prop' && KIT.props[thing] && rest[0] && !MOVES.test(rest[0]) && !(SETTINGS[thing] ?? '').split(' · ').some((q) => q.split(' ')[0] === rest[0]) && !(made.has(thing) && settingsOf(KIT.props[thing]).includes(rest[0]))) look.push(`line ${i + 1}: ${thing} has no setting called ${rest[0]}, so nothing changes.`);
});
if (/^\s*(use|image|aloud)\s/m.test(text)) look.push('This has use, image or aloud lines. The checker cannot load those from the chain.');
if (!told.title) look.push('There is no title line.');
if (!/^\s*poster\s*$/m.test(text)) look.push('There is no poster line, so the picture before play is whatever happens at 4 seconds.');
if (!/^\s*scene end/m.test(text)) look.push('It does not end with scene end.');
const places = rows.filter((l) => /^\s*scene\s/.test(l) && !/^\s*scene\s+(title|end)\b/.test(l)).length;
if (told.lines.length < 15 || places < 3) look.push(`Thin for an episode: ${told.lines.length} spoken lines in ${places} ${places === 1 ? 'place' : 'places'}. A good one has 20 to 40 lines in 3 to 5.`);
if (/^\s*scene\s+title\b/m.test(text) && !/^\s*scene\s/m.test(text.split(/^\s*scene\s+title\b/m)[0])) look.push('It opens on the title. Show the worst moment first, then a card, then scene title.');
const sample = story(globalThis.DOGEPARK_EXAMPLE), plain = (l) => l.list.join(' ').toLowerCase(), shown = new Set(sample.lines.map(plain)), again = told.lines.map(plain).filter((l) => shown.has(l) && !/^a+!!$/.test(l));
if (again.length > 1 || told.title.toLowerCase() === sample.title.toLowerCase()) look.push(`Copied from the example in the guide: ${[...new Set(again)].map((l) => `"${l}"`).join(', ') || 'the title'}. Write your own.`);
if (told.end > 240) look.push('Longer than four minutes. Most good ones are one to two.');

const mins = `${Math.floor(told.end / 60)}:${String(Math.floor(told.end % 60)).padStart(2, '0')}`;
console.log(`${told.title || 'No title'} · ${mins} · ${told.lines.length} spoken lines`);
if (problems.length) {
  console.log(`\n${problems.length} ${problems.length === 1 ? 'line does' : 'lines do'} not play:\n${problems.join('\n')}`);
  for (const k of new Set(told.marks.map((m) => m.kind))) if (kinds[k]) console.log(`\nAll ${kinds[k]}: ${Object.keys(KIT[k]).filter((n) => !n.includes('/')).join(' ')}`);
}
if (look.length) console.log(`\nWorth a look:\n${look.join('\n')}`);
if (!problems.length) console.log(mine.length ? '\nEvery line plays, with your pack.' : `\nEvery line plays. Watch it here (the script is inside the link):\nhttps://doginals.lol/library/park#d=${deflateRawSync(text, { level: 9 }).toString('base64url')}`);
if (problems.length) process.exitCode = 1;
// Another language has to say every line, in the same order, and must be readable in the same time
for (const f of other) {
  const t = tongue(readFileSync(f, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n')), own = told.lines.filter((l) => l.n !== undefined), wrong = t.odd.map((l) => `line ${l}\n    is neither "doge: words" nor "a sign = the sign in this language"`), fast = []; if (!t.code) wrong.push('The first line should say which language it is: language es español');
  for (let i = 0; i < Math.max(own.length, t.lines.length); i++) { const a = own[i], b = t.lines[i]; if (a?.who !== b?.who) { wrong.push(a ? `spoken line ${i + 1} should be ${a.who}: ${a.list.join(' ')}${b ? `\n    but line ${b.row} is ${b.who}: ${b.text}` : ', and is missing'}` : `line ${b.row}: ${b.who} says more than in the script`); break; } const quick = lengthOf(b.text) / (a.end - a.t); if (quick > 21) fast.push(`line ${b.row}: ${b.text}\n    is a lot to read in ${(a.end - a.t).toFixed(1)} seconds`); }
  console.log(`\n${f}: ${t.name || 'no language'}, ${t.lines.length} of ${own.length} lines`); if (wrong.length) { console.log(`\nThis has to be fixed:\n${wrong.join('\n')}`); process.exitCode = 1; } else console.log('It follows the script line by line.'); if (fast.length) console.log(`\nWorth a look:\n${fast.join('\n')}`);
}
