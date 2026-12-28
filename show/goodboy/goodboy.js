// A paper doge who is happy to see you. He runs on the Doge Park engine: its puppets, its music and, when it can be
// reached, its voice. Who he is and what he says is plain text at the end of the page.
const { X, clamp, ease, mix, hash, doll, cut, box, oval, blob, both, poly, at, line, words, flat, glow, shade, kit } = park, { sin, cos, min, max, abs, PI, random } = Math, D = document;
const rows = D.querySelector('script[type="text/good-boy"]').textContent.split('\n').map((l) => l.trim()).filter((l) => l && l[0] !== '#');
const about = (k, none) => rows.find((l) => l.startsWith(k + ' '))?.slice(k.length + 1) ?? none, said = (k) => rows.filter((l) => l.startsWith(k + ':')).map((l) => { const [text, sounds = ''] = l.slice(k.length + 1).trim().split(' = '), w = text.split(' '), q = sounds.split(' '), parts = []; let a = 0;
  // A line is made and said a sentence at a time, so he can start before all of it is ready
  w.forEach((x, i) => { if (i === w.length - 1 || (/[.?!]$/.test(x) && i - a > 2 && w.length - i > 3)) { parts.push({ w: w.slice(a, i + 1), sounds: q.length === w.length && q.slice(a, i + 1).join(' ') }); a = i + 1; } });
  return { text, parts }; });
const [who, rate = 1] = about('voice', 'adam 1').split(' '), [skin, pale, ear] = about('coat', '#e2a552 #fff1d8 #c98a3c').split(' '), wall = about('wall', '#e9b872'), name = about('name', 'doge');
const today = new Date(), hour = today.getHours(), part = hour < 5 || hour > 21 ? 'night' : hour < 12 ? 'morning' : hour < 17 ? 'day' : 'evening', dark = part === 'night' || part === 'evening', two = (n) => String(n).padStart(2, '0');

// What he is feeling right now. Every number slides to where it should be, so nothing jumps
const me = { up: 0, joy: 0, talk: 0, px: 0, py: 0, love: 0, hop: 9, tilt: 0, tired: 0, breath: 0 }, goal = { ...me }, hearts = [], hand = { x: 800, y: 300, down: 0, seen: -9 };
let T = 0, last = 0, awake = 0, quietSince = 0, audio, music, speech, breathing = 0, out;

