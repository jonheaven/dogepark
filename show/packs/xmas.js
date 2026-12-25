// The Christmas pack for Doge Park: a cold basement, a warm dinner, the park in the snow, and the family.
const { X, sin, cos, PI, TAU, hash, clamp, ease, blob, both, oval, poly, box, cut, at, line, words, flat, shade, glow, read, tree } = park;
const fill = (shape, colour) => { X.fillStyle = colour; X.fill(shape); };
const rect = (x, y, w, h, colour) => { X.fillStyle = colour; X.fillRect(x, y, w, h); };
const GREEN = '#35c56b', RED = '#e5484d', LAMPS = ['#ff5a5f', '#ffd23f', '#3ec6ff', '#7be07b', '#ff8ad4'];
const flakes = (t, n, x, y, w, h, size = 1) => { X.fillStyle = '#fff'; X.beginPath(); for (let i = 0; i < n; i++) { const q = (hash(i) * h + t * (60 + hash(i + 3) * 70) * size) % h, a = x + (hash(i + 7) * w + sin(t + i) * 24 * size + w) % w, r = (2.5 + hash(i + 1) * 4.5) * size; X.moveTo(a + r, y + q); X.arc(a, y + q, r, 0, TAU); } X.fill(); };
const bulbs = (pts, t) => pts.forEach(([x, y], i) => cut(oval(x, y, 7, 9), (t * 1.6 + i) % 3 < 1.9 ? LAMPS[i % 5] : '#7a5560', .5));
const fir = (x, y, s, white) => at(x, y, () => { cut(box(-13, -40, 26, 44), '#6b432c'); for (let i = 0; i < 3; i++) { const w = 112 - i * 26, b = -34 - i * 66; cut(poly([[-w, b], [0, b - 118], [w, b]]), ['#2f7a4d', '#388a58', '#419a64'][i], 1.4); if (white) cut(poly([[-w * .55, b - 52], [0, b - 118], [w * .5, b - 56], [w * .2, b - 66], [-w * .1, b - 48]]), '#fff', .6); } }, 0, s);
const ping = ({ blip }, t, f, long = .35, v = .25) => { blip(t, f, f, long, v, 'sine'); blip(t, f * 2.76, f * 2.76, long * .5, v * .3, 'sine'); };
// The penguin on the coin. Only lines, because there is nothing behind it
const penguin = (talk, t) => { const c = '#7fe9ff', l = (p, w = 5) => line(p, c, w); l([[0, -190], [96, -186, 104, -80], [118, 60, 70, 150], [0, 178, -70, 150], [-118, 60, -104, -80], [-96, -186, 0, -190]]); l([[-60, 130], [-80, -20, -48, -60], [0, -86, 48, -60], [80, -20, 60, 130]], 3); for (const q of [-1, 1]) { l([[q * 104, -70], [q * 164, 0, q * 128, 74]]); l([[q * 34, -124], [q * 34, t % 4 < .1 ? -122 : -104]], 11); l([[q * 20, 166], [q * 54, 186, q * 72, 164]]); } l([[-22, -88], [0, -76 + talk * 26, 22, -88]]); l([[-22, -88], [0, -98, 22, -88]]); rect(-88, 58, 176, 24, '#ffd75e'); cut(box(-20, 50, 40, 40, 1), '#fff4c4', .5); words('Ð', 0, 72, 30, '#8a5a00', { high: 0 }); };
const EYE = '#2b1a1c';
// Cheems, after the way Balltze sat in the photo: side on, all neck, one sleepy eye. He bonks nobody
const HAUNCH = blob([[-6, 0], [-4, -70], [34, -108], [86, -96], [112, -44], [104, 0]]), TORSO = blob([[-60, -4], [-82, -90], [-82, -170], [-66, -230], [4, -272], [76, -240], [108, -160], [120, -70], [100, 0], [20, 6]]), CHEST = blob([[-58, -6], [-82, -90], [-82, -168], [-66, -220], [-6, -200], [2, -120], [-14, -40], [-18, 0]]);
const SKULL = blob([[-50, -306], [0, -328], [54, -310], [76, -256], [56, -202], [-10, -184], [-60, -196], [-90, -208], [-104, -228], [-96, -250], [-76, -262], [-64, -284]]), JAW = blob([[-100, -232], [-70, -244], [-20, -248], [30, -228], [24, -190], [-40, -182], [-86, -200], [-102, -216]]), LUG = blob([[-20, 10], [-16, -24], [6, -40], [22, -18], [20, 12]]);
const cheems = (p) => at(p.x, 720 + p.y, () => {
  const T = p.T, hush = 1 + sin(T * 2.2) * .008, sad = p.tears > .1 || p.ears > .4, bob = (p.talk || 0) * 5 + (p.jump || 0); X.translate(0, -bob); X.scale(p.dir < 0 ? 1 : -1, hush); X.fillStyle = 'rgba(35,15,30,.16)'; X.beginPath(); X.ellipse(16, 4 + bob, 112, 12, 0, 0, TAU); X.fill();
  at(96, -26, () => cut(blob([[-10, 14], [4, -30], [44, -48], [66, -24], [48, -14], [30, 18]]), '#c98246', 1), sin(T * (p.smile > .6 ? 13 : 2.4)) * .12);
  cut(TORSO, '#d3904f', 1.6); fill(CHEST, '#fbeedb'); cut(HAUNCH, '#d3904f', .8); cut(blob([[8, 2], [16, -18], [66, -22], [78, 2]]), '#fbeedb', .6); for (const x of [-58, -30]) cut(blob([[x - 13, 2], [x - 11, -84], [x + 12, -88], [x + 14, 2]]), x < -40 ? '#f3dfc4' : '#fbeedb', .8);
  at(0, -240, () => { X.translate(0, 240); for (const [x, y, q] of [[34, -304, .5], [-4, -318, .1]]) at(x, y, () => { cut(LUG, '#b9743c', .8); fill(blob([[-9, 6], [-6, -16], [6, -24], [12, -8], [10, 6]]), '#e3b48d'); }, q + (sad ? .45 : 0)); cut(SKULL, '#d3904f', 1.2); fill(JAW, '#fbeedb');
    const open = Math.max(p.open, p.talk || 0), shut = p.lid > .95 || T % 3.7 < .12 || p.joy > .5; if (open > .12) cut(blob([[-94, -214], [-58, -220], [-48, -204 + open * 16], [-80, -198 + open * 20]].map((q) => q.map(Math.round))), '#5c1a24', 0); else line([[-97, -215], [-72, -204, -42, sad ? -200 : -216]], '#6b4030', 4);
    if (shut) line([[-62, -262], [-50, -256, -38, -260]], EYE, 5); else { cut(blob([[-66, -262], [-50, -274 - (p.pupil > 1.2 ? 7 : 0)], [-34, -262], [-50, -254]]), '#fffdf6', 0); fill(oval(-53 + p.px * 4, -262, 6, 6), EYE); if (p.pupil <= 1.2) fill(blob([[-70, -264], [-50, -282], [-30, -264], [-50, -266]]), '#c07f41'); line([[-68, -262], [-50, p.pupil > 1.2 ? -283 : -270, -32, -260]], EYE, 5); } fill(oval(-46, -288, 10, 5), '#f3dfc4'); cut(blob([[-110, -242], [-98, -253], [-84, -246], [-92, -232], [-105, -232]]), '#2b1f26', .4); fill(oval(-8, -234, 12, 7), '#ff9d8a66'); if (p.tears > .1) { const k = T * .8 % 1; cut(oval(-54, Math.round(-246 + k * 50), 6, 9), '#7cc7f2', .4); }
  }, (p.tilt || 0) + (sad ? -.08 : 0) + sin(T * 1.7) * .012);
}, p.turn, p.size);
// Elong Mutt, who is long. A person, drawn by nobody who has met him
const human = (p) => at(p.x, 720 + p.y, () => {
  const T = p.T, open = Math.max(p.open, p.talk || 0), step = p.walk ? sin(T * 9) : 0, skin = '#f0cba6', coat = '#23232e'; X.translate(0, -Math.abs(step) * 9 - (p.jump || 0)); X.rotate(step * .05); X.scale(p.dir < 0 ? -1 : 1, 1 + sin(T * 2.4) * .006);
  for (const q of [-1, 1]) at(q * 24, -104, () => { cut(box(-19, -6, 38, 104, 2), '#39415a', 1); cut(blob([[-20, 92], [16, 92], [34, 106], [-20, 106]]), '#fffaf0', .8); }, step * q * .3);
  const arm = (q, a) => at(q * 58, -236, () => { cut(blob([[-19, -8], [18, -8], [18, 88], [-16, 88]]), coat, 1); cut(oval(0, 98, 16, 17), skin, .5); if (q > 0 && p.item) at(0, 32, () => park.kit.items[p.item]?.draw(p, T)); }, -q * a + (p.busy === 'up' ? sin(T * 12) * .15 : 0));
  arm(-1, p.a0); cut(both([[0, -256], [58, -252], [72, -226], [64, -96], [0, -92]]), coat, 1.6); cut(both([[0, -254], [24, -254], [30, -96], [0, -94]]), '#4a4f66', .4); read('LONG', 0, -176, 21, '#7dffb0', p); line([[-14, -136], [0, -154], [14, -136]], '#7dffb0', 5); arm(1, p.a1);
  at(0, -262, () => { cut(box(-17, -16, 34, 34, 1), '#dfb48e', .4); cut(both([[0, -150], [46, -146], [66, -112], [66, -56], [48, -14], [24, 4], [0, 6]]), skin, 1.4); for (const q of [-1, 1]) cut(oval(q * 66, -70, 11, 17), skin, .5);
    cut(blob([[-70, -92], [-74, -136], [-44, -168], [10, -176], [58, -162], [76, -128], [70, -92], [56, -118], [20, -132], [-20, -126], [-54, -116]]), '#4b3427', 1.2); line([[-34, -150], [10, -162, 48, -142]], '#6a4b38', 5);
    const lid = T % 3.3 < .12 ? 1 : p.lid; for (const q of [-1, 1]) at(q * 25 + p.px * 3, -78, () => { if (p.extra?.includes('stars')) return words('Ð', 0, 0, 34, '#e0a400', { high: 0 }); cut(oval(0, 0, 16, 13), '#fff', .3); fill(oval(p.px * 6, p.py * 5, 6.5), EYE); if (lid > .02) { X.save(); X.clip(oval(0, 0, 17, 14)); rect(-20, -20, 40, 8 + lid * 28, '#dfb48e'); X.restore(); } line([[-15, -23 + q * p.brow * 7], [15, -23 - q * p.brow * 7]], '#4b3427', 7); });
    line([[2, -66], [11, -46], [0, -43]], '#c99a72', 4); if (open > .1) cut(oval(2, -20, 15, Math.round(5 + open * 13)), '#5c1a24', 0); else line([[-20, -22], [4, -16 + p.smile * 3, 26, -26 - p.smile * 9]], '#8a4a3a', 4.5);
  }, (p.tilt || 0) + sin(T * 1.3) * .015);
}, p.turn, (p.size || 1) * .86);
const loud = (v, who) => { for (const s of v.st.sounds) if (s.who === who && s.t <= v.t && v.t < s.t + .16) return sin((v.t - s.t) / .16 * PI); return 0; };

