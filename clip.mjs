#!/usr/bin/env node
/**
 * Cuts a short video for X out of an episode, around one line somebody says.
 *
 * An episode page with voices comes from "Download" on doginals.lol/library/park, or from play.mjs, where everybody mumbles.
 *
 *   node clip.mjs supercycle                          every line, with its time
 *   node clip.mjs supercycle "whole bloodline"        a clip that ends on that line, 15 seconds at most
 *   node clip.mjs supercycle "whole bloodline" --to "did you sell"      ... and goes on until another line
 *   node clip.mjs supercycle "whole bloodline" --from "good for you"    ... or starts at one
 *   node clip.mjs supercycle --all --wide             the whole episode as one video. Takes a while
 *   node clip.mjs my-page.html "one letter"           any finished episode page works too
 *
 *   --tall (1080x1350, the default, biggest on a phone in X)  --wide (1920x1080)  --phone (1080x1920)   more than one is fine
 *   --seconds 12   shorter or longer     --nth 2   the second line that has these words     --out folder     --name file-name
 *
 * Every picture is drawn on its own and the sound is worked out separately, so a slow computer makes the same smooth clip.
 * Needs ffmpeg, and playwright-core with Chrome or its own browser. Sends nothing anywhere.
 */
import { spawn } from 'node:child_process'; import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'; import { createRequire } from 'node:module'; import { basename, join, resolve } from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';

const plain = (s) => s.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, '').replace(/\s+/g, ' ').trim();
export const sizes = { tall: [1080, 1350], wide: [1920, 1080], phone: [1080, 1920] };
const FPS = 30;

/** The number of the line that has these words. */
export function lineWith(lines, words, nth = 1, after = 0) {
  const hits = lines.map((l, i) => [plain(l.text), i]).filter(([t, i]) => i >= after && t.includes(plain(words))); if (!hits.length) throw new Error(`nobody says "${words}". Run it with only the episode to see every line.`);
  if (!hits[nth - 1]) throw new Error(`"${words}" is said ${hits.length} times, there is no number ${nth}`); return hits[nth - 1][1];
}
/**
 * Where to cut. Never in the middle of a sentence: a clip starts with a line or with a new place, and ends after the face that follows the
 * last line. `cuts` are the times of new places and cards.
 */
export function windowOf(lines, cuts, end, { first, last, seconds = 15 }) {
  const next = lines[last + 1]?.t ?? end, stop = Math.min(end, Math.max(lines[last].done + .25, Math.min(lines[last].done + 1.5, next - .06)));
  const starts = lines.map((l, i) => { const before = i ? lines[i - 1].done : 0, cut = cuts.findLast((c) => c <= l.t && c >= before - .01 && l.t - c < 2.2); return cut ?? Math.max(before + .02, l.t - .3, 0); });
  if (first !== undefined) return { start: starts[first], stop, first, last };
  let i = last; while (i > 0 && stop - starts[i - 1] <= seconds) i--; return { start: starts[i], stop, first: i, last };
}

function tool(name) { const spots = [process.env.FFMPEG_DIR, 'C:/ffmpeg/bin'].filter(Boolean).flatMap((d) => [join(d, `${name}.exe`), join(d, name)]); return spots.find(existsSync) ?? name; }
function chromium() {
  for (const from of [import.meta.url, new URL('../../../wow-signal/x.js', import.meta.url).href, pathToFileURL(join(process.cwd(), 'x.js')).href]) for (const n of ['playwright-core', 'playwright']) try { return createRequire(from)(n).chromium; } catch { /* the next place */ }
  throw new Error('this needs a browser to draw in: npm install --no-save playwright-core');
}