park.add({
  name: 'good-boy', by: 'doginals.lol',
  wear: { collar: { body: (p) => { cut(both([[0, -98], [30, -104], [38, -112], [0, -112]]), about('collar', '#c23b3b'), .5); at(0, -90, () => { cut(oval(0, 0, 14), '#f6c52e', .6); park.read('Ð', 0, 1, 18, '#8a5a00', p); }); } } },
  cast: { goodboy: { say: '#ffd75e', voice: [215, 1, 'soft'], draw(p) {
    const chest = me.breath * .05, sleep = 1 - me.up;
    doll({ skin, pale, ear, wear: ['good-boy/collar'], big: 1 }, { ...p, T, x: 800, y: 86, size: 2.15 + chest, dir: 1, body: 1, walk: 0, busy: '', a0: .12 + me.joy * .1, a1: .12 + me.joy * .1, tilt: me.tilt + sleep * .13 + me.joy * sin(T * 9) * .035, nod: -sleep * 26 - me.tired * 6, lean: me.tilt * .25, px: me.px, py: me.py, talk: me.talk, felt: me.hop,
      lid: max(sleep * 1.2, me.tired * .45), brow: -.12 * me.up, smile: .35 + me.joy * .65 + me.love * .2, open: me.joy > .75 && !me.talk ? .22 : 0, ears: .15 + sleep * .5 + me.joy * .35, pupil: 1.12 + me.joy * .1, joy: me.joy, tears: 0, red: 0, item: '', dance: 0, wear: '',
      extra: [me.joy > .4 && 'blush', me.joy > .75 && 'tongue', me.up > .8 && 'shine', sleep > .7 && 'snore'].filter(Boolean).join(' ') });
  } } },
  scenes: { nook: { draw() {
    // A small warm room. The window knows what time it is where you are
    flat(wall, -600, 1260); X.fillStyle = '#ffffff16'; for (let x = -700; x < 2300; x += 130) X.fillRect(x, -600, 62, 1260);
    const sky = { morning: '#ffd9a8', day: '#8fd6f5', evening: '#f0946c', night: '#28305e' }[part];
    cut(box(150, 96, 330, 330), '#fff4dc', 2.4); X.save(); X.beginPath(); X.rect(172, 118, 286, 286); X.clip(); flat(sky, 100, 330, 160, 310);
    if (part === 'night') { cut(oval(372, 196, 38), '#f8efc4', 1); for (let i = 0; i < 16; i++) { X.globalAlpha = .55 + sin(T * 1.6 + i * 2) * .4; flat('#fff', 126 + hash(i + 5) * 200, 5, 176 + hash(i) * 270, 5); } X.globalAlpha = 1; } else { cut(oval(part === 'evening' ? 260 : 360, { morning: 300, day: 186, evening: 318 }[part], 42), part === 'evening' ? '#ffd27a' : '#ffe06b', 1); for (const [q, y] of [[0, 190], [190, 236]]) park.cloud((q + T * 5) % 420 + 110, y, .42); }
    cut(blob([[150, 430], [160, 350], [240, 326], [330, 352], [430, 330], [480, 360], [480, 430]]), part === 'night' ? '#33507a' : '#7cc56f', 1); X.restore();
    cut(box(308, 112, 14, 298, 1), '#fff4dc', .6); cut(box(166, 254, 298, 14, 1), '#fff4dc', .6); cut(box(134, 418, 362, 24), '#fff4dc', 1.4);
    for (const q of [-1, 1]) cut(blob([[315 + q * 214, 66], [315 + q * 120, 66], [315 + q * 132, 220], [315 + q * (158 + sin(T * .8 + q) * 5), 420], [315 + q * 216, 430]]), '#d9705f', 1.6); cut(box(76, 54, 478, 18), '#8a5a3c', 1);
    at(238, 400, () => { cut(oval(0, 0, 23, 21), '#6fae3c', 1); X.fillStyle = '#98cf5e'; X.fill(oval(-7, -7, 6, 4)); }); // a kabosu, for the first one
    // His things: a shelf, a picture of friends, a lamp
    cut(box(1130, 250, 330, 20), '#8a5a3c', 2); [['#4cb3e8', 74], ['#ffd23f', 92], ['#d8433f', 66], ['#7be07b', 84]].forEach(([c, h], i) => at(1160 + i * 32, 250, () => cut(box(0, -h, 27, h, 1), c, .8), i === 3 ? .1 : 0));
    at(1382, 196, () => { cut(box(-46, -50, 92, 100), '#fffaf0', 1.4); flat('#a8def2', -40, 80, -36, 72); cut(oval(-11, 12, 20, 19), '#e2a552', .5); cut(oval(16, 18, 16, 15), '#fbf4e8', .5); X.fillStyle = '#33222b'; for (const [x, y] of [[-17, 8], [-6, 8], [11, 15], [21, 15]]) X.fill(oval(x, y, 2.4)); }, .05);
    at(1420, 0, () => { cut(box(-7, 452, 14, 260), '#6b432c', 1); cut(oval(0, 716, 62, 14), '#6b432c', 1); cut(poly([[-52, 372], [52, 372], [88, 474], [-88, 474]]), dark ? '#ffe7a8' : '#f3d9a4', 2); });
    flat('#a86b45', 640, 900); for (let i = 0; i < 6; i++) line([[-700, 668 + i * i * 9 + i * 20], [2300, 668 + i * i * 9 + i * 20]], '#955b38', 4); cut(box(-700, 622, 3000, 24, 2), '#f6e2bd', 1);
    cut(blob([[250, 812], [470, 742], [820, 726], [1180, 746], [1360, 812], [1190, 884], [800, 902], [430, 880]]), '#c4574f', .8); X.fillStyle = '#e8a34f'; X.fill(blob([[330, 812], [510, 762], [820, 748], [1130, 766], [1280, 812], [1120, 864], [800, 880], [490, 860]]));
    at(800, 806, () => { cut(oval(0, 0, 316, 78), '#5f86b8', 2.4); cut(oval(0, -10, 262, 54), '#8db3dc', .6); });
    at(1180, 806, () => { cut(poly([[-64, -30], [64, -30], [80, 22], [-80, 22]]), '#d8433f', 1.6); words(name, 0, -2, 30, '#fffbe8', { high: 0 }); });
    at(440, 818, () => cut(blob([[-52, -8], [-66, -26], [-44, -34], [-34, -14], [34, -14], [44, -34], [66, -26], [52, -8], [66, 12], [44, 20], [34, 2], [-34, 2], [-44, 20], [-66, 12]]), '#fffaf0', 1.2), -.18);
  }, front() {
    // Hearts for every bit of petting
    for (const h of hearts) { const k = (T - h.t) / 1.9; if (k < 1) { X.globalAlpha = clamp((1 - k) * 2.2); at(h.x + sin(T * 3 + h.t * 9) * 16, h.y - ease(k) * 190, () => cut(both([[0, -6], [8, -16], [19, -8], [12, 6], [0, 18]]), h.c, .8), sin(h.t * 7) * .3, h.s * ease(min(1, k * 6))); X.globalAlpha = 1; } }
    if (me.up < .6) for (let i = 0; i < 3; i++) { const k = (T * .3 + i / 3) % 1; X.globalAlpha = (1 - k) * (1 - me.up); words('z', 960 + k * 110 + sin(k * 7) * 12, 330 - k * 190, 40 + k * 40, '#fffbe8', { edge: 9 }); X.globalAlpha = 1; }
    if (breathing) { const r = 60 + me.breath * 62; at(wide < 1600 ? 1180 : 1240, 470, () => { X.globalAlpha = .92; cut(oval(0, 0, 100), '#bfe6fb', 2); X.globalAlpha = 1; words(goal.breath ? 'in' : 'out', 0, 2, 54, '#33506e', { high: 0 }); }, 0, r / 100); }
  }, light() { if (dark) shade(part === 'night' ? '#a9a6d6' : '#f2cfb8', () => { glow(1420, 470, 620, '#6b4a1c'); glow(800, 560, 520, '#3a2a18'); }); } } },
});

