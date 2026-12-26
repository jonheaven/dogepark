// What it takes to make one man sneeze: a vent, a pepper mill, a hole in the ceiling, and a duck who will not be bought.
const { X, sin, cos, PI, TAU, hash, clamp, ease, blob, both, oval, poly, box, cut, at, line, words, flat, shade, glow, read } = park;
const fill = (shape, colour) => { X.fillStyle = colour; X.fill(shape); };
const rect = (x, y, w, h, colour) => { X.fillStyle = colour; X.fillRect(x, y, w, h); };
const INK = '#26222e', LAMPS = ['#ff5a5f', '#ffd23f', '#3ec6ff'];
const below = (f) => { X.save(); X.translate(800, 900); X.scale(.6, .6); X.translate(-800, -900); f(); X.restore(); }; // the dining room, seen from the ceiling
const specks = (n, x, y, w, h, t, size = 1) => { X.fillStyle = '#3a3030'; for (let i = 0; i < n; i++) { const k = (hash(i) + t * (.7 + hash(i + 4) * .5)) % 1, r = (2 + hash(i + 2) * 3) * size; X.fillRect(x + (hash(i + 7) - .5) * w * (.4 + k) + sin(t * 3 + i) * 5, y + k * h, r, r); } };
const lands = (p) => 1 + Math.max(0, .16 - p.age) * 2;