/** Runs in the page: gets the voices of this part ready and says where everything is. */
const lines = () => park.story.lines.map((l) => ({ t: l.t, end: l.end, done: Math.min(l.done ?? l.end, l.end), who: l.who, text: l.list.join(' ') }));
async function voices([a, b]) { if (!park.aloud) return 0; for (let t = a; t < b + 1; t += 5) await park.aloud.soon(t); return 1; }
async function hear([a, b]) {
  const rate = 48000, lead = .25, ctx = new OfflineAudioContext(2, Math.ceil((b - a + lead) * rate), rate); park.sing(ctx, park.story, lead, a, b); // some noises begin a moment before they are due
  const got = await ctx.startRendering(), skip = lead * rate, one = got.getChannelData(0).subarray(skip), two = got.getChannelData(1).subarray(skip), n = one.length, out = new Int16Array(n * 2), soft = rate * .06, away = rate * .45;
  let top = 0; for (let i = 0; i < n; i++) { const k = Math.min(1, i / soft, (n - i) / away); out[i * 2] = one[i] * k * 32767; out[i * 2 + 1] = two[i] * k * 32767; top = Math.max(top, Math.abs(one[i])); }
  const bytes = new Uint8Array(out.buffer); let s = ''; for (let i = 0; i < bytes.length; i += 32768) s += String.fromCharCode(...bytes.subarray(i, i + 32768)); return { top, pcm: btoa(s) };
}
/** One picture. The name of the show is on it, because a clip travels alone. */
async function picture([t, title, tag]) {
  const show = document.querySelector('canvas'), W = show.width, H = show.height, c = (window.clipCanvas ??= Object.assign(document.createElement('canvas'), { width: W, height: H })), x = c.getContext('2d', { alpha: false }); park.quiet = 1; park.show(t); x.drawImage(show, 0, 0);
  const a = Math.max(1.15, Math.min(2.1, W / H)), h = Math.min(H, W / a), above = h < H * .8 ? (H - h) * .32 : 0, font = '"Comic Sans MS", "Comic Neue", "Chalkboard SE", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
  const say = (s, y, px, color) => { x.font = `700 ${px}px ${font}`; x.lineWidth = px * .22; x.strokeStyle = '#1b121b'; x.strokeText(s, W / 2, y, W * .92); x.fillStyle = color; x.fillText(s, W / 2, y, W * .92); };
  if (above > 60) { const px = Math.min(58, above * .4); say(title, above - px * 1.62, px, '#ffd75e'); say(tag, above - px * .55, 30, '#b9a9c9'); } else { x.globalAlpha = .82; say(tag, 34, 28, '#fffbe8'); x.globalAlpha = 1; }
  const blob = await new Promise((ok) => c.toBlob(ok, 'image/jpeg', .95)); return new Promise((ok) => { const r = new FileReader(); r.onload = () => ok(r.result.slice(r.result.indexOf(',') + 1)); r.readAsDataURL(blob); });
}