// ---- What he says next: a hello for this hour, one for this day, then all the others before any comes back
const pick = (list, n) => list[((n % list.length) + list.length) % list.length], day = Math.floor((today - today.getTimezoneOffset() * 6e4) / 864e5), bag = [], queue = [];
const special = said(`${two(today.getMonth() + 1)}-${two(today.getDate())}`)[0], week = today.getDay();
queue.push(special || pick(said(part), day)); if (!special && week === 1 && part !== 'night') queue.push(said('monday')[0]); if (!special && (week === 0 || week === 6) && part === 'day') queue.push(said('weekend')[0]);
const all = said('say'), first = pick(all, day * 7);
queue.push(first);
const more = () => { while (queue.length < 3) { if (!bag.length) bag.push(...all.filter((l) => l !== first || all.length < 2).sort(() => random() - .5)); queue.push(bag.pop()); } };

// ---- His voice. The pack makes the lines of a script ahead of time, so it gets a script of what he will say next
const id = (q) => `aloud ${who} ${q.sounds}`, ready = (q) => !q.sounds || lost || park.aloud?.clips[id(q)], calm = ['in', 'out', 'again', 'good'].map((k) => said(k)[0]), pets = said('pet');
let lost = 0, wanted = '', now, wide = 1600, set = '';
function rehearse() {
  more(); const list = [now, ...(breathing ? calm : []), ...queue.slice(0, 2), ...(awake ? [pick(pets, (wake.pets || 0) >> 2), ...calm.slice(0, 2)] : [])].filter(Boolean).flatMap((l) => l.parts), text = `title good boy\n${set}wait 3600\n` + list.map((q) => (park.aloud && q.sounds ? `${id(q)}\n` : '') + `goodboy: ${q.w.join(' ')}`).join('\n');
  if (text === wanted) return; wanted = text; park.tell(text); park.aloud?.soon(0);
}
const voice = about('sound'); lost = !voice && !globalThis.ChotuTTS; if (!lost) (globalThis.ChotuTTS ? Promise.resolve() : park.get(voice).then((t) => new Function(t)())).then(() => __ALOUD__()).then(() => { wanted = ''; if (set) rehearse(); }, () => { lost = 1; });

