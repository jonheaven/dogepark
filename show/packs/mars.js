// The Mars pack for Doge Park: a planet, a base, a rocket, a rover, a space helmet and a local.
// Everything here is drawn in stage units: 1600 wide, feet stand at 720, up is minus.
const { X, sin, cos, abs, PI, TAU, hash, clamp, blob, both, oval, poly, box, cut, at, line, words, read, flat, mini } = park;
const fill = (shape, colour) => { X.fillStyle = colour; X.fill(shape); };
const ground = (colour, y, h) => flat(colour, y, h, -1200, 4800);
const crater = (x, y, s) => at(x, y, () => { fill(oval(0, 0, 90, 20), '#b5532f'); fill(oval(4, 5, 78, 14), '#8f3f26'); }, 0, s);
const rock = (s) => at(0, 716, () => { cut(poly([[-46, 6], [-38, -30], [-8, -48], [30, -38], [48, 4]]), '#a34a2c', 1.5); fill(poly([[-30, -24], [-8, -40], [6, -30], [-14, -14]]), '#c96a42'); }, 0, s);

park.add({
  name: 'mars', by: 'doginals.lol',
  scenes: {
    mars: {
      gravity: .38, right: 2700,
      draw(v) {
        ground('#e9a877', -700, 1500); ground('#f0bd8c', 330, 400); cut(oval(1290 - v.view.x * .02, 150, 34), '#fff3d6', 1);
        for (const [x, y, r] of [[300, 120, 17], [520, 210, 10]]) cut(oval(x + v.view.x * .03, y, r), '#d9c3b0', .8);
        at(930, 96, () => { fill(oval(0, 0, 6), '#4f9fe0'); words('home', 0, 25, 20, '#a8663f', { high: 0 }); });
        at(v.view.x * .25 - 200, 0, () => { for (let i = -1; i < 4; i++) cut(poly([[i * 720 - 60, 640], [i * 720 + 30, 420], [i * 720 + 90, 396], [i * 720 + 250, 400], [i * 720 + 300, 430], [i * 720 + 420, 640]]), '#cf7a4c', 1); });
        cut(blob([[-1200, 760], [-500, 560], [100, 590], [620, 540], [1200, 588], [1800, 545], [2400, 590], [3500, 560], [3600, 760]]), '#c8683f', 1.5);
        ground('#bf5b35', 640, 1200); cut(blob([[-1200, 690], [-200, 640], [500, 652], [1200, 636], [2100, 654], [3600, 640], [3600, 1900], [-1200, 1900]]), '#c9643c', 1);
        for (const [x, y, s] of [[180, 690, .7], [980, 676, .5], [1500, 830, 1.5], [420, 850, 1.2], [2150, 700, .8], [2500, 840, 1.3]]) crater(x, y, s);
        for (let i = 0; i < 46; i++) fill(oval(Math.round(hash(i) * 3600 - 600), Math.round(700 + hash(i + 40) * 230), 5 + i % 4 * 2, 3 + i % 3), i % 2 ? '#a94c2c' : '#db8157');
      },
      front(v) { X.globalAlpha = .35; for (let i = 0; i < 16; i++) { const x = (hash(i) * 3600 + v.t * (140 + hash(i + 3) * 160)) % 3600 - 700, y = 560 + hash(i + 8) * 320; line([[x, y], [x + 60, y - 8, x + 130, y]], '#f6cfa4', 4); } X.globalAlpha = 1; },
      sound({ noise, band, env }, from, to) { noise(from, to - from, band(from, 'bandpass', 1.2, [[0, 240], [(to - from) / 2, 420], [to - from, 240]], env(from, [[0, 0], [.4, .09], [to - from - .1, .09], [to - from, 0]]))); },
    },
    marsbase: {
      draw(v) {
        flat('#c9ced9', -700, 1400); for (let i = -2; i < 8; i++) { cut(box(i * 260 - 6, -700, 12, 1345, 1), '#aab1c0', .6); for (let y = -80; y < 640; y += 120) { X.fillStyle = '#9aa2b3'; X.beginPath(); X.arc(i * 260 + 20, y, 5, 0, TAU); X.fill(); } }
        line([[-700, 66], [2300, 66]], '#8e97aa', 26); line([[-700, 58], [2300, 58]], '#b9c0ce', 6); line([[-700, 108], [2300, 108]], '#e0894f', 14);
        // The way out, with the planet still going on behind it
        cut(oval(330, 330, 152), '#7c869b', 2); X.save(); X.beginPath(); X.arc(330, 330, 126, 0, TAU); X.clip(); mini('mars', [], 110, 206, 440, 248, v.t); X.restore(); for (let i = 0; i < 8; i++) at(330 + cos(i * PI / 4) * 139, 330 + sin(i * PI / 4) * 139, () => fill(oval(0, 0, 6), '#5d667a'));
        // No escape from the chart
        cut(box(640, 170, 330, 206), '#3a3f55', 2); mini('screen', [], 652, 181, 306, 184, v.t); words('LIVE', 928, 200, 20, '#e5484d', { high: 0 });
        flat('#8a92a5', 640, 900); for (let i = 0; i < 6; i++) line([[-700, 668 + i * i * 9 + i * 18], [2300, 668 + i * i * 9 + i * 18]], '#7c8497', 4); cut(box(-700, 626, 3000, 22, 2), '#e0894f', 1);
      },
      sound({ osc, env }, from, to) { osc(from, to - from, [[0, 58], [to - from, 58]], 'triangle', env(from, [[0, 0], [.3, .1], [to - from - .1, .1], [to - from, 0]])); },
    },
  },
  props: {
    rocket: {
      seat: { x: 0, y: -219, size: .6, window: () => oval(0, 388, 58) }, door: { x: 0, sound: 'airlock' },
      draw(p) {
        const f = p.get('fire');
        if (f > .02) for (const [w, h, c] of [[52, 210, '#ff7a2f'], [36, 150, '#ffc53d'], [18, 90, '#fff6d8']]) { const k = f * (.8 + sin(p.t * 47 + w) * .2); fill(blob([[-w, 650], [w, 650], [Math.round(w * .6), Math.round(650 + h * k * .6)], [0, Math.round(650 + h * k)], [Math.round(-w * .6), Math.round(650 + h * k * .6)]]), c); }
        for (const q of [-1, 1]) cut(blob([[q * 60, 520], [q * 150, 610], [q * 156, 722], [q * 112, 716], [q * 66, 640]]), '#d8433f', 2);
        cut(both([[0, 140], [54, 210], [96, 340], [100, 480], [78, 640], [0, 652]]), '#fbf6ea', 2.5); cut(both([[0, 128], [32, 176], [62, 236], [0, 246]]), '#d8433f', 1); X.fillStyle = '#e2ddd0'; X.fill(blob([[52, 300], [92, 360], [94, 480], [72, 636], [48, 640], [66, 480]]));
        cut(oval(0, 388, 72), '#8e97aa', 1.2); fill(oval(0, 388, 60), '#26304f'); words('SUCH', 0, 498, 36, '#d8433f', { high: 0 }); words('SHIP', 0, 536, 36, '#d8433f', { high: 0 });
        const o = p.get('open'); cut(box(-44, 564, 88, 86), '#c9ced9', .5); if (o > 0) fill(box(-38, 570, 76, Math.round(76 * o) + 1, 0), '#26304f');
      },
    },
    base: {
      door: { x: 0, sound: 'airlock' },
      draw(p) {
        cut(blob([[-360, 724], [-350, 520], [-230, 380], [0, 330], [230, 380], [350, 520], [360, 724]]), '#e8ebf2', 3); for (const x of [-235, 235]) { cut(oval(x, 556, 48), '#8e97aa', 1); fill(oval(x, 556, 37), '#ffe39a'); }
        line([[-318, 470], [0, 352, 318, 470]], '#c3c9d6', 6); cut(box(-150, 402, 300, 62), '#26304f', 1.2); words(p.get('says', 'MARS BASE'), 0, 434, 38, '#ffd75e', { high: 0 });
        const o = p.get('open'); cut(box(-92, 490, 184, 234), '#8e97aa', 1.5); fill(box(-76, 506, 152, 218, 0), '#3c4766'); X.save(); X.beginPath(); X.rect(-76, 506, 152, 218); X.clip(); for (const q of [-1, 1]) at(q * o * 74, 0, () => { cut(box(q < 0 ? -76 : 0, 506, 76, 218, 0), '#c9ced9', .5); X.fillStyle = '#e0894f'; X.fillRect(q < 0 ? -20 : 0, 506, 20, 218); }); X.restore();
        line([[250, 392], [250, 270]], '#8e97aa', 8); at(250, 262, () => cut(both([[0, 0], [46, -22], [40, -34], [0, -14]]), '#c9ced9', 1), sin(p.hand * .7) * .3); if (p.t % 1 < .5) fill(oval(250, 236, 7), '#e5484d');
      },
    },
    rover: {
      z: 2.5, seat: { x: -20, y: -104, size: .9 },
      draw(p) { const roll = (p.x || 0) / 38; cut(blob([[-190, 660], [-180, 586], [-90, 560], [80, 562], [176, 596], [190, 664]]), '#ffd23f', 2); cut(box(-150, 606, 300, 18), '#e0894f', .8); words('wow', 90, 640, 30, '#8a5a00', { high: 0 }); line([[150, 576], [176, 470]], '#8e97aa', 7); cut(box(152, 440, 50, 34), '#c9ced9', 1); fill(oval(192, 457, 9), '#26304f'); for (const x of [-130, 0, 130]) at(x, 678, () => { cut(oval(0, 0, 40), '#3a3f55', 1.2); fill(oval(0, 0, 18), '#8e97aa'); X.fillStyle = '#3a3f55'; X.fillRect(-16, -3, 32, 6); }, roll); },
    },
    flag: { draw(p) { const k = clamp(p.age / .3), f = sin(p.hand * 4) * 6; at(0, 720, () => { line([[0, 0], [0, -190 * k]], '#f4f4fa', 7); cut(blob([[2, -188], [54, Math.round(-196 + f)], [118, -186], [120, -112], [58, Math.round(-104 - f)], [2, -112]]), '#ffd75e', 1.5); words('Ð', 58, -148, 58, '#8a5a00', { high: 0 }); }, 0, 1, k); } },
    rock: { draw: () => rock(1) },
    // The last grass on Mars, under glass
    grass: { z: 1.5, draw(p) { cut(box(-70, 676, 140, 46), '#8a5232', 1.5); for (let i = -4; i < 5; i++) line([[i * 11, 678], [i * 11 + i * 2 + sin(p.hand * 2 + i) * 3, 636 - (i * i * 7) % 20]], i % 2 ? '#5fae52' : '#7cc56f', 7); X.globalAlpha = .28; fill(both([[0, 566], [50, 580], [74, 630], [72, 680], [0, 680]]), '#d8f4ff'); X.globalAlpha = 1; line([[-44, 650], [-46, 606, -20, 588]], '#ffffffcc', 5); if (p.get('says')) { cut(box(-64, 690, 128, 24, 1), '#fffaf0', .5); words(p.get('says'), 0, 703, 17, '#33222b', { high: 0 }); } } },
    vent: { z: .2, draw(p) { at(0, 470, () => { cut(box(-104, -66, 208, 132), '#8e97aa', 1.5); for (let i = -2; i < 3; i++) line([[-82, i * 22], [82, i * 22]], '#5d667a', 8); }); cut(box(-122, 554, 244, 60, 3), '#fffaf0', 1.2); words(p.get('says', 'AIR 1,000 Ð'), 0, 585, 34, '#d8433f', { high: 0 }); } },
  },
  cast: { zorb: { skin: '#7fce6a', pale: '#e6ffd6', ear: '#4f9e4b', big: .66, wear: ['antennae'], say: '#a8ff8c', voice: [390, 1, 'tiny'] } },
  wear: {
    helmet: { back: () => { for (const q of [-1, 1]) cut(box(q * 34 - 15, -112, 30, 70, 2), '#c9ced9', 1); }, head() { X.globalAlpha = .2; fill(oval(4, -10, 98, 96), '#cfeeff'); X.globalAlpha = 1; X.beginPath(); X.ellipse(4, -10, 98, 96, 0, 0, TAU); X.strokeStyle = '#eef2fa'; X.lineWidth = 6; X.stroke(); line([[-62, -48], [-44, -82, -10, -88]], '#ffffffdd', 7); cut(box(-42, 74, 88, 14, 1), '#c9ced9', .8); } },
    antennae: { head(p, c, T) { for (const q of [-1, 1]) { const w = sin(T * 5 + q) * 5; line([[q * 20, -50], [q * 26, -84, q * 34 + w, -100]], '#4f9e4b', 5); cut(oval(0, 0, 0.1), '#ffd75e', 0); at(q * 34 + w, -102, () => cut(oval(0, 0, 10), '#ffd75e', .5)); } } },
  },
  sounds: {
    launch(t, { puff, blip }) { puff(t, 3, 90, 1500, .6, .8, 'lowpass'); puff(t, 3, 1200, 2600, .5, .25); blip(t, 40, 130, 3, .4, 'sawtooth'); },
    airlock(t, { puff, blip }) { puff(t, .34, 3800, 700, 1.4, .35); blip(t + .3, 120, 70, .12, .5, 'sine'); },
    beep(t, { blip }) { blip(t, 880, 880, .09, .22, 'square'); },
  },
  tunes: { mars: '80 lofi | hum e5 - - b4 - - d5 - e5 - g5 - f#5 - - - e5 - - b4 - - a4 - b4 - - - - - . . | chip . e3 b3 e4 . e3 b3 e4 . g3 b3 d4 . d3 a3 d4 | bass e2 - - - - - - . e2 - - - - - . . c2 - - - - - - . d2 - - - - - . . | drum k . h . . . h . s . h . . k h .' },
  // New script lines of our own
  commands: { countdown([from = '3'], show) { for (let n = +from; n; n--) { show.sound('beep'); show.do(`meme ${n} at 800 300 over .7`); show.do('wait .75'); } } },
  verbs: { plants(name, [what], show) { show.do(`prop ${what} at ${Math.round(show.where(name).x + 95)}`); show.sound('pop'); show.do(`${name} proud`); } },
});
