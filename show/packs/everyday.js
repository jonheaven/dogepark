// The Everyday pack for Doge Park: ordinary places, for stories about jobs, rent and other quiet disasters.
const { X, mini, sin, cos, PI, TAU, hash, clamp, blob, both, oval, poly, box, cut, at, line, words, flat, shade, glow, read } = park;
const fill = (shape, colour) => { X.fillStyle = colour; X.fill(shape); };
const rect = (x, y, w, h, colour) => { X.fillStyle = colour; X.fillRect(x, y, w, h); };
const ding = ({ blip }, t, f, long = .35, v = .3) => { blip(t, f, f, long, v, 'sine'); blip(t, f * 2.76, f * 2.76, long * .5, v * .3, 'sine'); };
const tiles = (colour, dark, y, h, s) => { flat(colour, y, h); X.fillStyle = dark; for (let x = -700; x < 2300; x += s) X.fillRect(x, y, 4, h); for (let q = y; q < y + h; q += s) X.fillRect(-700, q, 3000, 4); };
const floor = (colour, dark) => { flat(colour, 640, 900); for (let i = 0; i < 5; i++) line([[-700, 672 + i * i * 14 + i * 22], [2300, 672 + i * i * 14 + i * 22]], dark, 4); };

// The house logo: a burger with ears
const bun = () => { cut(blob([[-52, 0], [-46, -34], [0, -52], [46, -34], [52, 0]]), '#e2a552', 1.2); cut(box(-56, 0, 112, 12, 2), '#7cc56f', .5); cut(box(-50, 11, 100, 15, 2), '#8a5232', .5); cut(box(-52, 26, 104, 20, 3), '#e2a552', .8); };
const logo = () => { cut(oval(0, 0, 92), '#ff8a4c', 2); at(0, 10, () => { for (const q of [-1, 1]) cut(poly([[q * 18, -44], [q * 40, -78], [q * 48, -26]]), '#c98a3c', .8); bun(); for (const q of [-1, 1]) fill(oval(q * 17, -24, 5), '#33222b'); fill(oval(0, -13, 7, 5), '#33222b'); }); };
const fries = () => { for (let i = -3; i < 4; i++) line([[i * 8, 10], [i * 11, -34 + Math.abs(i) * 5]], '#ffd23f', 8); cut(blob([[-32, -6], [0, 6], [32, -6], [24, 42], [-24, 42]]), '#ff8a4c', .8); };
const ART = [bun, fries, () => { for (const [x, y] of [[-26, 8], [22, 10], [0, -14]]) cut(blob([[x - 22, y], [x - 8, y - 18], [x + 18, y - 12], [x + 20, y + 10], [x - 10, y + 16]]), '#d9944a', .8); }, () => { cut(poly([[-20, 0], [20, 0], [0, 46]]), '#d8b98a', .8); cut(blob([[-26, 2], [-14, -30], [8, -42], [26, 0]]), '#fffaf0', .8); }];