const bar = D.createElement('div'), button = D.createElement('button');
bar.setAttribute('aria-live', 'polite');
bar.style.cssText = 'position:fixed;left:0;right:0;pointer-events:none;text-align:center;font:700 40px "Comic Sans MS","Comic Neue","Chalkboard SE",cursive;color:#ffd75e;-webkit-text-stroke:.22em #1b121b;paint-order:stroke fill;line-height:1.25;padding:0 5%;box-sizing:border-box;text-wrap:balance';
button.textContent = 'breathe with me'; button.style.cssText = 'position:fixed;right:16px;top:16px;border:0;border-radius:99px;padding:.6em 1.1em;font:700 17px "Comic Sans MS","Comic Neue","Chalkboard SE",cursive;background:#fffbe8;color:#33222b;box-shadow:0 3px 0 #0003;cursor:pointer;display:none';

// Says a line: every sentence starts when the one before it is over and its voice is there. He waits for his voice, and only goes on without it when it is not coming
const patient = 60, thought = D.createElement('div'); thought.textContent = 'thinking what to say'; thought.style.cssText = 'position:fixed;left:0;right:0;bottom:14px;text-align:center;font:700 18px "Comic Sans MS","Comic Neue","Chalkboard SE",cursive;color:#fffbe8;text-shadow:0 2px 6px #000a;transition:opacity .4s;opacity:0;pointer-events:none';
function say(l) {
  hush(); now = l; wanted = ''; rehearse(); bar.style.opacity = 1; bar.replaceChildren(...l.parts.flatMap((q) => q.w.map((w) => { const e = D.createElement('span'); e.textContent = w + ' '; e.style.cssText = 'transition:opacity .16s;opacity:0'; return e; })));
  speech = { l, i: -1, since: T, end: T, words: [...bar.children], n: 0, mouth: [] };
}
function sentence() {
  const s = speech, q = s.l.parts[s.i + 1]; if (T < s.end) return; if (!q) { speech = now = 0; quietSince = T; setTimeout(() => { if (!speech && s.words[0]?.parentNode === bar) bar.style.opacity = 0; }, 3200); if (!sentence.hello) { sentence.hello = 1; setTimeout(() => { if (!speech && T - (hand.pet ?? -9) > 1) next(); }, 1500); } return; }
  const slow = !ready(q) && T - s.since < patient; thought.style.opacity = +(slow && T - s.since > 1.2); if (slow) return; const pcm = q.sounds && park.aloud?.clips[id(q)]; s.i++; s.t = T; s.mouth = []; let long = .4 + q.w.length * .28;
  if (pcm && audio) {
    const b = audio.createBuffer(1, pcm.length, 24000), g = audio.createGain(), o = audio.createBufferSource(); b.getChannelData(0).set(pcm); o.buffer = b; o.playbackRate.value = +rate; g.gain.value = 1.25; o.connect(g).connect(audio.destination); o.start(); s.source = o; long = b.duration / rate;
    for (let i = 0; i < pcm.length; i += 960) { let v = 0; for (let k = i; k < i + 960 && k < pcm.length; k++) v += pcm[k] ** 2; s.mouth.push(clamp((v / 960) ** .5 * 6.5)); }
  } else if (audio) { // No voice here: he mumbles like everybody in the park
    const st = park.tell(`${set}goodboy: ${q.w.join(' ')}`); long = st.end; s.source = quietly(() => park.sing(audio, st, audio.currentTime + .05)); wanted = ''; rehearse();
  }
  const size = (w) => w.length + (/[.?!]$/.test(w) ? 5 : /,$/.test(w) ? 3 : 1), sum = q.w.reduce((n, w) => n + size(w), 0); let n = 0;
  for (const w of q.w) { s.words[s.n++].at = T + n / sum * long * .96; n += size(w); } s.long = long; s.end = T + long + .12; s.since = s.end;
}
function hush() { thought.style.opacity = 0; try { speech?.source?.stop(); } catch { /* already over */ } speech = now = 0; }
const next = (l) => { if (!speech && !breathing && awake) say(l || queue.shift()); };

