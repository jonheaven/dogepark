// The News pack for Doge Park: the rooms where the news is made louder. A real newsroom, a crypto channel that is always BREAKING,
// a podcast with two microphones too many, and the people who live in them. Everything is our own: no real channel, no real face.
const { X, sin, cos, PI, TAU, hash, clamp, blob, both, oval, poly, box, cut, at, line, words, flat, shade, glow, read } = park;
const fill = (shape, colour) => { X.fillStyle = colour; X.fill(shape); };
const rect = (x, y, w, h, colour) => { X.fillStyle = colour; X.fillRect(x, y, w, h); };
const INK = '#26222e', GREEN = '#35c56b', RED = '#e5484d', GOLD = '#ffd23f';
const floor = (c, d) => { flat(c, 640, 900); for (let i = 0; i < 5; i++) line([[-700, 672 + i * i * 14 + i * 22], [2300, 672 + i * i * 14 + i * 22]], d, 4); };
// A chart that only knows one direction at a time
const candles = (x, y, w, h, t, down, n = 12) => { const s = w / n; let v = h * .5; for (let i = 0; i < n; i++) { const up = down ? hash(i + 7) > .78 : hash(i + 3) > .22, k = (16 + hash(i + floor0(t * 2)) * 30) * (h / 300); v = clamp(v + (up ? -k : k), 20, h - 20); const top = up ? v : v - k, c = up ? GREEN : RED; line([[x + i * s + s * .5, y + top - 12], [x + i * s + s * .5, y + top + k + 12]], c, 3); rect(x + i * s + s * .2, y + top, s * .6, k, c); } };
const floor0 = Math.floor;
// The crawl at the bottom of every screen. It never says anything good
const crawl = (y, text, t, bg = RED, fg = '#fff') => { rect(-700, y, 3000, 50, bg); X.save(); X.beginPath(); X.rect(-700, y, 3000, 50); X.clip(); const w = text.length * 15 + 200; for (let x = -((t * 160) % w) - 700; x < 2300; x += w) words(text, x, y + 26, 26, fg, { align: 'left', high: 0 }); X.restore(); };
const desk = (x, w, top, bottom, logo, sub) => { cut(box(x - w / 2, top, w, 720 - top + 40, 3), top > 560 ? '#2b3c78' : '#1a2350', 3); rect(x - w / 2, top, w, 14, bottom); words(logo, x, top + 70, 52, '#fff', { edge: 8 }); if (sub) words(sub, x, top + 118, 22, bottom, { high: 0 }); };
// He is everywhere. Pause and look
const zorb = (x, y, s = 1) => at(x, y, () => { for (const q of [-1, 1]) line([[q * 6, -12], [q * 10, -24]], '#4f9e4b', 2); cut(oval(0, 0, 13, 12), '#7fce6a', .3); for (const q of [-1, 1]) cut(oval(q * 5, -2, 3), '#26222e', 0); }, 0, s);
const mic = (x, y, k = 1) => at(x, y, () => { line([[0, 0], [0, -60 * k]], '#3a3f55', 6); cut(oval(0, -74 * k, 13, 20), '#3a3f55', .6); }, 0, 1);