async function main() {
  const args = process.argv.slice(2), opt = (n) => { const i = args.indexOf(`--${n}`); return i < 0 ? undefined : args.splice(i, 2)[1]; }, flag = (n) => { const i = args.indexOf(`--${n}`); return i >= 0 && !!args.splice(i, 1); };
  const to = opt('to'), from = opt('from'), seconds = Number(opt('seconds') ?? 15), nth = Number(opt('nth') ?? 1), tag = opt('tag') ?? 'doge park · doginals.lol/dogepark', here = fileURLToPath(new URL('.', import.meta.url)), called = opt('name'), out = opt('out') ?? (existsSync(join(here, '../../.data')) ? join(here, '../../.data/dogepark-clips') : 'clips');
  const whole = flag('all'), shapes = Object.keys(sizes).filter(flag); if (!shapes.length) shapes.push('tall'); const [name, words] = args; if (!name || args.some((a) => a.startsWith('--'))) { console.log(readFileSync(new URL(import.meta.url), 'utf8').split('*/')[0].split('/**')[1].replace(/^ \* ?/gm, '')); process.exit(2); }
  let page = resolve(name); if (!/\.html?$/.test(name)) { if (existsSync(join(here, 'voice/build.mjs'))) { const log = console.log; console.log = () => {}; try { await import('./voice/build.mjs'); } finally { console.log = log; } } page = join(here, `${name}-voice.html`); }
  if (!existsSync(page)) throw new Error(`there is no episode ${name}`);
  const cr = chromium(), launch = { args: ['--autoplay-policy=no-user-gesture-required', '--allow-file-access-from-files'] }, browser = await cr.launch(launch).catch(() => cr.launch({ ...launch, channel: 'chrome' }));
  try {
    for (const shape of shapes) {
      const [W, H] = sizes[shape], tab = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 }); await tab.goto(pathToFileURL(page).href); await tab.waitForFunction(() => window.park?.up, null, { timeout: 90000 });
      const all = await tab.evaluate(lines), more = await tab.evaluate(() => ({ title: park.story.title, end: park.story.end, problems: park.story.problems, cuts: [...park.story.cards.map((c) => c.t), ...Array.from({ length: Math.ceil(park.story.end * 20) }, (_, i) => park.story.last('scene', i / 20)?.v?.t).filter((t, i, l) => t !== undefined && t !== l[i - 1])].sort((a, b) => a - b) }));
      if (more.problems.length) throw new Error(`this episode has lines the show does not understand:\n${more.problems.join('\n')}`);
      if (!words && !whole) { for (const l of all) console.log(`${Math.floor(l.t / 60)}:${String(Math.floor(l.t % 60)).padStart(2, '0')}  ${l.who}: ${l.text}`); return; }
      const hit = whole ? all.length - 1 : lineWith(all, words, nth), last = to ? lineWith(all, to, 1, hit) : hit, first = from ? all.findLastIndex((l, i) => i <= hit && plain(l.text).includes(plain(from))) : to ? hit : undefined; if (first === -1) throw new Error(`nobody says "${from}" before that`);
      const rough = whole ? { start: 0, stop: more.end } : windowOf(all, more.cuts, more.end, { first, last, seconds }); const spoken = await tab.evaluate(voices, [rough.start, rough.stop]);
      const { start, stop, first: a } = whole ? { ...rough, first: 0 } : windowOf(await tab.evaluate(lines), more.cuts, more.end, { first: rough.first, last, seconds }), sound = await tab.evaluate(hear, [start, stop]); if (sound.top < .01) throw new Error('the clip has no sound');
      mkdirSync(out, { recursive: true }); const base = join(out, `${called ?? `${basename(name).replace(/\.html?$/, '')}-${(whole ? 'whole episode' : plain(words)).split(' ').slice(0, 5).join('-')}`}-${shape}`), pcm = `${base}.pcm`; writeFileSync(pcm, Buffer.from(sound.pcm, 'base64'));
      const ff = spawn(tool('ffmpeg'), ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', FPS, '-i', '-', '-f', 's16le', '-ar', 48000, '-ac', 2, '-i', pcm, '-vf', 'scale=in_range=full:out_range=limited:out_color_matrix=bt709,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', 17, '-profile:v', 'high', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-shortest', `${base}.mp4`].map(String), { stdio: ['pipe', 'inherit', 'inherit'] });
      const over = new Promise((ok, no) => { ff.on('error', () => no(new Error('ffmpeg is not installed. Put its folder in FFMPEG_DIR.'))); ff.on('close', (c) => (c ? no(new Error('ffmpeg could not make the video')) : ok())); }); over.catch(() => {}); ff.stdin.on('error', () => {});
      const n = Math.round((stop - start) * FPS); for (let i = 0; i < n && ff.exitCode === null; i++) if (!ff.stdin.write(Buffer.from(await tab.evaluate(picture, [start + i / FPS, more.title || 'Doge Park', tag]), 'base64'))) await Promise.race([new Promise((ok) => ff.stdin.once('drain', ok)), over]);
      ff.stdin.end(); await over; rmSync(pcm); await tab.close(); console.log(`${base}.mp4  ${(stop - start).toFixed(1)} s, ${spoken ? 'real voices' : 'mumbles'}, from "${all[a].text}" to "${all[last].text}"`);
    }
  } finally { await browser.close(); }
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) main().catch((e) => { console.error(`Stopped: ${e.message}`); process.exit(1); });