// The music plays under him and goes down while he speaks
function quietly(f) { Object.defineProperty(audio, 'destination', { value: out, configurable: true }); try { return f(); } finally { delete audio.destination; } }
function band() {
  if (!audio) return; music?.stop(); const st = park.tell(`title good boy\n${set}music ${dark ? 'night' : 'cozy'}\nwait 600`); wanted = ''; music = quietly(() => park.sing(audio, st, audio.currentTime + .1)); rehearse(); clearTimeout(band.again); band.again = setTimeout(band, 598e3);
}
const tone = (f, long, v, to = f) => { if (!audio) return; const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime; o.type = 'triangle'; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(to, t + long); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + long); o.connect(g).connect(audio.destination); o.start(t); o.stop(t + long); };

function wake() {
  try { audio ??= new AudioContext(); audio.resume(); out ??= audio.createGain(); out.gain.value = .55; out.connect(audio.destination); } catch { audio = 0; }
  awake = 1; bar.replaceChildren(); me.hop = 0; quietSince = T; tone(300, .09, .2, 700); button.style.display = ''; if (!music) band(); setTimeout(() => next(), 600);
}
function rest() { awake = 0; hint.on = 0; hush(); bar.replaceChildren(); button.style.display = 'none'; music?.stop(); music = 0; clearTimeout(band.again); rehearse(); }

// Four seconds in, six out, three times
async function breathe() {
  if (breathing) return; hush(); breathing = 1; button.style.display = 'none'; rehearse(); const mine = breathe.n = (breathe.n || 0) + 1, wait = (s) => new Promise((ok) => { const end = T + s, look = () => (T >= end ? ok() : setTimeout(look, 60)); look(); }), ok = () => awake && breathe.n === mine, tell = (i) => calm[i] && say(calm[i]);
  await wait(.5); for (let i = 0; i < 3 && ok(); i++) { tell(i ? 2 : 0); goal.breath = 1; await wait(4.2); if (!ok()) break; if (!i) tell(1); goal.breath = 0; await wait(6); }
  goal.breath = 0; breathing = 0; if (ok()) { tell(3); button.style.display = ''; }
}
button.onclick = (e) => { e.stopPropagation(); breathe(); };