park.add({
  name: 'everyday', by: 'doginals.lol',
  scenes: {
    // A shop that never closes, and neither does the shift
    store: {
      draw(v) {
        flat('#dfe9e4', -600, 1240); flat('#4aa36c', 60, 26); flat('#e8534a', 86, 10); floor('#c9c3b4', '#b7b09f');
        for (const x of [180, 520]) { cut(box(x, 210, 290, 412, 1), '#b9b3a4', 2); for (let r = 0; r < 4; r++) { rect(x + 12, 226 + r * 98, 266, 84, '#8f897b'); for (let i = 0; i < 7; i++) { const q = hash(i + r * 9 + x); cut(q > .5 ? box(x + 18 + i * 37, 250 + r * 98, 30, 58, 1) : oval(x + 33 + i * 37, 285 + r * 98, 14, 24), ['#e8534a', '#ffd23f', '#4cb3e8', '#7cc56f', '#d9b3ff'][Math.floor(q * 9.9) % 5], .5); } rect(x + 6, 308 + r * 98, 278, 8, '#d8d2c2'); } }
        cut(box(900, 170, 200, 452), '#5d667a', 2); rect(916, 190, 168, 400, '#bfeaf7'); for (let r = 0; r < 4; r++) { for (let i = 0; i < 5; i++) fill(box(922 + i * 33, 212 + r * 96, 22, 66, 1), ['#ff7a2f', '#5fae52', '#e6e9ff'][(i + r) % 3]); rect(916, 280 + r * 96, 168, 6, '#8e97aa'); } words('COLD', 1000, 146, 34, '#2b6ea8', { high: 0 });
        cut(box(1230, 210, 260, 412), '#7c869b', 2); rect(1246, 226, 228, 396, v.has('night') ? '#1f2850' : '#a8def5'); rect(1356, 226, 8, 396, '#7c869b'); words('24/7', 1360, 180, 50, '#e8534a', { edge: 8 }); words('OPEN', 1302, 300, 30, v.t % 3 < .1 ? '#663' : '#ff5a4f', { high: 0 }); words('(sadly)', 1302, 330, 18, '#ff9a8a', { high: 0 });
      },
      light(v) { if (v.has('night')) shade('#c3c9e8', () => glow(1000, 390, 330, '#16323c')); },
      sound({ osc, env }, a, b) { osc(a, b - a, [[0, 100], [b - a, 100]], 'sawtooth', env(a, [[0, 0], [.2, .025], [b - a - .1, .025], [b - a, 0]])); },
    },
    // Where every trader ends up. Our own burger place with its own name, colours and logo. Keep it that way: no real brand, no Mc, no arches
    burger: {
      draw(v) {
        tiles('#fff1dc', '#f3dfc2', -600, 1240, 90); flat('#16827f', 470, 170); flat('#ff8a4c', 456, 14); tiles('#e9d9c4', '#d9c6ad', 640, 900, 150);
        cut(box(725, 20, 500, 122, 3), '#ff8a4c', 3); cut(oval(795, 82, 48), '#16827f', 1); words('Ð', 795, 86, 72, '#fff', { high: 0 }); words('MUCH BURGER', 1030, 86, 46, '#fff', { edge: 10 }); X.save(); X.translate(0, 62); for (let i = 0; i < 4; i++) { const x = 250 + i * 270; cut(box(x, 112, 254, 190), '#26302f', 2); }
        const menu = [['MUCH BURGER', '6.90'], ['SUCH FRIES', '4.20'], ['VERY NUGGET', '3.14'], ['ICE CREAM', 'broken']]; menu.forEach(([a, b], i) => { const x = 377 + i * 270; words(a, x, 146, 28, '#ffe9b8', { high: 0 }); words(b, x, 276, 28, i === 3 ? '#ff8a6a' : '#8ff0c8', { high: 0 }); at(x, 212, () => ART[i](), 0, .8); });
        X.restore(); at(110, 330, () => logo(), 0, 1.15); cut(box(1390, 190, 220, 300), '#8e97aa', 2.5); fill(box(1408, 208, 184, 220, 1), v.has('night') ? '#1f2850' : '#a8def5'); words('DRIVE', 1500, 250, 30, '#fff', { edge: 8 }); words('THRU', 1500, 288, 30, '#fff', { edge: 8 });
        cut(box(260, 500, 260, 146), '#aab1c0', 2); for (const x of [300, 400]) { cut(box(x, 480, 80, 30, 1), '#5d667a', 1); for (let i = 0; i < 6; i++) line([[x + 10 + i * 12, 492], [x + 8 + i * 12, 466 - i % 3 * 6]], '#ffd23f', 7); } fill(oval(480, 540, 9), v.t % 1 < .5 ? '#ff5a4f' : '#7c3a36');
      },
      light(v) { if (v.has('night')) shade('#d3cfe6', () => glow(780, 210, 520, '#2c1c0c')); },
      sound({ noise, band, env }, a, b) { noise(a, b - a, band(a, 'highpass', .7, [[0, 5200], [b - a, 5200]], env(a, [[0, 0], [.3, .035], [b - a - .1, .035], [b - a, 0]]))); },
    },
    office: {
      draw() {
        flat('#d9dcd2', -600, 1240); floor('#8f9aa8', '#828d9b'); for (let i = -2; i < 7; i++) { cut(box(i * 280 - 100, -40, 200, 34, 1), '#fffef2', 1); }
        cut(box(140, 150, 300, 200), '#f4f7f2', 2); line([[160, 320], [230, 280], [290, 300], [420, 180]], '#e8534a', 7); words('SYNERGY', 290, 185, 30, '#33586b', { high: 0 });
        cut(box(1120, 130, 200, 250), '#2b3c78', 1.5); words('HANG IN', 1220, 170, 32, '#fff', { high: 0 }); at(1220, 260, () => { cut(oval(0, 0, 44, 40), '#e2a552', 1); line([[-60, -40], [60, -40]], '#fff', 6); }); words('there', 1220, 345, 26, '#fff', { high: 0 });
        for (let i = -1; i < 5; i++) { cut(box(i * 420 - 60, 440, 390, 206, 2), '#aab3a6', 2); rect(i * 420 - 60, 440, 390, 16, '#8b9587'); cut(box(i * 420 + 60, 380, 130, 90, 2), '#3a3f55', 1); rect(i * 420 + 70, 390, 110, 68, '#9fd6e8'); }
      },
    },
    bathroom: {
      draw(v) {
        tiles('#cfe3e0', '#b9d1cd', -400, 1040, 74); tiles('#9fb4b8', '#8fa4a8', 640, 500, 120);
        for (let i = 0; i < 3; i++) { const x = 760 + i * 250; cut(box(x - 12, 120, 270, 40), '#6b8f8a', 1.5); cut(box(x, 160, 232, 420), i === 1 ? '#7fa8a2' : '#86b0aa', 2); cut(oval(x + 204, 380, 9), '#d9dde6', .5); if (i === 1) { words('OUT OF', x + 116, 300, 32, '#33222b', { high: 0 }); words('ORDER', x + 116, 338, 32, '#33222b', { high: 0 }); } for (const q of [70, 140]) cut(blob([[x + q - 16, 640], [x + q - 14, 612], [x + q + 14, 612], [x + q + 18, 640]]), '#33222b', .5); }
        for (const x of [130, 400]) { cut(box(x, 150, 200, 210), '#8e97aa', 2); rect(x + 12, 162, 176, 186, '#dff2f7'); line([[x + 40, 300], [x + 120, 190]], '#fff', 9); cut(blob([[x - 10, 450], [x + 210, 450], [x + 180, 520], [x + 20, 520]]), '#fbfdff', 2); line([[x + 100, 446], [x + 100, 412, x + 124, 414]], '#8e97aa', 11); if (x > 200) { const k = (v.t * .9) % 1; fill(oval(x + 122, 426 + k * 26, 4, 7), '#7cc7f2'); } }
      },
    },
    // Inside the head: brain park shows the park through the eyes
    brain: {
      draw(v) {
        flat('#f0a6b4', -700, 1400); for (let i = 0; i < 16; i++) line([[i * 190 - 700, -60 + i % 3 * 40], [i * 190 - 560, 120 + i % 2 * 60, i * 190 - 660, 300], [i * 190 - 780, 420, i * 190 - 640, 600]], '#de8b9d', 16); flat('#c9687e', 640, 900); cut(box(-700, 626, 3000, 22, 2), '#b5536b', 1);
        for (const x of [470, 870]) { cut(oval(x + 130, 250, 164, 128), '#fff6ea', 3); X.save(); X.beginPath(); X.ellipse(x + 130, 250, 142, 106, 0, 0, TAU); X.clip(); mini(v.flags[0] || 'park', [], x - 60, 144, 380, 214, v.t); X.restore(); }
        cut(box(520, 440, 560, 74), '#5d667a', 2); for (let i = 0; i < 9; i++) fill(oval(560 + i * 60, 477, 15), (v.t * 3 + i) % 3 < 1.5 ? ['#ff5a4f', '#ffd23f', '#7dffb0'][i % 3] : '#3a3f55');
      },
    },
    bus: {
      draw(v) {
        const night = v.has('night'), sky = night ? '#1f2850' : '#a8def5'; flat('#e8c55c', -600, 1240); floor('#6d7485', '#5f6677');
        for (let i = -1; i < 5; i++) { cut(box(i * 380 + 40, 150, 330, 260, 3), '#5d667a', 2); X.save(); X.beginPath(); X.rect(i * 380 + 56, 166, 298, 228); X.clip(); rect(i * 380 + 56, 166, 298, 228, sky); for (let q = 0; q < 6; q++) { const x = ((q * 420 - v.t * 260) % 2520 + 2520) % 2520 - 460, h = 80 + hash(q) * 110; rect(x, 394 - h, 170, h, night ? '#141b3a' : '#7fa3c9'); if (night) for (let z = 0; z < 6; z++) if (hash(z + q * 7) > .4) rect(x + 20 + z % 3 * 50, 406 - h + (z > 2 ? 44 : 0), 22, 24, '#ffd98a'); } X.restore(); }
        line([[-700, 96], [2300, 96]], '#c9ced9', 12); for (let i = 0; i < 6; i++) at(180 + i * 260, 96, () => { line([[0, 0], [0, 52]], '#c9ced9', 7); cut(blob([[-20, 52], [20, 52], [16, 88], [-16, 88]]), '#fffaf0', 1); }, sin(v.hand * 3 + i) * .12);
        for (const x of [180, 520, 1040]) { cut(box(x, 440, 240, 210, 3), '#3f6fa8', 2); cut(box(x - 14, 590, 268, 60, 3), '#345d8f', 1.5); }
      },
      light(v) { if (v.has('night')) shade('#c8caea'); },
      sound({ osc, env }, a, b) { osc(a, b - a, [[0, 48], [(b - a) / 2, 55], [b - a, 48]], 'triangle', env(a, [[0, 0], [.3, .16], [b - a - .1, .16], [b - a, 0]])); },
    },
  },
  props: {
    // Our big letter by the road, seen from three streets away
    burgersign: { z: .3, draw(p) {
      const g = X.createRadialGradient(0, 190, 40, 0, 190, 330); g.addColorStop(0, '#ffb06a99'); g.addColorStop(1, '#ffb06a00'); X.fillStyle = g; X.fillRect(-340, -150, 680, 680);
      cut(box(-15, 330, 30, 392), '#5d667a', 2); cut(box(-176, 330, 352, 84, 3), '#16827f', 2.5); words('MUCH BURGER', 0, 374, 46, '#fff', { high: 0 }); words(p.get('says', 'now hiring traders'), 0, 440, 25, '#fffbe8', { edge: 8 });
      words('Ð', 0, 206, 330, p.t % 5 < .07 ? '#c9683c' : '#ff8a4c', { edge: 26, high: 5 });
    } },
    // How somebody is doing, without a word: prop clutter much 6 over 2, and 0 when life is better
    clutter: { z: 1.2, draw(p) { const n = p.get('much', 5); for (let i = 0; i < n && i < 16; i++) { const k = clamp(n - i), x = (hash(i * 3) - .5) * 640, y = 716 + hash(i + 9) * 26, kind = i % 4; at(x, y - (1 - k) * 260, () => { if (kind === 0) { cut(box(-19, -58, 38, 58, 2), ['#4cb3e8', '#e8534a', '#5fae52'][i % 3], 1); words('ZZ', 0, -29, 19, '#fff', { high: 0 }); } else if (kind === 1) { cut(box(-74, -24 - i, 148, 24 + i, 1), '#d8b98a', 1.2); } else if (kind === 2) { for (let q = 0; q < 3; q++) cut(box(-38 + q * 9, -14 - q * 8, 72, 12, 2), q % 2 ? '#fffaf0' : '#ffd9d6', .6); words('PAST DUE', 14, -24, 12, '#d8433f', { high: 0 }); } else cut(blob([[-34, 0], [-26, -34], [4, -26], [30, -38], [38, 0]]), '#7c869b', 1); }, (hash(i) - .5) * .5); } } },
    // Who is really in charge in there
    wheel: { draw(p) { at(0, 590, () => { line([...Array(25)].map((_, i) => [cos(i / 24 * TAU) * 120, sin(i / 24 * TAU) * 120]), '#8e97aa', 10); for (let i = 0; i < 6; i++) line([[0, 0], [cos(p.t * 7 + i) * 118, sin(p.t * 7 + i) * 118]], '#aab1c0', 4); }); line([[-90, 722], [0, 590, 90, 722]], '#5d667a', 12); } },
    counter: { z: 1.4, draw(p) { X.translate(0, 62);  cut(box(-250, 560, 500, 104), '#8a5a3c', 2.5); cut(box(-272, 536, 544, 34), '#d8b98a', 1.5); rect(-250, 610, 500, 20, '#e8534a'); at(-150, 536, () => { cut(box(-62, -70, 124, 70, 2), '#5d667a', 1.5); cut(box(-46, -112, 92, 48, 2), '#3a3f55', 1); words(p.get('says', '$4.20'), 0, -86, 24, '#7dffb0', { high: 0 }); }); at(130, 536, () => { cut(box(-58, -62, 116, 60, 1), '#fffaf0', 1); words('TIPS', 0, -31, 32, '#33222b', { high: 0 }); }); } },
    fare: { z: 1.5, draw(p) { cut(box(-9, 440, 18, 282), '#c9ced9', 1.5); cut(box(-56, 380, 112, 96, 3), '#ffd23f', 2); rect(-42, 394, 84, 42, '#26304f'); words(p.get('says', '1 Ð'), 0, 416, 30, '#7dffb0', { high: 0 }); if (p.get('paid')) at(0, 340, () => words('✓', 0, 0, 70, '#5fae52', { edge: 10 })); } },
    bucket: { draw() { cut(blob([[-46, 650], [46, 650], [36, 724], [-36, 724]]), '#4cb3e8', 1.5); fill(oval(0, 652, 44, 9), '#bfeaf7'); } },
    pizza: { z: 1.6, draw() { cut(box(-90, 690, 180, 34, 1), '#d8b98a', 1.5); cut(oval(0, 684, 70, 14), '#e8a34f', .6); for (const x of [-34, 4, 36]) fill(oval(x, 683, 10, 4), '#d8433f'); } },
  },
  wear: {
    apron: { body(p) { cut(both([[0, -96], [22, -96], [40, -58], [46, -18], [0, -12]]), '#4aa36c', .8); read('HI', 0, -52, 22, '#fff', p); } },
    uniform: { body(p) { cut(both([[0, -100], [30, -102], [50, -62], [52, -16], [0, -10]]), '#d8322f', .8); cut(both([[0, -102], [18, -104], [8, -86], [0, -80]]), '#fff1dc', .4); cut(box(8, -72, 36, 24, 1), '#fffaf0', .4); read('trainee', 26, -64, 9, '#33222b', p); read('yr 3', 26, -54, 8, '#d8433f', p); } },
    visor: { head(p) { at(0, -52, () => { cut(both([[0, -26], [44, -16], [62, 8], [0, 12]]), '#d8322f', 1); cut(blob([[-70, 8], [0, -2], [70, 8], [84, 24], [0, 16], [-84, 24]]), '#fff1dc', 1); read('Ð', 0, -7, 36, '#fff', p); }); } },
    headset: { head() { line([[-88, -14], [-84, -92, 0, -92], [84, -92, 88, -14]], '#3a3f55', 9); for (const q of [-1, 1]) cut(oval(q * 90, -4, 15, 24), '#3a3f55', .8); line([[88, 10], [84, 56, 34, 52]], '#3a3f55', 5); } },
    tophat: { head() { at(0, -62, () => { cut(oval(0, 0, 66, 12), '#26222e', 1); cut(box(-42, -74, 84, 74), '#26222e', 1); rect(-41, -22, 82, 12, '#ffd75e'); }); } },
    hoodie: { back() { cut(oval(0, -150, 88, 84), '#4a4f66', 1.5); }, body() { cut(both([[0, -104], [36, -104], [52, -54], [50, -14], [0, -10]]), '#5b617c', .8); for (const q of [-1, 1]) line([[q * 10, -98], [q * 12, -72]], '#fff', 4); } },
  },
  items: {
    fries: { draw() { at(6, 66, fries, PI, .8); } }, burger: { draw() { at(6, 66, bun, PI, .6); } },
    coffee: { draw() { at(6, 64, () => { cut(box(-16, -20, 32, 42, 1), '#fffaf0', 1); rect(-15, -6, 30, 12, '#8a5a3c'); }); } },
    broom: { draw() { at(4, 58, () => { line([[0, -120], [0, 60]], '#c98a4c', 7); cut(blob([[-14, 52], [14, 52], [30, 100], [-30, 100]]), '#ffd23f', 1); }); } },
  },
  sounds: {
    fryer(t, { blip }) { for (let i = 0; i < 3; i++) blip(t + i * .22, 1175, 1175, .13, .16, 'square'); },
    error(t, tool) { ding(tool, t, 415, .3); ding(tool, t + .16, 311, .5); },
    bell(t, tool) { ding(tool, t, 1318, .5, .22); ding(tool, t + .18, 1047, .7, .22); },
    register(t, tool) { tool.puff(t, .06, 2400, 1200, 1, .4); ding(tool, t + .08, 1760, .6, .28); },
    sigh(t, { puff }) { puff(t, .9, 900, 260, 1.4, .5); },
    flush(t, { puff }) { puff(t, 1.8, 500, 1800, .9, .5); puff(t + 1.3, 1.1, 1500, 200, 1.6, .4); },
  },
  tunes: { muzak: '88 lofi | hum g4 - b4 d5 - e5 d5 - b4 - g4 - a4 - - . c5 - e5 g5 - a5 g5 - e5 - d5 - g4 - - . | chip . g3+b3 . d4 . g3+b3 . d4 . a3+c4 . e4 . a3+c4 . d4 | bass g2 - - . d3 - - . a2 - - . d3 - - . | drum k . h . s . h . k k h . s . h h' },
});