park.add({
  name: 'xmas', by: 'doginals.lol',
  scenes: {
    // Where the rent went. The window is as high as the pavement
    basement: {
      flags: 'dark',
      draw(v) {
        flat('#5f6c8f', -600, 1240); X.fillStyle = '#56628433'; for (let y = -600; y < 640; y += 44) for (let x = -700; x < 2300; x += 120) X.fill(box(x + (y / 44 % 2 ? 60 : 0), y, 112, 38, 1)); flat('#474f6b', 640, 900); for (let i = 0; i < 5; i++) line([[-700, 676 + i * i * 12 + i * 20], [2300, 676 + i * i * 12 + i * 20]], '#3e4660', 4);
        cut(box(560, 70, 480, 170), '#39415a', 2.5); X.save(); X.beginPath(); X.rect(578, 88, 444, 134); X.clip(); rect(578, 88, 444, 134, '#243061'); const q = (v.t * 46) % 900 - 200; for (const d of [0, 46]) { cut(box(560 + q + d, 100 - Math.max(0, sin(v.t * 6 + d)) * 10, 20, 96), '#151b38', 0); cut(box(556 + q + d, 186 - Math.max(0, sin(v.t * 6 + d)) * 10, 40, 16), '#151b38', 0); } cut(blob([[540, 240], [580, 196], [760, 206], [900, 190], [1060, 200], [1060, 260]]), '#e9f1ff', 0); flakes(v.t, 40, 578, 80, 444, 150, .8); X.restore(); rect(794, 84, 12, 142, '#39415a');
        // The heater, and what it is doing
        cut(box(1230, 420, 250, 200, 2), '#aeb6c9', 2); for (let i = 0; i < 6; i++) rect(1250 + i * 38, 436, 20, 168, '#929bb2'); for (let i = 0; i < 5; i++) cut(poly([[1246 + i * 46, 618], [1268 + i * 46, 618], [1257 + i * 46, 652 + hash(i) * 26]]), '#d9f0ff', .6); at(1355, 372, () => { cut(box(-72, -30, 144, 58), '#fffaf0', 1.2); words('HEAT: OFF', 0, 0, 25, '#3a6fd0', { high: 0 }); }, -.03);
        cut(box(60, 590, 330, 60, 6), '#8d93a8', 2); cut(blob([[70, 600], [130, 560], [360, 566], [398, 610], [380, 640], [80, 640]]), '#7a5fa0', 1.4); cut(blob([[80, 594], [96, 562], [170, 560], [186, 592], [130, 606]]), '#fffaf0', 1);
        at(214, 268, () => { cut(box(-96, -84, 192, 168), '#2b3c78', 1.4); words('ROADMAP', 0, -52, 28, '#ffd75e', { high: 0 }); line([[-66, 46], [-20, 20], [10, 34], [64, -20]], '#7dffb0', 7); words('1. up', 0, 66, 22, '#fff', { high: 0 }); }, .03);
        at(1130, 640, () => { cut(box(-10, -26, 20, 28), '#6b432c', .6); cut(poly([[-34, -22], [0, -104], [34, -22]]), '#388a58', 1); cut(oval(12, -48, 9), v.t % 1.6 < .8 ? '#ff5a5f' : '#8c3a44', .6); }, .12);
      },
      // It is so cold that you can see them breathe
      front(v) { v.st.cast.forEach((n, i) => { if (!v.st.at(n + '.on', v.t)) return; const p = v.st.where(n, v.t), d = v.st.at(n + '.dir', v.t, 1); for (const o of [0, .5]) { const k = (v.t * .42 + o + i * .3) % 1; X.globalAlpha = (1 - k) * .55; at(p.x + d * (64 + k * 70) * p.size, 720 + p.y - (170 + k * 44) * p.size, () => fill(oval(0, 0, 26, 18), '#eef5ff'), 0, .4 + k); } X.globalAlpha = 1; }); },
      light(v) { shade(v.has('dark') ? '#b3bae4' : '#d6dbf2', () => { glow(800, 160, 420, '#1d2850'); if (v.prop('desk')) glow(v.prop('desk', 'x'), 590, 360, v.st.smashes.some((q) => q < v.t) ? '#5e1717' : '#1f5a3c'); }); },
      sound({ noise, band, env }, a, b) { noise(a, b - a, band(a, 'bandpass', 5, [[0, 380], [(b - a) / 2, 620], [b - a, 360]], env(a, [[0, 0], [.4, .13], [b - a - .1, .13], [b - a, 0]]))); },
    },
    // Dinner with people who own houses. Everybody sits behind the table
    dinner: {
      draw(v) {
        flat('#b5483f', -600, 1240); X.fillStyle = '#a93f38'; for (let x = -700; x < 2300; x += 90) X.fillRect(x, -600, 40, 1100); flat('#fff1d8', 470, 170); for (let x = -660; x < 2300; x += 220) cut(box(x, 492, 180, 120, 1), '#f6e2bd', .8); flat('#8a5232', 640, 900);
        // The fire
        cut(box(620, 210, 380, 432), '#8f8578', 3); for (let i = 0; i < 24; i++) cut(box(630 + i % 4 * 92, 220 + (i / 4 | 0) * 70, 84, 60, 6), ['#a39888', '#958a7b', '#b0a596'][i % 3], .5); cut(blob([[690, 642], [690, 430], [740, 380], [880, 380], [930, 430], [930, 642]]), '#2a1a20', 0); for (let i = 0; i < 5; i++) { const k = sin(v.hand * 11 + i * 2) * 16; cut(blob([[730 + i * 32, 640], [722 + i * 32, 590], [748 + i * 32, 520 + k + i % 2 * 26], [776 + i * 32, 596], [770 + i * 32, 640]]), ['#ff8a2f', '#ffb43a', '#ff7a2f'][i % 3], .6); } cut(box(590, 186, 440, 34), '#6b432c', 2);
        for (let i = 0; i < 4; i++) at(660 + i * 100, 222, () => { cut(poly([[-22, 0], [22, 0], [22, 60], [44, 74], [36, 96], [-16, 88]]), i === 3 ? '#4aa36c' : '#d8433f', 1); cut(box(-26, -8, 52, 20, 2), '#fff', .6); if (i === 3) words('boof', 2, 40, 17, '#fff', { high: 0 }); }, sin(v.t + i) * .03);
        at(810, 116, () => { cut(box(-120, -66, 240, 116, 3), '#e0b04c', 1.5); cut(box(-104, -52, 208, 88, 1), '#8fd6f5', .5); cut(poly([[-60, 20], [-10, -26], [44, 20]]), '#d98f55', .6); cut(box(-40, 4, 70, 32, 1), '#fff4dc', .4); rect(-104, 26, 208, 12, '#4c9bd0'); words('the lake house', 0, 70, 20, '#ffe9b8', { high: 0 }); });
        // The tree, and the clock that will not let it go
        fir(1310, 660, 1.75); bulbs([...Array(16)].map((_, i) => [1310 + sin(i * 2.1) * (30 + i * 9), 270 + i * 22]), v.t); at(1310, 232, () => fill(poly([[0, -34], [9, -10], [34, -10], [14, 6], [21, 30], [0, 15], [-21, 30], [-14, 6], [-34, -10], [-9, -10]]), '#ffd23f'));
        at(1130, 300, () => { cut(oval(0, 0, 56), '#fffaf0', 2); line([[0, 0], [0, -34]], '#33222b', 6); const k = Math.floor(v.t) / 60 * TAU; line([[0, 0], [sin(k) * 42, -cos(k) * 42]], '#d8433f', 4); });
        cut(box(250, 150, 240, 250), '#fff4dc', 2); X.save(); X.beginPath(); X.rect(266, 166, 208, 218); X.clip(); rect(266, 166, 208, 218, '#28305e'); cut(blob([[240, 400], [260, 344], [380, 330], [500, 350], [500, 410]]), '#e9f1ff', 0); flakes(v.t, 30, 266, 160, 208, 230, .8); X.restore(); rect(364, 162, 12, 226, '#fff4dc');
      },
      front(v) {
        cut(box(150, 606, 1300, 42, 3), '#fffaf0', 3); cut(poly([[150, 640], [1450, 640], [1430, 742], [1330, 716], [1210, 744], [1090, 716], [960, 744], [830, 716], [700, 744], [570, 716], [440, 744], [310, 716], [180, 742]]), '#f3e3cd', 1.6); for (let i = 0; i < 7; i++) fill(oval(230 + i * 190, 680, 11), i % 2 ? '#4aa36c' : '#d8433f'); for (const x of [230, 1330]) cut(box(x, 740, 50, 200), '#6b432c', 1);
        at(905, 606, () => { cut(oval(0, 0, 130, 17), '#dfe3ec', 1.4); cut(blob([[-92, -4], [-98, -52], [-30, -92], [50, -86], [100, -40], [92, -2]]), '#b8692f', 1.6); for (const q of [-1, 1]) at(q * 84, -26, () => { cut(blob([[-20, 16], [-14, -14], [18, -18], [26, 10]]), '#a65b27', 1); rect(q > 0 ? 20 : -46, -8, 26, 10, '#fff4dc'); }, q * .3); });
        for (const x of [440, 1300]) { cut(box(x - 7, 536, 14, 66, 1), '#d8433f', .8); fill(oval(x, 524 + sin(v.t * 13 + x) * 2, 6, 12), '#ffb43a'); }
      },
      light(v) { shade('#fff0dc', () => glow(810, 560, 560, `rgb(${56 + (sin(v.hand * 9) * 8 | 0)},26,6)`)); },
      sound({ puff }, a, b) { for (let t = a, i = 0; t < b - .1; i++, t += .12 + hash(i) * .5) puff(t, .03, 1800 + hash(i + 5) * 2400, 700, 2, .16 * hash(i + 9)); },
    },
    // Our park, in December
    snowpark: {
      flags: 'night',
      draw(v) {
        const dark = v.has('night'); flat(dark ? '#232c5c' : '#b9cfe6', -600, 1300); if (dark) { X.fillStyle = '#fff8d8'; for (let i = 0; i < 60; i++) X.fillRect(hash(i) * 2400 - 400, hash(i + 20) * 700 - 330, 4, 4); cut(oval(1330, 110, 58), '#f2ebc9', 2); } else cut(oval(1330, 120, 54), '#fff6dc', 1);
        cut(blob([[-700, 700], [-200, 470], [240, 420], [620, 490], [980, 430], [1400, 480], [1800, 420], [2300, 520], [2300, 760]]), '#d3e2f2', 1); for (const [x, y, s] of [[60, 600, 1], [-150, 590, .8], [1420, 596, 1.15], [1590, 610, .85], [1000, 520, .5], [1080, 530, .42]]) fir(x, y, s, 1);
        for (const x of [330, 790]) { cut(box(x - 14, 300, 28, 330), '#8a5a3c', 1.5); cut(blob([[x - 28, 302], [x - 16, 282], [x + 18, 282], [x + 28, 304]]), '#fff', .8); } cut(blob([[300, 330], [330, 260], [560, 208], [790, 260], [820, 330], [790, 322], [560, 280], [330, 322]]), '#a8683f', 2); cut(blob([[318, 282], [560, 194], [802, 282], [790, 262], [560, 214], [330, 262]]), '#fff', .8); [...'DOGE PARK'].forEach((c, i) => { const k = (i - 4) / 4; words(c, 560 + k * 182, 272 + k * k * 26, 44, '#ffe9b8', { high: .5, turn: k * .2 }); });
        bulbs([...Array(17)].map((_, i) => [345 + i * 27, 338 + sin(i / 16 * PI * 3) ** 2 * 22]), v.t);
        cut(blob([[-700, 660], [0, 606], [700, 622], [1300, 600], [2300, 646], [2300, 1400], [-700, 1400]]), '#f4f8fe', 1.4); for (let i = 0; i < 24; i++) fill(oval(Math.round(hash(i) * 2000 - 200), Math.round(690 + hash(i + 30) * 200), 26, 5), '#dfe9f6');
        for (const x of [930, 1540]) { cut(box(x - 7, 380, 14, 250), '#3a3f55', 1.4); cut(poly([[x - 26, 384], [x - 18, 330], [x + 18, 330], [x + 26, 384]]), '#ffe39a', 1); cut(blob([[x - 32, 334], [x, 308], [x + 32, 334]]), '#fff', .8); }
      },
      front(v) { flakes(v.t, 90, -300, -300, 2200, 1500, 1.25); },
      light(v) { if (v.has('night')) shade('#c0c8f4', () => { for (const x of [930, 1540]) glow(x, 400, 380, '#5c451c'); glow(560, 380, 330, '#2c1c12'); }); },
      sound({ noise, band, env }, a, b) { noise(a, b - a, band(a, 'bandpass', 3, [[0, 420], [(b - a) / 3, 700], [b - a, 380]], env(a, [[0, 0], [.4, .16], [b - a - .1, .16], [b - a, 0]]))); },
    },
    // Inside his rocket, far above the minimum wage
    cabin: {
      gravity: .2,
      draw(v) {
        flat('#d9deea', -600, 2100); for (let i = -4; i < 14; i++) { cut(box(i * 190, -600, 10, 1240, 1), '#b9c0d2', .5); for (let y = -520; y < 640; y += 130) fill(oval(i * 190 + 30, y, 5), '#aab2c6'); } flat('#8e97aa', 640, 900);
        cut(oval(1070, 270, 200), '#5d667a', 3); X.save(); X.beginPath(); X.arc(1070, 270, 172, 0, TAU); X.clip(); rect(880, 80, 400, 400, '#14163a'); X.fillStyle = '#fff'; for (let i = 0; i < 26; i++) X.fillRect(890 + hash(i) * 360, 90 + hash(i + 9) * 360, 4, 4); cut(oval(1110, 420, 150), '#3a8fd0', 0); fill(blob([[1010, 370], [1070, 320], [1150, 340], [1130, 400], [1050, 410]]), '#5cbf6a'); fill(blob([[1160, 330], [1220, 350], [1230, 410], [1180, 390]]), '#fff'); X.restore();
        cut(box(120, 120, 360, 150, 3), '#2d3042', 2); words('MINUTES SINCE', 300, 158, 30, '#aab2c6', { high: 0 }); words('LAST POST: 0', 300, 214, 42, '#7dffb0', { high: 0 }); for (const [x, y, i] of [[180, 420, 0], [1420, 330, 1], [1340, 560, 2]]) at(x + sin(v.t * .7 + i * 2) * 30, y + cos(v.t * .9 + i) * 22, () => { cut(blob([[-34, 12], [-30, -10], [4, -8], [12, -36], [36, -34], [34, 6], [16, 22], [-22, 24]]), '#ffd23f', 1); fill(poly([[34, -28], [54, -20], [34, -14]]), '#ef8a34'); fill(oval(24, -24, 3.5), EYE); }, sin(v.t * .6 + i) * .5);
        cut(box(-700, 600, 3000, 60, 2), '#5d667a', 2); for (let i = 0; i < 16; i++) cut(oval(90 + i * 98, 630, 13), (v.t * 2 + i) % 4 < 2 ? LAMPS[i % 5] : '#39415a', .6);
      },
      sound({ osc, env }, a, b) { osc(a, b - a, [[0, 58], [b - a, 58]], 'triangle', env(a, [[0, 0], [.2, .2], [b - a - .1, .2], [b - a, 0]])); },
    },
    // A voice, and twelve thousand people hoping it is good news
    live: {
      draw(v) {
        flat('#0b1030', -600, 2100); for (let i = -8; i < 26; i++) line([[i * 100, -600], [i * 100, 1500]], '#15204e', 2); for (let i = -6; i < 16; i++) line([[-700, i * 100], [2300, i * 100]], '#15204e', 2); const k = loud(v, 'brrr');
        at(800, 330, () => { for (let i = 0; i < 3; i++) line([...Array(33)].map((_, q) => [cos(q / 32 * TAU) * (240 + i * 34 + k * 26), sin(q / 32 * TAU) * (240 + i * 34 + k * 26)]), ['#2b6ea8', '#1d4a80', '#15305c'][i], 5); penguin(k, v.t); }, sin(v.t) * .03);
        for (let i = 0; i < 44; i++) { const h = 8 + (k + .06) * (40 + hash(i + Math.floor(v.t * 14)) * 130) * sin((i + 1) / 45 * PI); rect(140 + i * 30, 716 - h / 2, 18, h, '#7fe9ff'); }
        cut(box(120, 60, 150, 62, 2), '#e5484d', 1); words('LIVE', 195, 92, 38, '#fff', { high: 0 }); words(v.st.at('#crowdsize.says', v.t, '12,000') + ' hoping', 1330, 92, 34, '#7fe9ff', { high: 0 });
      },
    },
  },
  props: {
    // His whole life, very close. prop bigphone up 1 over 1 sends a candle out of the top, down 1 drops one through the bottom
    bigphone: { z: 6, draw(p) {
      const up = p.get('up'), down = p.get('down'), msg = p.get('msg', ''), says = p.get('says', '$280'), sick = down > .5 || p.get('low'); cut(box(-176, 60, 352, 640, 4), '#23232e', 5); rect(-156, 92, 312, 576, sick ? '#3a1218' : '#10261c'); for (let i = 1; i < 6; i++) rect(-156, 92 + i * 96, 312, 2, '#ffffff18');
      for (let i = 0; i < 6; i++) { const h = 24 + hash(i + 3) * 40, y = 520 - i * 9 + hash(i) * 40; rect(-140 + i * 32, y - h, 20, h, hash(i + 8) > .4 ? GREEN : RED); }
      if (up) { const h = 470 * up + Math.max(0, up - .6) * 900; cut(poly([[56, 560], [56, 560 - h], [124, 560 - h], [124, 560]].map((q) => q.map(Math.round)), 0), GREEN, 3); rect(66, 570 - h, 12, h - 14, '#ffffff55'); if (up > .8) for (let i = 0; i < 9; i++) at(90 + cos(i * .7 + 3.4) * (70 + hash(i) * 60), 70 - hash(i + 4) * 60, () => cut(poly([[-12, 8], [2, -14], [12, 9]]), '#dff2f7', .6), i); }
      if (down) { const y = 110 + ease(down) * 900; cut(poly([[-60, 60], [40, 60], [40, y], [10, y + 26], [-12, y - 6], [-34, y + 30], [-60, y]].map((q) => q.map(Math.round)), 0), RED, 3); rect(-48, 60, 14, y - 60, '#ffffff44'); if (sick) for (let i = 0; i < 9; i++) line([[-10, 660], [-10 + cos(i * .7) * 90, 600 - hash(i) * 90], [-10 + cos(i * .7 + .2) * 170, 540 - hash(i) * 260]], '#ffffffcc', 3); }
      cut(box(-120, 108, 240, 74, 3), sick ? '#7a1d25' : '#1c4d35', 1); words(says, 0, 148, says.length > 6 ? 42 : 54, sick ? '#ffb3ad' : '#8dffb8', { high: 0 }); if (msg) { cut(box(-150, 300, 300, 124, 5), '#fffaf0', 2); words(p.get('from', 'LANDLORD'), -132, 328, 20, '#8a7a80', { high: 0, align: 'left' }); const [a, b = ''] = msg.split('|'); words(a, 0, 362, 30, '#33222b', { high: 0 }); words(b, 0, 398, 30, '#33222b', { high: 0 }); }
      cut(oval(0, 77, 26, 6), '#3a3f55', 0);
    } },
    // Where new coins come from, all day long
    pupfun: { z: 6, draw(p) { const t = p.t; cut(box(-430, 90, 860, 520, 4), '#fffaf0', 4); rect(-416, 104, 832, 84, '#ff8ad4'); words('PUP FUN', -390, 148, 58, '#fff', { align: 'left', edge: 8, high: 1 }); words('a new coin every second!', 396, 150, 28, '#5a1c3e', { align: 'right', high: 0 });
      for (let i = 0; i < 8; i++) { const x = -306 + i % 4 * 204, y = 290 + (i / 4 | 0) * 196, big = i === 1, hop = big ? Math.abs(sin(t * 5)) * 10 : 0; at(x, y - hop, () => { cut(box(-88, -84, 176, 172, 3), big ? '#fff0a8' : '#eef1fa', big ? 2.5 : 1); cut(oval(0, -22, 46), ['#8fd6f5', '#7fc4e8', '#ffb43a', '#b58cff', '#7be07b', '#ff8a6a', '#ffd23f', '#c9ccd6'][i], .8); if (big) { X.save(); X.translate(0, -20); X.scale(.2, .2); cut(both([[0, -190], [96, -186], [112, -40], [104, 80], [70, 150], [0, 178]]), '#28305e', 0); fill(oval(0, 40, 66, 100), '#fff'); for (const q of [-1, 1]) fill(oval(q * 34, -110, 15), '#fff'); fill(poly([[-26, -88], [26, -88], [0, -52]]), '#ffb43a'); rect(-88, 58, 176, 30, '#ffd75e'); X.restore(); } else words(['fish', '', 'sock', 'soup', 'frog', 'chair', 'duck', 'rock'][i], 0, -20, 28, '#33222b', { high: 0 }); words(big ? 'BUY!!' : ['1 min old', '', '9 sec old', 'gone', 'gone', '2 min old', 'soon', 'gone'][i], 0, 56, big ? 32 : 24, big ? '#d8433f' : '#8a7a80', { high: 0 }); }, big ? sin(t * 6) * .04 : 0); }
    } },
    // Bet on anything. It is all legal, somewhere
    kiosk: { z: 1.2, draw(p) { cut(box(-120, 430, 240, 292), '#7a4fd0', 3); cut(box(-104, 446, 208, 160, 2), '#17122e', 1); const [a, b = '', c = ''] = p.get('says', 'WILL IT SNOW?|NO').split('|'); words(a, 0, 478, 24, '#fff', { high: 0 }); words(b, 0, 526, 44, p.t % .8 < .4 ? '#ffd23f' : '#ff8ad4', { high: 0 }); words(c, 0, 574, 21, '#8dffb8', { high: 0 }); cut(box(-134, 366, 268, 70, 3), '#ffd23f', 2.5); words('BET ON ANYTHING', 0, 402, 27, '#33222b', { high: 0 }); cut(blob([[-140, 372], [-96, 344], [20, 352], [130, 346], [142, 374]]), '#fff', 1); cut(box(-46, 626, 92, 14), '#17122e', .5); for (let i = 0; i < 3; i++) cut(oval(-50 + i * 50, 676, 15), LAMPS[i], .8); } },
    // Her bench, the one in the park where she lived, with snow on it
    bench: { z: 1.1, top: -98, seat: { x: 0, y: -98 }, draw() { at(0, 720, () => { for (const q of [-150, 150]) cut(box(q - 16, -56, 32, 62), '#8d8a93', 1); cut(box(-200, -176, 400, 60), '#b9b5be', 1.4); cut(box(-206, -78, 412, 28), '#b9b5be', 1.4); words('best seat', 0, -146, 32, '#6d6a75', { high: 0 }); cut(blob([[-206, -172], [-180, -198], [-40, -190], [90, -202], [190, -192], [206, -170]]), '#fff', 1); for (const q of [-150, 150]) cut(blob([[q - 52, -76], [q - 30, -94], [q + 34, -92], [q + 52, -76]]), '#fff', .6); }); } },
    snowdoge: { z: 1, draw() { at(0, 720, () => { cut(oval(0, -56, 74, 62), '#fff', 2); cut(oval(0, -152, 56, 48), '#fff', 2); for (const q of [-1, 1]) { cut(poly([[q * 20, -190], [q * 48, -226], [q * 50, -172]]), '#fff', 1); fill(oval(q * 18, -160, 6), '#33222b'); line([[q * 66, -80], [q * 124, -124]], '#6b432c', 7); } fill(poly([[-10, -148], [10, -148], [0, -134]]), '#ff8a2f'); line([[-22, -126], [-10, -118, 0, -126], [10, -118, 22, -126]], '#33222b', 4); cut(box(-46, -72, 92, 40, 2), '#d8b98a', 1); words('HODL', 0, -51, 26, '#33222b', { high: 0 }); }); } },
    snowheap: { z: 5, draw() { at(0, 720, () => cut(blob([[-84, 8], [-72, -34], [-20, -62], [40, -54], [80, -20], [88, 10], [0, 18]]), '#fff', 2)); } },
    hole: { z: .6, draw() { at(0, 742, () => { fill(blob([[-120, 0], [-70, -20], [10, -14], [90, -22], [124, 4], [60, 22], [-40, 18]]), '#4a5272'); for (let i = 0; i < 7; i++) line([[cos(i) * 90, sin(i) * 14], [cos(i) * 190, sin(i * 1.3) * 34]], '#9fb0cc', 4); }); } },
    // One bread roll. It has been a long evening
    plate: { z: 4.4, draw(p) { at(0, 626, () => { cut(oval(0, 0, 92, 15), '#fff', 1.2); fill(oval(0, -1, 62, 8), '#e6e9f2'); if (p.get('potatoes')) { cut(blob([[-52, 0], [-42, -36], [0, -52], [40, -36], [54, 0]]), '#ffe9a8', 1); fill(blob([[-16, -36], [0, -48], [16, -36], [0, -28]]), '#ffd23f'); } else cut(blob([[-34, 0], [-28, -28], [0, -36], [30, -28], [36, 0]]), '#d99a50', 1); }); } },
    onedoge: { z: 4.6, draw(p) { at(0, 684, () => { cut(oval(0, 0, 36), '#f6c52e', 1.6); fill(oval(0, 0, 28), '#ffd75e'); words('Ð', 0, 3, 46, '#8a5a00', { high: 0 }); if (p.age < 1.6) for (let i = 0; i < 6; i++) line([[cos(i / 6 * TAU) * 50, sin(i / 6 * TAU) * 50], [cos(i / 6 * TAU) * (60 + p.age * 22), sin(i / 6 * TAU) * (60 + p.age * 22)]], '#fff4c4', 6); }); } },
    ball: { z: 3, draw(p) { at(0, 700, () => { cut(oval(0, 0, 20), '#d4ee4a', 1); line([[-15, -12], [2, 0, -15, 12]], '#fff', 4); }, p.t * 5 * (p.v.st.moving('#ball.x', p.t) ? 1 : 0)); } },
    cheemsburger: { z: 3, draw(p) { at(0, 700, () => { if (p.get('half')) { X.beginPath(); X.moveTo(-90, -90); X.lineTo(30, -90); for (let i = 0; i < 4; i++) X.arc(34, -60 + i * 30, 17, -PI / 2, PI / 2, true); X.lineTo(-90, 70); X.clip(); } cut(blob([[-52, 0], [-46, -34], [0, -52], [46, -34], [52, 0]]), '#e2a552', 1.2); cut(poly([[-60, 0], [60, 0], [30, 24], [10, 6], [-24, 26]]), '#ffd23f', .6); cut(box(-52, 6, 104, 16, 2), '#8a5232', .5); cut(box(-52, 20, 104, 18, 3), '#e2a552', .8); }); } },
    mistletoe: { z: 5, draw() { line([[0, -400], [0, 470]], '#4aa36c', 4); for (const q of [-1, 1]) cut(blob([[0, 470], [q * 40, 480], [q * 46, 520], [q * 12, 506]]), '#4aa36c', .8); for (const x of [-8, 8, 0]) cut(oval(x, 512 + (x ? 0 : 10), 8), '#fff', .5); } },
  },
  cast: {
    toby: { skin: '#e6d3b3', pale: '#fffaf0', ear: '#c4a77e', brow: '#8f7450', big: .94, wear: ['tired'], say: '#ffb3d1', voice: [205, 1, { size: 1.08, tune: .24, wobble: .012, rate: 7 }] },
    gary: { skin: '#a9998a', pale: '#f6f1e8', ear: '#7d7066', brow: '#ffffff', big: 1.12, wear: ['argyle', 'glasses'], say: '#ffd9a0', voice: [98, .85, 'warm'] },
    granny: { skin: '#efe8de', pale: '#ffffff', ear: '#cbbfb2', brow: '#b9aca0', big: .78, wear: ['shawl', 'bun'], say: '#ffc4c4', voice: [290, 1.1, 'old'] },
    cheems: { draw: cheems, say: '#ffcf8a', voice: [158, .95, 'wobble'] },
    elong: { draw: human, say: '#8dffb8', voice: [118, .95, 'person'] },
    brrr: { say: '#7fe9ff', voice: [104, 1, 'robot'] }, // only heard, and seen in scene live
  },
  wear: {
    tired: { eyes(p, c, T, turn) { for (const q of [-1, 1]) line([[turn + q * 29 - 14, 9], [turn + q * 29, 17, turn + q * 29 + 14, 9]], '#a98a94', 4); } },
    // One hoodie for each month without heating
    hoodies: { back() { for (const [r, c] of [[104, '#2d3148'], [94, '#46507a'], [85, '#8d93a8']]) cut(oval(0, -150, r, r * .97), c, 1.2); }, body() { cut(both([[0, -106], [44, -108], [66, -60], [66, -14], [0, -6]]), '#2d3148', 1); cut(both([[0, -108], [32, -110], [42, -60], [38, -10], [0, -8]]), '#46507a', .8); cut(both([[0, -110], [20, -112], [20, -60], [16, -12], [0, -10]]), '#8d93a8', .6); for (const q of [-1, 1]) line([[q * 9, -98], [q * 12, -70]], '#fff', 4); fill(oval(24, -40, 8, 6), '#6b4a3a'); } },
    blazer: { body(p) { cut(both([[14, -108], [48, -108], [70, -58], [68, -8], [14, -8], [20, -56]]), '#1f3a5c', 1.2); for (const q of [-1, 1]) cut(poly([[q * 14, -106], [q * 40, -92], [q * 20, -52]]), '#2f5580', .6); cut(poly([[-9, -100], [9, -100], [12, -52], [0, -40], [-12, -52]]), '#ffd23f', .6); read('$9', 50, -30, 15, '#fff', p); } },
    argyle: { body() { cut(both([[0, -104], [34, -106], [54, -60], [52, -10], [0, -6]]), '#8c2f45', 1); for (let i = 0; i < 5; i++) fill(poly([[-32 + i * 16, -44], [-24 + i * 16, -60], [-16 + i * 16, -44], [-24 + i * 16, -28]], 0), i % 2 ? '#e8b04c' : '#5a1c2e'); cut(both([[0, -112], [28, -112], [10, -88], [0, -82]]), '#fffaf0', .6); } },
    glasses: { eyes(p, c, T, turn) { for (const q of [-1, 1]) line([...Array(13)].map((_, i) => [turn + q * 29 + cos(i / 12 * TAU) * 24, -9 + sin(i / 12 * TAU) * 21]), '#c9a040', 4); line([[turn - 6, -11], [turn + 6, -11]], '#c9a040', 4); } },
    shawl: { body() { cut(both([[0, -110], [40, -108], [62, -66], [40, -46], [0, -28]]), '#b58cd9', 1); for (let i = -2; i < 3; i++) line([[i * 16, -44 + Math.abs(i) * 4], [i * 16, -30 + Math.abs(i) * 4]], '#e4d0f5', 4); } },
    bun: { head(p, c, T, turn) { cut(oval(-8, -76, 26, 23), '#d9d3cf', 1); line([[-34, -92], [22, -62]], '#d8433f', 5); for (const q of [-1, 1]) line([...Array(13)].map((_, i) => [turn + q * 27 + cos(i / 12 * TAU) * 19, 2 + sin(i / 12 * TAU) * 14]), '#8a6fb0', 3.5); } },
    // Red and green, somebody made it for him
    scarf: { body(p) { for (let i = 0; i < 5; i++) cut(poly([[20 + i, -92 + i * 14], [42 + i, -92 + i * 14], [43 + i, -78 + i * 14], [21 + i, -78 + i * 14]], 1), i % 2 ? '#fffaf0' : i % 4 ? '#d8433f' : '#3f9a5c', .4); }, head() { cut(both([[0, 52], [44, 44], [62, 34], [60, 60], [36, 76], [0, 80]]), '#d8433f', 1); for (const x of [-42, -18, 6, 30]) fill(poly([[x, 53], [x + 11, 53], [x + 13, 76], [x + 2, 76]]), '#3f9a5c'); } },
    santa: { head() { at(0, -50, () => { cut(blob([[-56, 4], [-38, -46], [20, -74], [72, -46], [84, -4], [58, -26], [56, 4]]), '#d8433f', 1); cut(oval(84, 2, 14), '#fff', .8); cut(blob([[-70, 0], [-60, -14], [60, -14], [70, 0], [60, 14], [-60, 14]]), '#fff', 1); }); } },
  },
  items: {
    eggnog: { draw() { at(6, 66, () => { cut(poly([[-20, -26], [20, -26], [15, 22], [-15, 22]]), '#fff6dc', .8); rect(-18, -20, 36, 8, '#ffe39a'); line([[18, -16], [34, -6, 16, 10]], '#e3e9f2', 6); }, PI); } },
    potatoes: { draw() { at(10, 60, () => { cut(blob([[-52, -8], [52, -8], [36, 30], [-36, 30]]), '#5f8fd0', 1); cut(blob([[-46, -8], [-30, -40], [4, -50], [34, -36], [46, -8]]), '#ffe9a8', .8); fill(oval(0, -38, 12, 7), '#ffd23f'); }, PI); } },
  },
  sounds: {
    slot(t, tool) { for (let i = 0; i < 9; i++) ping(tool, t + i * .085, 1047 * 2 ** ([0, 4, 7, 12][i % 4] / 12), .22, .2); },
    kaching(t, tool) { tool.puff(t, .06, 2400, 1200, 1, .4); ping(tool, t + .07, 1760, .6, .3); ping(tool, t + .12, 2217, .6, .22); },
    buzz(t, { blip }) { for (const d of [0, .3]) blip(t + d, 150, 146, .2, .35, 'square'); },
    tick(t, { puff }) { for (let i = 0; i < 4; i++) puff(t + i * .5, .02, i % 2 ? 1900 : 2600, 1500, 5, .7); },
    collar(t, { blip }) { for (let i = 0; i < 6; i++) blip(t + i * .055, 3600 + i % 3 * 500, 3500, .1, .09, 'sine'); },
    boof(t, { blip, puff }) { blip(t, 230, 105, .13, .6, 'triangle'); puff(t, .07, 700, 300, 1, .4); },
    jingle(t, { blip }) { for (let i = 0; i < 8; i++) blip(t + i * .14, 5200 + i % 2 * 900, 5100, .12, .08, 'sine'); },
    // Silent Night, on the only instrument he could afford. Two notes are his own
    kazoo(t, { osc, band, env }) { let a = t; for (const [n, d] of [[67, 3], [69, 1], [67, 2], [64, 5], [0, 1], [67, 3], [69, 1], [67, 2], [63.4, 5], [0, 1], [74, 4], [74, 2], [70.4, 6]]) { const long = d * .2; if (n) { const f = 440 * 2 ** ((n - 69) / 12), fr = [[0, f * .9], [.05, f]]; for (let q = .1; q < long; q += .05) fr.push([q, f * (1 + sin(q * 38) * .014)]); for (const [hz, v] of [[900, .5], [2100, .4]]) osc(a, long * .95, fr, 'sawtooth', band(a, 'bandpass', 2.4, [[0, hz]], env(a, [[0, 0], [.03, v], [long * .8, v * .8], [long * .95, 0]]))); } a += long; } },
  },
  tunes: {
    // Two old carols that belong to everybody, slowed down
    carol: '84 lofi | hum g4 - - f4 e4 - d4 - c4 - d4 - e4 - c4 - d4 e4 f4 d4 e4 - - d4 c4 - b3 - c4 - . . | keys c3+g3+b3+e4 - - - e3+g3+c4+e4 - - - e3+g3+c4+e4 - - - f3+a3+c4+e4 - - - d3+f3+c4+e4 - - - e3+g3+b3+d4 - - - f3+b3+e4 - - - e3+g3+b3+d4 - - - | sub c2 - - . a2 - . . a2 - - . f2 - . . d2 - - . e2 - . . g2 - - . c2 - g2 - | drum k . sh . . k sh h k . sh h . . sh . k . sh . . k sh h k . sh h . k sh h',
    silent: '66 lofi straight | hum g4 - - a4 g4 - e4 - - - - - g4 - - a4 g4 - e4 - - - - - d5 - - - d5 - b4 - - - - - c5 - - - c5 - g4 - - - - - a4 - - - a4 - c5 - - b4 a4 - g4 - - a4 g4 - e4 - - - - - | keys c3+g3+b3+e4 - - - - - e3+g3+c4+e4 - - - - - c3+g3+b3+e4 - - - - - e3+g3+c4+e4 - - - - - g3+b3+d4+e4 - - - - - f3+b3+e4 - - - - - e3+g3+b3+d4 - - - - - e3+g3+c4+e4 - - - - - f3+a3+c4+e4 - - - - - d3+f3+a3+c4 - - - - - c3+g3+b3+e4 - - - - - e3+g3+c4+e4 - - - - - | sub c2 - - - - . a2 - - - - . c2 - - - - . a2 - - - - . g2 - - - - . g2 - - - - . c2 - - - - . a2 - - - - . f2 - - - - . d2 - - - - . c2 - - - - . a2 - - - - . | drum k . . . h . k . h . s .',
  },
});