// ---- Your hand
const canvas = X.canvas, spot = (e) => { const r = canvas.getBoundingClientRect(), W = r.width, H = r.height, a = clamp(W / H, 1.15, 2.1), w = min(W, H * a), h = min(H, w / a), near = H > W ? 1060 : 1600, S = min(w / near, h / near / .5625), y = h < H * .8 ? (H - h) * .32 : (H - h) / 2; if (near !== wide || !set) { wide = near; set = `scene nook\ngoodboy at 800\ncamera 800 450 ${wide}\n`; } place(w / 1600, y, h, W, H); return [(e.clientX - W / 2) / S + 800, (e.clientY - y - h / 2) / S + 450]; };
function place(S, y, h, W, H) { const low = H - y - h > H * .16, px = low ? min(W * .066, H * .046) : max(15, 40 * S); bar.style.fontSize = px + 'px'; low ? (bar.style.top = y + h + px * .7 + 'px', bar.style.bottom = '') : (bar.style.bottom = max(8, H - y - h + px * .5) + 'px', bar.style.top = ''); }
const size = () => { spot({ clientX: 0, clientY: 0 }); wanted = ''; rehearse(); }, onHim = (x, y) => abs(x - 800) < 225 && y > 130 && y < 800;
let rubbed = 0, since = 0;
canvas.onclick = null; canvas.style.touchAction = 'none'; canvas.style.cursor = 'grab';
canvas.addEventListener('pointerdown', (e) => { const [x, y] = spot(e); Object.assign(hand, { x, y, down: 1, seen: T, moved: 0, woke: !awake }); if (!awake) return wake(); audio && audio.resume(); });
canvas.addEventListener('pointermove', (e) => {
  const [x, y] = spot(e), far = Math.hypot(x - hand.x, y - hand.y), on = awake && onHim(x, y) && (hand.down || e.pointerType === 'mouse'); hand.moved += far; Object.assign(hand, { x, y, seen: T }); if (!on) return;
  rubbed += far; since += far; goal.love = 1; goal.joy = 1; hand.pet = T; goal.tilt = clamp((x - 800) / 900, -.16, .16); quietSince = T;
  if (since > 190) { since = 0; if (hearts.length > 24) hearts.shift(); hearts.push({ x, y: y - 30, t: T, s: 1.1 + random() * 1.1, c: ['#ff6b81', '#ff9db0', '#ffd75e'][random() * 3 | 0] }); tone(190 + random() * 60, .07, .05, 120); }
  if (rubbed > 1700 && !speech && !breathing) { rubbed = 0; wake.pets = (wake.pets || 0) + 1; next(wake.pets % 4 === 1 ? pick(pets, wake.pets >> 2) : undefined); }
});
const up = () => { if (hand.down && awake && hand.moved < 24 && T - hand.seen < 1 && onHim(hand.x, hand.y) && !hand.woke) { me.hop = 0; tone(420, .08, .16, 760); if (speech) hush(), bar.replaceChildren(); next(); } hand.down = 0; };
canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', () => { hand.down = 0; });
addEventListener('keydown', (e) => { if (!/^( |Enter|Arrow)/.test(e.key) || e.target === button) return; e.stopImmediatePropagation(); if (e.key[0] === 'A') return; e.preventDefault(); if (!awake) wake(); else if (!speech) { me.hop = 0; goal.joy = 1; hand.pet = T; next(); } }, true);
addEventListener('resize', size); D.addEventListener('visibilitychange', () => { if (audio) D.hidden ? audio.suspend() : awake && audio.resume(); });

function frame(ms) {
  const dt = min(.05, (ms - last) / 1000 || 0); last = ms; T += dt; me.hop += dt;
  const petted = T - (hand.pet ?? -9), near = T - hand.seen < 4;
  goal.up = awake; if (petted > .7) goal.joy = 0, goal.tilt = speech ? .05 : 0; if (petted > 5) goal.love = 0;
  if (near && petted > .5) { goal.px = clamp((hand.x - 800) / 520, -1, 1); goal.py = clamp((hand.y - 330) / 380, -.9, .9); } else { const k = floor(T / 2.7); goal.px = speech || hash(k) < .6 ? .1 : hash(k + 9) * 1.6 - .8; goal.py = speech ? .1 : hash(k + 4) * .5 - .1; }
  if (breathing) goal.px = .55, goal.py = 0;
  goal.tired = awake && !speech && !breathing ? clamp((T - quietSince - 70) / 50) : 0; if (awake && T - quietSince > 150 && !breathing) rest();
  goal.talk = 0;
  if (speech) { sentence(); const s = speech, t = T - s.t; if (s && s.i >= 0 && t < s.long) goal.talk = s.mouth.length ? s.mouth[floor(t * rate / .04)] || 0 : max(0, sin(t * 21)) * .6; if (s) for (const w of s.words) if (T >= w.at) w.style.opacity = 1; }
  if (out) out.gain.setTargetAtTime(speech && speech.i >= 0 ? .26 : .55, audio.currentTime, .25);
  for (const [k, speed] of [['up', 4], ['joy', 7], ['love', 3], ['px', 6], ['py', 6], ['tilt', 5], ['talk', 26], ['tired', .8]]) me[k] += (goal[k] - me[k]) * (1 - Math.exp(-dt * speed));
  me.breath += clamp(goal.breath - me.breath, -dt / 5.6, dt / 4); // even, like a breath
  park.show(T % 3500); if (!awake) { X.setTransform(1, 0, 0, 1, 0, 0); hint(); } requestAnimationFrame(frame);
}
const floor = Math.floor;
function hint() { if (hint.on) return; hint.on = 1; bar.textContent = `${name} is asleep. pet him.`; bar.style.opacity = 1; }
park.quiet = 1;
park.ready = () => { D.body.append(bar, button, thought); D.title = name; size(); requestAnimationFrame(frame); };