park.add({
  name: 'nosy', by: 'doginals.lol',
  scenes: {
    // The house cut open: a vent on top, dinner under it. Up there `rises 387` and `size .8`, down there `rises -72` and `size .6`
    ceiling: {
      flags: 'dark',
      draw(v) {
        X.save(); X.beginPath(); X.rect(-700, 350, 3000, 1200); X.clip(); below(() => park.kit.scenes.dinner.draw(v)); X.restore();
        flat('#6b4a3a', -600, 640); for (let i = 0; i < 26; i++) cut(blob([[-700 + i * 118, 44], [-690 + i * 118, -20], [-630 + i * 118, -44], [-580 + i * 118, -8], [-576 + i * 118, 46]]), i % 2 ? '#f0b3bd' : '#e8a2ae', .8);
        rect(-700, 40, 3000, 296, '#8f9ab0'); for (let y = 70; y < 260; y += 46) rect(-700, y, 3000, 3, '#8590a6'); for (let i = -3; i < 10; i++) { cut(box(i * 250 + 60, 34, 26, 300, 1), '#a7b1c4', 1.2); for (let y = 64; y < 260; y += 48) fill(oval(i * 250 + 73, y, 4), '#717b92'); } rect(-700, 32, 3000, 14, '#b9c2d2');
      },
      front(v) {
        const lit = !v.has('dark'); cut(box(-700, 270, 3000, 66, 2), '#a7b1c4', 1.5); for (let i = 0; i < 40; i++) fill(oval(-690 + i * 75, 286, 4), '#717b92'); cut(box(-700, 334, 3000, 34, 2), '#fff4dc', 2.4);
        for (let i = 0; i < 7; i++) rect(936 + i * 24, 290, 13, 72, lit ? '#ffd98a' : '#39415a'); below(() => park.kit.scenes.dinner.front(v));
      },
      light(v) { if (v.has('dark')) { rect(-700, 336, 3000, 1300, '#0d0b14'); shade('#8d95c4', () => glow(1016, 260, 420, '#4a3c20')); } else shade('#fff0dc', () => { glow(810, 700, 420, '#38200a'); glow(1016, 300, 230, '#3c2c10'); }); },
      sound({ noise, band, env }, a, b) { noise(a, b - a, band(a, 'bandpass', 4, [[0, 170], [(b - a) / 2, 210], [b - a, 165]], env(a, [[0, 0], [.3, .3], [b - a - .1, .3], [b - a, 0]]))); },
    },
    // Everything was brown. It was a good year for boring
    office98: {
      draw(v) {
        flat('#9a6b42', -600, 1240); for (let x = -700; x < 2300; x += 74) { rect(x, -600, 5, 1240, '#7d5432'); rect(x + 5, -600, 3, 1240, '#ab7a4e'); } flat('#7a5a3c', 640, 900);
        at(330, 250, () => { cut(box(-110, -120, 220, 250), '#fffaf0', 1.6); rect(-110, -120, 220, 62, '#c9402f'); words('1998', 0, -88, 46, '#fff', { high: 0 }); for (let i = 0; i < 28; i++) rect(-90 + i % 7 * 27, -40 + (i / 7 | 0) * 38, 17, 24, i === 11 ? '#ffb43a' : '#e3d9c4'); }, -.03);
        at(1240, 250, () => { cut(box(-150, -110, 300, 220), '#f3e3cd', 1.6); words('THE BORING FUND', 0, -76, 27, '#5a3a22', { high: 0 }); line([[-110, 60], [-40, 48], [30, 40], [110, 24]], '#5a8a4a', 7); words('up 4%. sorry.', 0, 88, 24, '#8a6a4a', { high: 0 }); }, .02);
        at(1470, 660, () => { cut(poly([[-46, 0], [46, 0], [36, 74], [-36, 74]]), '#c9713a', 1.4); for (let i = 0; i < 7; i++) at(0, 0, () => cut(blob([[-14, 0], [-20, -90], [0, -150], [20, -90], [14, 0]]), i % 2 ? '#5a8a4a' : '#6d9c58', .8), (i - 3) * .32); });
      },
      front(v) {
        cut(box(180, 600, 1240, 44, 3), '#8a5a34', 3); cut(box(210, 640, 1180, 400, 3), '#74492a', 1.6); for (const x of [330, 1130]) { cut(box(x - 90, 676, 220, 80, 2), '#865832', .8); fill(oval(x + 20, 716, 13), '#e0b04c'); }
        at(1130, 600, () => { cut(box(-120, -22, 240, 24, 2), '#d9cdb0', 1); cut(box(-140, -236, 280, 216, 5), '#e6dbc0', 2.6); cut(box(-112, -210, 224, 160, 3), '#1c3a2a', .6); words('C:\\> doge?', -98, -170, 26, '#7dffb0', { align: 'left', high: 0 }); if (v.t % 1 < .5) rect(-98, -146, 16, 24, '#7dffb0'); fill(oval(112, -34, 6), '#5fcf6a'); });
        at(470, 600, () => { cut(poly([[-92, 0], [-70, -46], [70, -46], [92, 0]]), '#c9402f', 1.6); cut(oval(0, -26, 26, 15), '#fff1dc', .6); for (const q of [-1, 1]) cut(box(q * 60 - 11, -64, 22, 22, 2), '#a92f30', .6); });
      },
      light() { shade('#fff0d8', () => glow(700, 300, 620, '#30200c')); },
    },
  },
  props: {
    // The machine. says LINE|LINE|LINE, yes 99, clock 60, and shows ANYTHING BIG
    betbox: { z: 1.2, draw(p) {
      const q = p.get('says', '').split('|'), yes = p.get('yes', -1), clock = p.get('clock', -1), big = p.get('shows', ''), off = p.get('off'); cut(box(-190, 330, 380, 392, 4), '#7a4fd0', 3); cut(box(-168, 352, 336, 240, 3), off ? '#23202e' : '#17122e', 1.2);
      if (!off) { if (big) { words(big, 0, 472, big.length > 7 ? 62 : 96, p.t % .5 < .3 ? '#ffd23f' : '#fff', { high: 0 }); } else { q.forEach((l, i) => words(l, 0, 388 + i * 40 + (3 - q.length) * 14, 33, '#fff', { high: 0 }));
        if (yes >= 0) { const w = 300 * yes / 100; rect(-150, 512, 300, 54, '#ff5a7a'); rect(-150, 512, w, 54, '#35c56b'); if (yes > 20) words(`${p.get('a', 'YES')} ${Math.round(yes)}`, -140, 541, 28, '#fff', { align: 'left', high: 0 }); if (yes < 80) words(`${p.get('b', 'NO')} ${Math.round(100 - yes)}`, 140, 541, 28, '#fff', { align: 'right', high: 0 }); } } }
      at(0, 296, () => { cut(box(-206, -40, 412, 80, 3), '#ffd23f', 2.5); words('BET ON ANYTHING', 0, 2, 41, INK, { high: 0 }); }, sin(p.t * 2) * .008); cut(blob([[-212, -44 + 306], [-150, 228], [20, 238], [190, 230], [214, 266]]), '#fff', 1); cut(box(-60, 616, 120, 16), '#17122e', .5); for (let i = 0; i < 3; i++) cut(oval(-60 + i * 60, 674, 18), off ? '#6b5a8c' : LAMPS[(i + (p.t * 3 | 0)) % 3], .8);
      if (clock >= 0) at(148, 214, () => { cut(oval(0, 0, 50), '#fffaf0', 2); words(String(Math.ceil(clock)), 0, 3, 50, clock <= 10 ? '#d8433f' : INK, { high: 0 }); }, sin(p.t * 20) * (clock <= 10 ? .06 : 0));
    } },
    // The same machine, in your pocket
    betcard: { z: 6, draw(p) { const q = p.get('says', '').split('|'), won = p.get('won', ''); at(0, 250, () => { cut(box(-290, -130, 580, won ? 300 : 236, 5), '#fffaf0', 4); rect(-276, -116, 552, 50, '#7a4fd0'); words('BET ON ANYTHING', -258, -90, 28, '#ffd23f', { align: 'left', high: 0 }); words('now', 256, -90, 24, '#d9c9ff', { align: 'right', high: 0 }); q.forEach((l, i) => words(l, 0, -28 + i * 54 + (q.length < 2 ? 26 : 0), 45, INK, { high: 0 })); if (won) { cut(box(-250, 84, 500, 70, 3), /^-|lost/i.test(won) ? '#e5484d' : '#35c56b', 1.2); words(won, 0, 121, 42, '#fff', { high: 0 }); } }, 0, lands(p)); } },
    // A mountain, one shake at a time: prop pepperhill much 1 over 2
    pepperhill: { z: 4.4, draw(p) { const k = p.get('much', 1), h = Math.round(24 + k * 120), w = Math.round(58 + k * 44); at(0, 626, () => { cut(oval(0, 0, 112, 17), '#fff', 1.2); cut(blob([[-w * .6 | 0, 0], [-w * .5 | 0, -26], [0, -44], [w * .5 | 0, -26], [w * .6 | 0, 0]]), '#ffe9a8', .8); if (k > .02) { cut(blob([[-w, 2], [-w * .62 | 0, -h * .42 | 0], [-w * .2 | 0, -h * .9 | 0], [0, -h], [w * .24 | 0, -h * .86 | 0], [w * .6 | 0, -h * .4 | 0], [w, 2], [0, 10]]), '#4a4040', 1.4); for (let i = 0; i < 46; i++) { const a = hash(i), y = hash(i + 9) ** .7; rect((a - .5) * w * 1.5 * y, -h * (1 - y) - 2, 4, 4, i % 3 ? '#6d6060' : '#2a2222'); } if (h > 90) cut(blob([[-20, -h + 24], [-9, -h + 2], [0, -h - 5], [10, -h + 4], [21, -h + 26], [6, -h + 18], [-6, -h + 27]].map((q) => q.map(Math.round))), '#8a7d7d', .4); } if (p.get('spoon')) at(12, -h + 12, () => { line([[0, 0], [34, -74]], '#c9ced9', 8); cut(oval(0, 4, 13, 18), '#dfe3ec', .6); }); }); } },
    pepperfall: { z: 4.2, draw(p) { const a = p.get('from', 300), b = p.get('to', 600); specks(+p.get('much', 40), 0, a, p.get('wide', 70), b - a, p.t); } },
    // Held in a paw that comes over the edge of the vent
    mill: { z: 4.05, draw(p) { at(0, 720, () => { cut(box(-20, -28, 40, 92, 2), '#7a4a2a', 1.4); cut(both([[0, -58], [17, -54], [22, -36], [16, -26], [0, -26]]), '#8f5a34', 1); cut(oval(0, -66, 10), '#e0b04c', .6); rect(-20, -8, 40, 7, '#e0b04c'); rect(-20, 48, 40, 9, '#e0b04c'); cut(oval(4, 24, 27, 20), '#fffaf0', 1); }); } },
    brolly: { z: 4.06, draw(p) { at(0, 720, () => { line([[0, -50], [0, 46]], '#8a5a3c', 6); line([[0, 46], [0, 60, 13, 58]], '#8a5a3c', 6); const top = [[-78, -40], [-62, -84], [0, -112], [62, -84], [78, -40], [52, -50], [26, -40], [0, -50], [-26, -40], [-52, -50]]; cut(blob(top), '#ff8ad4', 1.6); for (const q of [-1, 0, 1]) line([[0, -104], [q * 46, -82, q * 52, -48]], '#d8609f', 3); cut(oval(2, 26, 25, 19), '#e8c090', 1); }); } },
    // Not now. prop borkpaw at the nose that has to stay shut
    borkpaw: { z: 4.07, draw() { at(0, 720, () => { line([[-104, 62], [-70, 8, -8, 4]], '#2a252b', 34); line([[-104, 58], [-70, 4, -8, 0]], '#3a3338', 29); cut(oval(4, 0, 29, 24), '#e8c090', 1.6); for (const x of [10, 18]) line([[x, -9], [x + 8, -8]], '#b98f62', 3); }); } },
    // One cloud, and it knows who it is for
    raincloud: { z: 3, draw(p) { const t = p.t; for (let i = 0; i < 22; i++) { const k = (hash(i) + t * 1.7) % 1; line([[(hash(i + 5) - .5) * 190, 320 + k * 390], [(hash(i + 5) - .5) * 190 - 3, 344 + k * 390]], '#6fb4e8', 5); } at(0, 270 + sin(t * 2) * 6, () => cut(blob([[-130, 44], [-146, 0], [-96, -30], [-60, -70], [10, -76], [52, -42], [112, -34], [144, 8], [124, 46], [0, 54]]), '#77839c', 2.4)); } },
    // Where the ceiling was
    skyhole: { z: .9, draw(p) {
      const edge = [[-330, -80], [-300, 26], [-236, 8], [-200, 74], [-118, 36], [-60, 92], [22, 50], [96, 98], [150, 34], [224, 70], [262, 6], [322, 30], [340, -80]]; cut(poly(edge.map(([x, y]) => [x * 1.07, y + 16]), 0), '#fff4dc', 2); X.save(); X.clip(poly(edge, 0)); rect(-400, -100, 800, 260, '#1d2550'); X.fillStyle = '#fff8d8'; for (let i = 0; i < 22; i++) X.fillRect(hash(i) * 620 - 310, hash(i + 3) * 110 - 40, 4, 4); X.restore();
      for (const [x, a] of [[-268, .5], [276, -.6]]) at(x, 10, () => { cut(box(-34, -20, 68, 120, 3), '#a7b1c4', 2); rect(-34, 14, 68, 6, '#8590a6'); rect(-34, 56, 68, 6, '#8590a6'); cut(oval(0, 100, 34, 10), '#5d667a', .4); }, a);
      if (p.get('snow')) { X.fillStyle = '#fff'; X.beginPath(); for (let i = 0; i < 46; i++) { const k = (hash(i) + p.t * (.1 + hash(i + 2) * .07)) % 1, x = (hash(i + 6) - .5) * 520 + sin(p.t + i) * 18, y = 40 + k * 580, r = 3 + hash(i + 1) * 4; X.moveTo(x + r, y); X.arc(x, y, r, 0, TAU); } X.fill(); }
    } },
    // prop wallclock says 8:59, over the one that is always wrong
    wallclock: { z: .3, draw(p) { const [h, m] = p.get('says', '8:40').split(':').map(Number); at(0, 300, () => { cut(oval(0, 0, 60), '#fffaf0', 2); for (let i = 0; i < 12; i++) line([[sin(i / 12 * TAU) * 50, -cos(i / 12 * TAU) * 50], [sin(i / 12 * TAU) * 44, -cos(i / 12 * TAU) * 44]], INK, i % 3 ? 2 : 5); const q = (a, l, w, c) => line([[0, 0], [sin(a) * l, -cos(a) * l]], c, w); q((h + m / 60) / 12 * TAU, 27, 8, INK); q(m / 60 * TAU, 41, 6, INK); q(Math.floor(p.t) / 60 * TAU, 42, 2.5, '#d8433f'); }); } },
    // What is left of it, on the table
    rubble: { z: 4.5, draw(p) { at(0, 612, () => { for (let i = 0; i < 13; i++) at((hash(i) - .5) * 760, -4 + hash(i + 3) * 12, () => cut(poly([[-26, 8], [-14, -20], [16, -16], [28, 9]]), i % 3 ? '#fff4dc' : '#c9ced9', 1), hash(i + 8) * 6, .5 + hash(i + 5) * .8); if (p.get('snow')) for (const x of [-210, 60, 250]) cut(blob([[x - 90, 8], [x - 40, -16], [x + 10, -24], [x + 60, -12], [x + 96, 8]]), '#fff', 1); }); } },
    // It is mostly pictures of the lake
    garybook: { z: 6, draw(p) { at(0, 380, () => { cut(box(-196, -268, 400, 536, 3), '#e9dcc0', 4); cut(box(-210, -270, 400, 536, 3), '#1f4a5c', 2.4); rect(-210, -270, 34, 536, '#173a49'); words('HOW I KNEW', 8, -196, 58, '#ffe39a', { high: .6 }); at(8, -10, () => { cut(box(-140, -116, 280, 220, 2), '#8fd6f5', 1.2); cut(poly([[-90, 40], [-20, -40], [54, 40]]), '#d98f55', .8); rect(-66, 34, 96, 34, '#fff4dc'); rect(-140, 62, 280, 42, '#4c9bd0'); }); words('by gary', 8, 156, 44, '#fff', { high: 0 }); words('1 copy sold', 8, 220, 26, '#8fc0d0', { high: 0 }); }, -.03, lands(p)); } },
    // What is under it?
    cloth: { z: 3.2, draw() { at(0, 720, () => { cut(blob([[-92, 4], [-78, -90], [-34, -150], [30, -148], [78, -92], [94, 4], [40, -6], [0, 8], [-44, -4]]), '#c23b5b', 2.4); line([[-30, -130], [-46, -60, -52, -8]], '#a32f4b', 5); line([[34, -128], [46, -60, 50, -10]], '#a32f4b', 5); }); } },
  },
  cast: {
    // Gary, before the lake house
    younggary: { skin: '#94765c', pale: '#f0dfc6', ear: '#6b5340', brow: '#5a3f2c', big: 1.1, wear: ['widetie', 'glasses', 'bighair'], say: '#ffd9a0', voice: [116, .9, 'warm'] },
    broker: { say: '#c9f0c0', voice: [150, .8, 'calm'] }, // only on the phone
    // Cannot be bought. Was bought anyway, and did not notice
    duck: { say: '#fff', voice: [330, 1, 'cat'], draw(p) { at(p.x, 720 + p.y, () => {
      const T = p.T, step = p.walk ? sin(T * 13) : 0, out = p.lid > .95 || T % 4.1 < .12; X.scale(p.dir < 0 ? -1 : 1, 1); X.fillStyle = 'rgba(35,15,30,.16)'; X.beginPath(); X.ellipse(0, 3, 54, 8, 0, 0, TAU); X.fill(); X.rotate(step * .09); for (const q of [-1, 1]) at(q * 13, -20 - Math.max(0, step * q) * 8, () => { line([[0, 0], [0, 16]], '#ef8a34', 7); line([[-6, 19], [14, 19]], '#ef8a34', 8); });
      cut(blob([[-66, -72], [-40, -50], [30, -66], [56, -44], [40, -16], [-20, -12], [-54, -34]]), '#ffd23f', 1.6); cut(blob([[-30, -54], [10, -56], [22, -36], [-10, -26], [-34, -36]]), '#f2b92c', .8);
      at(34, -72, () => { cut(oval(0, -22, 31, 30), '#ffd23f', 1.4); if (p.talk > .1) cut(poly([[20, -12], [52, -4], [20, 2]], 1), '#d9702a', .4); cut(poly([[20, -28], [56, -18 - (p.talk || 0) * 8], [20, -12]], 1), '#ef8a34', .8); if (out) line([[2, -26], [9, -22, 17, -26]], INK, 4); else fill(oval(10 + p.px * 3, -28, 5.5), INK); }, (p.tilt || 0) + (out && p.lid > .95 ? .5 : 0));
    }, p.turn, p.size); } },
  },
  wear: {
    // Something is in there
    itch: { head(p, c, T, turn) { const m = turn * 1.35 + sin(T * 34) * 2.2; at(m, 13, () => { cut(both([[0, -11], [15, -9], [16, 2], [0, 13]]), '#c8443f', .5); fill(oval(-4, -5, 5, 3), '#ffffff77'); }, sin(T * 27) * .1); for (let i = 0; i < 6; i++) rect(m - 26 + hash(i) * 52 + sin(T * 5 + i) * 4, 34 + hash(i + 3) * 14 + cos(T * 4 + i) * 4, 3.4, 3.4, '#3a3030'); } },
    ventcollar: { body(p) { cut(box(-66, -116, 132, 104, 3), '#a7b1c4', 2); for (const y of [-96, -66, -36]) rect(-64, y, 128, 6, '#8590a6'); cut(box(-74, -124, 148, 17, 2), '#c9d1de', 1); cut(box(-74, -20, 148, 17, 2), '#c9d1de', 1); } },
    drumstick: { head(p) { at(6, -62, () => { cut(blob([[-34, 6], [-30, -34], [6, -52], [40, -30], [34, 6], [0, 14]]), '#a65b27', 1.4); at(28, -36, () => { rect(0, -7, 40, 13, '#fff4dc'); cut(oval(42, -7, 9), '#fff4dc', .4); cut(oval(42, 6, 9), '#fff4dc', .4); }, -.7); }, .12); } },
    dusty: { head() { for (let i = 0; i < 9; i++) at((hash(i) - .5) * 110, -58 + hash(i + 4) * 26, () => cut(poly([[-9, 5], [-3, -8], [9, 4]]), '#fff4dc', .3), i); } },
    bighair: { head() { cut(blob([[-84, 4], [-98, -40], [-74, -92], [-24, -122], [40, -116], [86, -78], [96, -30], [80, 6], [66, -26], [30, -46], [-24, -48], [-62, -28]]), '#5a3f2c', 1.6); line([[-56, -78], [-10, -104, 40, -92]], '#7a583e', 6); line([[-70, -50], [-60, -66, -40, -72]], '#7a583e', 5); } },
    widetie: { body(p) { cut(both([[0, -104], [36, -106], [54, -60], [52, -10], [0, -6]]), '#e8dcc0', 1); cut(poly([[-13, -102], [13, -102], [8, -88], [28, -36], [0, -16], [-28, -36], [-8, -88]]), '#c9713a', .8); for (const [x, y] of [[-6, -70], [8, -52], [-10, -40], [6, -30]]) fill(oval(x, y, 5), '#ffe39a'); } },
  },
  items: {
    peppermill: { draw() { at(4, 60, () => { cut(box(-13, -20, 26, 60, 2), '#7a4a2a', 1); cut(both([[0, -40], [11, -37], [14, -26], [0, -18]]), '#8f5a34', .8); rect(-13, 28, 26, 6, '#e0b04c'); rect(-13, -8, 26, 5, '#e0b04c'); }, PI + 1.35); } },
    spoon: { draw() { at(4, 58, () => { line([[0, 26], [0, -30]], '#c9ced9', 7); cut(oval(0, -44, 13, 18), '#dfe3ec', .8); fill(oval(0, -46, 9, 11), '#4a4040'); }, 1.35); } },
    receiver: { draw(p, T) { at(6, 60, () => { cut(blob([[-13, -44], [12, -46], [16, -26], [6, -18], [6, 18], [16, 26], [12, 46], [-13, 44], [-20, 0]]), '#c9402f', 1); line([...Array(15)].map((_, i) => [-10 + i * 7 + sin(T * 3) * i * .3, 46 + i * 9 + (i % 2 ? 9 : -9)]), '#a92f30', 4); }, 1.0); } },
    dustpan: { draw() { at(6, 64, () => { rect(-5, -46, 10, 44, '#a92f30'); cut(poly([[-34, 0], [34, 0], [42, 40], [-42, 40]]), '#d8433f', 1); }, 1.3); } },
    fish: { draw(p, T) { at(6, 74, () => { cut(blob([[-14, -34], [14, -34], [20, 4], [6, 34], [-6, 34], [-20, 4]]), '#7fb8d8', 1); cut(poly([[0, 28], [22, 56], [-22, 56]]), '#6aa3c4', .6); fill(oval(6, -18, 4), INK); }, 1.35 + sin(T * 8) * .3); } },
  },
  moods: { tickle: [.62, -1, -.35, .3, .1, .6, 0, 0, 'wobble', 0, -.7], held: [0, -.5, -.6, 0, .3, .3, 0, 0, 'wobble sweat', 0, 0] }, // it is coming, and it must not come
  effects: {
    // As big as the word gets
    achoo: { draw(e) { const says = e.v.st.at('#sneeze.says', e.t, 'ACHOO!'), k = clamp(e.age / .14), a = clamp((e.end - e.t) / .2); X.globalAlpha = a; at(e.x, e.y, () => { cut(poly([...Array(22)].map((_, i) => { const r = (i % 2 ? 150 : 250) + hash(i) * 50; return [Math.round(cos(i / 22 * TAU) * r * 1.25), Math.round(sin(i / 22 * TAU) * r * .72)]; })), '#fffaf0', 3); words(says, 0, 4, says.length > 7 ? 92 : 116, '#e5484d', { edge: 16, high: 1 }); }, sin(e.t * 60) * .03, .4 + k * .6); X.fillStyle = '#4a4040'; for (let i = 0; i < 60; i++) { const q = hash(i) * TAU, r = 90 + e.age * (500 + hash(i + 2) * 900); X.fillRect(e.x + cos(q) * r, e.y + sin(q) * r * .7 + e.age * e.age * 300, 7, 7); } X.globalAlpha = 1; } },
  },
  sounds: {
    achoo(t, { puff, blip }) { blip(t, 420, 190, .1, .5, 'sawtooth'); puff(t + .02, .34, 5200, 900, .8, 1.1); puff(t + .05, .5, 1500, 260, .7, .7); blip(t + .06, 300, 90, .26, .5, 'triangle'); },
    thou(t, { puff }) { puff(t, .2, 4200, 1300, .8, .3); puff(t + .34, .34, 3600, 700, .8, .4); }, // under somebody who says it as a word
    sniff(t, { puff }) { for (const d of [0, .17]) puff(t + d, .11, 1500, 3600, 3, .4); },
    quack(t, { blip }) { for (const d of [0, .19]) { blip(t + d, 520, 330, .13, .3, 'sawtooth'); blip(t + d, 1040, 660, .1, .12, 'square'); } },
    ding(t, { blip }) { blip(t, 1568, 1568, .5, .28, 'sine'); blip(t + .09, 2093, 2093, .6, .24, 'sine'); },
    grind(t, { puff }) { for (let i = 0; i < 7; i++) puff(t + i * .07, .045, 2300 + i % 2 * 900, 1500, 4, .4); },
  },
  verbs: {
    // gary sneezes, or gary sneezes A-THOU! Everything he has goes into it
    sneezes(n, a, api) { const w = api.where(n), y = Math.round(720 + w.y - 175 * w.size); api.set('#sneeze.says', a[0] || 'ACHOO!'); api.sound(a[0] ? 'thou' : 'achoo'); api.do(`${n} scream`); api.do(`${n} tilts 24`); api.do(`effect achoo at ${Math.round(clamp(w.x + 60, 330, 1270))} ${Math.max(150, y - 30)} over 1`); api.do('shake 1.6'); api.t += .3; api.do(`${n} tilts 0`); api.t += .75; api.do(`${n} blank`); },
    // gary eats 3. Three calm bites
    eats(n, a, api, long) { for (let i = 0; i < +(a[0] || 2); i++) { api.set(n + '.open', .7, .1); api.t += .2; api.set(n + '.open', 0, .1); api.t += .22; } },
  },
});