park.add({
  name: 'news', by: 'doginals.lol',
  scenes: {
    // Doge Park News. Calm voice, terrible week. A desk to sit behind: anchor at desk
    newsroom: {
      desk: { x: 800, y: 0, size: 1 },
      draw(v) {
        flat('#0e1a3c', -600, 1240); for (let i = 0; i < 9; i++) line([[i * 200 - 100, -600], [i * 200 - 100, 640]], '#15255a', 3); floor('#1b2147', '#232a58');
        cut(box(420, 70, 760, 420, 3), '#0a1230', 3); rect(440, 90, 720, 380, v.has('night') ? '#101a3a' : '#123c7a');
        for (const [x, y, a, b] of [[560, 220, 90, 60], [700, 300, 50, 80], [880, 200, 120, 70], [1000, 330, 60, 50], [1080, 230, 40, 30]]) fill(blob([[x - a, y], [x - a * .4, y - b], [x + a * .6, y - b * .8], [x + a, y + b * .2], [x, y + b]]), '#2f6fc0');
        words('DPN', 800, 150, 64, '#fff', { edge: 8 }); words('1 Đ = 1 Đ', 1120, 452, 14, '#5f8fd0', { align: 'right', high: 0 }); zorb(1172, 86, .6); words('DOGE PARK NEWS', 800, 200, 24, '#9fc8ff', { high: 0 });
        for (const x of [150, 1450]) { cut(oval(x, 200, 70), '#fffaf0', 2); line([[x, 200], [x, 150]], INK, 5); line([[x, 200], [x + 30 + sin(v.t * .2) * 6, 214]], INK, 5); words(x < 800 ? 'HERE' : 'MARS', x, 300, 22, '#9fc8ff', { high: 0 }); }
      },
      front() { desk(800, 620, 600, '#e5484d', 'DPN', 'we are as surprised as you'); },
      light(v) { if (v.has('night')) shade('#c9cff0', () => glow(800, 300, 600, '#16325c')); },
    },
    // The channel. Everything is breaking, everything is 1000x, nothing is advice. cryptotv dump turns the wall red
    cryptotv: {
      desk: { x: 800, y: 0, size: 1 },
      draw(v) {
        const dump = v.has('dump'), t = v.t;
        flat('#14081f', -600, 1240); for (let i = 0; i < 30; i++) line([[i * 110 - 700, -600], [i * 110 - 300, 640]], '#241035', 6); floor('#1c0f2a', '#2c1840');
        cut(box(380, 60, 840, 440, 4), '#090510', 4); rect(398, 78, 804, 404, dump ? '#2a0a10' : '#08261a'); candles(420, 110, 760, 340, t, dump, 16); zorb(1190, 470, .8); words('sponsored by nobody', 800, 474, 12, '#3a2a4a', { high: 0 });
        words(dump ? 'BUY THE DIP' : 'TO THE MOON', 800, 128, 40, dump ? RED : GREEN, { edge: 7 });
        const hot = .5 + .5 * sin(t * 6); X.globalAlpha = .55 + hot * .45; words('1000X', 210, 180, 86, '#ff4fd8', { edge: 10, turn: -.12 }); words('NFA', 1390, 170, 64, '#4fe8ff', { edge: 9, turn: .1 }); X.globalAlpha = 1;
        for (const [x, y] of [[190, 320], [1410, 330]]) at(x, y + sin(t * 3 + x) * 10, () => { cut(blob([[0, -60], [22, -20], [22, 40], [-22, 40], [-22, -20]]), '#e6e9ff', 1); cut(oval(0, -8, 10), '#4fe8ff', .5); fill(blob([[-14, 42], [14, 42], [0, 80 + hash(floor0(t * 12)) * 30]]), '#ffb400'); }, .5 * (x < 800 ? -1 : 1));
        for (let i = 0; i < 7; i++) { cut(oval(120 + i * 230, 560, 14), ['#ff4fd8', '#4fe8ff', GOLD][i % 3], .5); }
      },
      front(v) { desk(800, 640, 590, '#ff4fd8', 'SUCH ALPHA', 'not financial advice (it is)'); crawl(850, v.has('dump') ? 'BREAKING: IT IS FINE  ///  HODL  ///  THIS IS HEALTHY  ///  WHERE IS EVERYBODY  ///  ' : 'BREAKING: NUMBER GO UP  ///  1000X INCOMING  ///  DOGE STILL 1 DOGE  ///  EXPERT WRONG 47TH TIME  ///  MUCH BREAKING  ///  NOT FINANCIAL ADVICE  ///  SMASH THAT LIKE  ///  ', v.t, v.has('dump') ? RED : '#ff4fd8'); },
      light(v) { shade('#e8d8ff', () => glow(800, 300, 700, v.has('dump') ? '#4a0a18' : '#2a0a4a')); },
      sound({ osc, env }, a, b) { osc(a, b - a, [[0, 55], [b - a, 55]], 'sawtooth', env(a, [[0, 0], [.3, .02], [b - a - .1, .02], [b - a, 0]])); },
    },
    // Two microphones, three opinions, zero guests who know anything
    podcast: {
      desk: { x: 800, y: 0, size: 1 },
      draw(v) {
        flat('#2a2333', -600, 1240); floor('#3a3040', '#463a4e');
        for (let r = 0; r < 6; r++) for (let i = 0; i < 18; i++) { const x = i * 90 - 20 + (r % 2) * 45, y = 40 + r * 90; fill(poly([[x, y], [x + 40, y - 34], [x + 80, y]], 1), r % 2 ? '#3d3448' : '#463c52'); }
        cut(box(620, 90, 360, 110, 4), '#14101c', 2); words('THE DIP', 800, 132, 46, '#ff8a4c', { edge: 7 }); words('a podcast', 800, 176, 22, '#ffd9a0', { high: 0 });
        cut(box(1260, 120, 170, 64, 3), (v.t % 2) < 1.6 ? '#e5484d' : '#5a1c22', 1); words('ON AIR', 1345, 154, 30, '#fff', { high: 0 });
        at(250, 300, () => { cut(box(-70, -110, 140, 220, 3), '#14101c', 2); words('EP', 0, -40, 40, '#fff', { high: 0 }); words('#' + (400 + floor0(v.t / 60)), 0, 20, 40, GOLD, { high: 0 }); words('guest: still nobody', 0, 80, 14, '#8a7a9a', { high: 0 }); });
      },
      front() { cut(box(380, 610, 840, 160, 4), '#5a3d2c', 3); rect(380, 610, 840, 12, '#7a5540'); for (const x of [430, 1170]) { line([[x, 612], [x, 520], [x + (x < 800 ? 70 : -70), 560]], '#14101c', 8); at(x + (x < 800 ? 70 : -70), 548, () => { cut(oval(0, 0, 26, 40), '#2b2b33', 1); for (let i = -2; i < 3; i++) line([[-20, i * 12], [20, i * 12]], '#4a4a55', 2); }); } },
    },
  },
  props: {
    // prop chyron says BREAKING|DOGE BUYS COUCH BACK. The bar under everything. Red until it says something calm
    chyron: { z: 8, draw(p) {
      const [a, b = ''] = p.get('says', 'BREAKING|THINGS ARE HAPPENING').split('|'), k = clamp(p.age * 4);
      at(-p.x + 800, 0, () => { rect(-800 - (1 - k) * 1600, 742, 1600, 78, '#fffaf0'); rect(-800 - (1 - k) * 1600, 742, 360, 78, RED); words(a, -620 - (1 - k) * 1600, 782, 32, '#fff', { high: 0 }); words(b, -420 - (1 - k) * 1600, 782, 32, INK, { align: 'left', high: 0 }); rect(-800, 820, 1600, 36, '#1a2350'); words('DPN  •  LIVE  •  ' + (p.get('ticker', 'DOGE ▲ 0.42  •  RENT ▲ 12%  •  HOPE ▼ 3%')), -780, 838, 20, '#9fc8ff', { align: 'left', high: 0 }); });
    } },
    // The giant screen. prop bigchart says DOGE, prop bigchart down 1 makes it red
    bigchart: { z: 1, draw(p) { const down = +p.get('down', 0) > .5; cut(box(-280, 140, 560, 420, 4), '#14101c', 4); rect(-262, 158, 524, 384, down ? '#2a0a10' : '#08261a'); candles(-250, 190, 500, 330, p.t, down, 12); words(p.get('says', 'DOGE'), -240, 186, 36, down ? RED : GREEN, { align: 'left', high: 0 }); words(down ? '▼ 69%' : '▲ 420%', 240, 186, 32, down ? RED : GREEN, { align: 'right', high: 0 }); for (const x of [-120, 120]) line([[x, 560], [x * 1.3, 720]], '#3a3f55', 10); } },
    // Studio camera. Points at whoever is about to say something they regret
    studiocam: { z: 5, draw(p) { at(0, 720, () => { for (const q of [-1, 0, 1]) line([[0, -250], [q * 90, 0]], '#3a3f55', 8); cut(box(-110, -340, 190, 110, 3), '#2b2b33', 2); cut(box(80, -320, 70, 70, 2), '#14101c', 1); cut(oval(150, -285, 30), '#4fe8ff', .5); cut(box(-80, -370, 40, 24, 1), p.t % 1.4 < 1 ? RED : '#5a1c22', .5); words('DPN', -30, -282, 30, '#fff', { high: 0 }); }); } },
    // The halo of every channel. Makes anybody look like they know
    ringlight: { z: 4.8, draw(p) { at(0, 720, () => { line([[0, 0], [0, -300]], '#3a3f55', 7); for (const q of [-1, 1]) line([[0, -10], [q * 60, 0]], '#3a3f55', 6); X.globalAlpha = .18; fill(oval(0, -400, 160), '#fff6c8'); X.globalAlpha = 1; X.beginPath(); X.ellipse(0, -400, 96, 96, 0, 0, TAU); X.strokeStyle = '#fffbe6'; X.lineWidth = 22; X.stroke(); }); } },
    // prop onair. A sign that is lit when it should not be
    onair: { z: 1, draw(p) { cut(box(-110, 80, 220, 74, 3), +p.get('off', 0) > .5 ? '#5a1c22' : RED, 1.5); words('ON AIR', 0, 118, 36, '#fff', { high: 0 }); } },
    // Breakfast of the channel. prop canpile, the cans of one stream
    canpile: { z: 4.5, draw(p) { for (let r = 0; r < 4; r++) for (let i = 0; i < 4 - r; i++) at(-90 + i * 60 + r * 30, 690 - r * 66, () => { cut(box(-24, -32, 48, 64, 2), ['#4fe8ff', '#ff4fd8', '#7cff6b'][(i + r) % 3], 1); words('ZAP', 0, 0, 16, INK, { high: 0 }); }); } },
  },
  cast: {
    // Has read a teleprompter through two wars and a dog wedding without blinking
    anchor: { skin: '#d9b88a', pale: '#fff4e2', ear: '#a88456', brow: '#5a4030', big: 1.02, wear: ['swoop', 'suit'], say: '#cfe2ff', voice: [128, .85, 'calm'] },
    // Yells at a chart for a living. The chart does not listen either
    shill: { skin: '#f0b04a', pale: '#fff1d8', ear: '#c9822a', brow: '#7a4a10', big: 1.05, wear: ['hype', 'chain', 'neonshades'], say: '#ff9af0', voice: [190, 1.25, 'gruff'] },
    // Three hours a day, about everything, on purpose
    podbro: { skin: '#b98a5c', pale: '#f6e2c6', ear: '#8a6038', brow: '#4a3020', big: 1.08, wear: ['podset', 'zip'], say: '#ffd08a', voice: [140, 1, 'warm'] },
    // Brings the coffee, fixes the stream, writes the script, gets no credit. Runs the whole show
    intern: { skin: '#eacda0', pale: '#fffaf0', ear: '#c4a274', brow: '#8f7450', big: .86, wear: ['lanyard'], say: '#b3ffd9', voice: [300, 1, 'tiny'] },
  },
  wear: {
    swoop: { head(p) { at(0, -60, () => { cut(blob([[-60, 10], [-50, -24], [10, -34], [62, -14], [66, 10], [20, -4]]), '#3a2a22', 1); cut(blob([[10, -30], [50, -40], [70, -20], [40, -16]]), '#4a3a30', .5); }); } },
    suit: { body(p) { cut(both([[0, -104], [36, -104], [52, -56], [50, -12], [0, -10]]), '#263254', .8); cut(both([[0, -104], [14, -104], [0, -60]]), '#fffaf0', .4); cut(poly([[-6, -100], [6, -100], [9, -64], [0, -54], [-9, -64]]), RED, .4); } },
    hype: { body(p) { cut(both([[0, -104], [38, -104], [54, -56], [52, -12], [0, -10]]), '#c03ad0', .8); for (const [x, y] of [[-30, -80], [24, -60], [-20, -34], [34, -30]]) fill(poly([[x, y - 8], [x + 6, y], [x, y + 8], [x - 6, y]], 0), '#ffe6ff'); read('1000X', 0, -40, 14, GOLD, p); } },
    chain: { body(p) { line([[-34, -102], [-20, -70, 0, -62], [20, -70, 34, -102]], GOLD, 6); at(0, -56, () => { cut(oval(0, 0, 15), GOLD, .6); read('Ð', 0, 1, 19, '#8a5a00', p); }); } },
    neonshades: { eyes: (p, c, T, turn) => at(turn, -11, () => { cut(poly([[-56, -14], [56, -14], [50, 12], [10, 14], [4, -2], [-4, -2], [-10, 14], [-50, 12]]), '#ff4fd8', .5); X.fillStyle = '#ffffff55'; X.fill(poly([[-40, -9], [-26, -9], [-34, 8], [-44, 8]])); X.fill(poly([[16, -9], [30, -9], [22, 8], [14, 8]])); }) },
    podset: { head() { line([[-88, -14], [-84, -96, 0, -96], [84, -96, 88, -14]], '#14101c', 12); for (const q of [-1, 1]) cut(oval(q * 90, -4, 20, 30), '#14101c', .8); for (const q of [-1, 1]) cut(oval(q * 90, -4, 10, 18), '#7cff6b', .3); } },
    zip: { body() { cut(both([[0, -104], [36, -104], [52, -54], [50, -14], [0, -10]]), '#3a3f55', .8); line([[0, -102], [0, -14]], '#c9ced9', 4); } },
    lanyard: { body(p) { cut(both([[0, -104], [32, -104], [48, -56], [48, -14], [0, -10]]), '#9fb4d8', .8); line([[-22, -102], [0, -60], [22, -102]], '#3f6fe0', 4); cut(box(-14, -62, 28, 34, 1), '#fffaf0', .4); read('INTERN', 0, -50, 7, INK, p); read('unpaid', 0, -40, 6, RED, p); } },
  },
  items: {
    mic: { draw(p) { at(6, 60, () => { line([[0, -10], [0, 40]], '#2b2b33', 8); cut(oval(0, -28, 16, 20), '#3a3f55', .6); cut(box(-14, 6, 28, 18, 1), RED, .4); read('DPN', 0, 15, 9, '#fff', p); }, PI); } },
    zap: { draw(p) { at(6, 64, () => { cut(box(-15, -24, 30, 48, 2), '#4fe8ff', 1); read('ZAP', 0, 0, 9, INK, p); }); } },
    coffees: { draw() { at(6, 64, () => { cut(box(-40, 6, 80, 12, 1), '#c9a66b', .6); for (const x of [-27, -9, 9, 27]) cut(box(x - 7, -18, 14, 24, 1), '#fffaf0', .6); }); } },
  },
  sounds: {
    // Every channel's sting: it means nothing happened, urgently
    breaking(t, { blip, puff }) { puff(t, .3, 200, 2000, 1, .3); for (const [i, f] of [220, 330, 440, 330].entries()) blip(t + i * .14, f, f, .3, .25, 'sawtooth'); blip(t + .6, 110, 105, 1, .35, 'square'); },
    airhorn(t, { blip }) { for (let i = 0; i < 3; i++) { blip(t + i * .28, 466, 440, .24, .3, 'sawtooth'); blip(t + i * .28, 587, 554, .24, .2, 'sawtooth'); } },
  },
  tunes: { newsdesk: '120 | keys c4+e4+g4 - - . c4+e4+g4 - - . a3+c4+e4 - - . g3+b3+d4 - - . | bass c2 . c2 . c2 . c2 . a1 . a1 . g1 . g1 . | drum k . h . s . h . k . h . s . h h' },
});
