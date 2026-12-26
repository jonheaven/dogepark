// The Beyond pack for Doge Park: for when a story has to go much further than the street. Hell, Heaven, the Moon and the tunnels
// under the park, a rocket you ride like a horse, and the outfits that turn any shibe into a devil, an angel or a king.
// Every place hides something small for the people who pause.
const { X, sin, cos, PI, TAU, hash, clamp, blob, both, oval, poly, box, cut, at, line, words, flat, shade, glow, read } = park;
const fill = (shape, colour) => { X.fillStyle = colour; X.fill(shape); };
const rect = (x, y, w, h, colour) => { X.fillStyle = colour; X.fillRect(x, y, w, h); };
const INK = '#26222e', RED = '#e5484d', GOLD = '#ffd23f';
const zorb = (x, y, s = 1) => at(x, y, () => { for (const q of [-1, 1]) line([[q * 6, -12], [q * 10, -24]], '#4f9e4b', 2); cut(oval(0, 0, 13, 12), '#7fce6a', .3); for (const q of [-1, 1]) cut(oval(q * 5, -2, 3), INK, 0); }, 0, s);
const cloud = (x, y, s = 1, c = '#ffffff') => at(x, y, () => cut(blob([[-120, 20], [-100, -20], [-50, -46], [10, -56], [70, -36], [120, 0], [100, 30], [-90, 34]]), c, 1.5), 0, s);
const sign = (x, y, text, c, ink = INK, turn = 0, s = 22) => at(x, y, () => { line([[0, 0], [0, 140]], '#5a3a2a', 8); cut(box(-text.length * s * .34 - 16, -40, text.length * s * .68 + 32, 60, 2), c, 1.5); words(text, 0, -10, s, ink, { high: 0 }); }, turn);
const stars = (t, n = 80, c = '#fffbe6') => { for (let i = 0; i < n; i++) { const x = hash(i) * 3000 - 700, y = hash(i + 50) * 1100 - 600, k = .5 + .5 * sin(t * 2 + i); X.globalAlpha = .4 + k * .6; fill(oval(x, y, 2 + hash(i + 9) * 3), c); } X.globalAlpha = 1; };

park.add({
  name: 'beyond', by: 'doginals.lol',
  scenes: {
    // Downstairs. Everybody who sold the bottom is here, and the wifi is great, which is the punishment
    hell: {
      draw(v) {
        flat('#2a0808', -600, 1240); for (let i = 0; i < 14; i++) fill(poly([[i * 220 - 700, 640], [i * 220 - 600, 200 + hash(i) * 200], [i * 220 - 480, 640]], 6), '#4a1010');
        flat('#5a1a10', 600, 300); for (let i = 0; i < 30; i++) { const x = i * 100 - 700 + sin(v.t + i) * 20; fill(blob([[x, 610], [x + 30, 560 - hash(i) * 60 - sin(v.t * 4 + i) * 20], [x + 60, 610]]), i % 2 ? '#ff7a2f' : '#ffb040'); }
        sign(260, 420, 'PAPER HANDS', '#c9a080', INK, -.08); sign(1360, 430, 'SOLD THE BOTTOM: LOUNGE', '#c9a080', INK, .05, 16);
        at(800, 210, () => { cut(box(-200, -60, 400, 110, 3), '#1a0404', 2); words('NOW SHOWING', 0, -26, 20, '#ff9a6a', { high: 0 }); words('THE CHART, FOREVER', 0, 14, 26, RED, { high: 0 }); });
        words('fees: yes', 1500, 600, 12, '#ff9a6a', { high: 0 }); zorb(80, 560, .45);
      },
      light(v) { shade('#ffb0a0', () => { glow(800, 700, 900, '#5a1000'); }); for (let i = 0; i < 20; i++) { const k = (v.t * .3 + hash(i)) % 1; X.globalAlpha = 1 - k; fill(oval(hash(i + 2) * 1600, 700 - k * 800, 4), '#ffb040'); } X.globalAlpha = 1; },
      sound({ osc, env }, a, b) { osc(a, b - a, [[0, 48], [b - a, 46]], 'sawtooth', env(a, [[0, 0], [.5, .03], [b - a - .2, .03], [b - a, 0]])); },
    },
    // Upstairs. Diamond paws only. The gate has a queue, the queue has a queue
    heaven: {
      draw(v) {
        flat('#ffe8a0', -600, 1240); for (let i = 0; i < 9; i++) { X.globalAlpha = .22; fill(poly([[800, -300], [i * 260 - 300, 900], [i * 260 - 200, 900]], 0), '#ffe08a'); } X.globalAlpha = 1;
        for (let i = 0; i < 6; i++) cloud(((i * 330 + v.t * 14) % 2200) - 300, 120 + (i % 3) * 90, .8 + (i % 2) * .4);
        at(800, 360, () => { for (const q of [-1, 1]) { cut(box(q * 160 - 30, -200, 60, 340, 2), '#fffaf0', 2); cut(oval(q * 160, -214, 40), '#fffaf0', 1); } X.beginPath(); for (let i = 0; i < 9; i++) { const x = -130 + i * 32.5; X.moveTo(x, 140); X.lineTo(x, -150 - sin(i / 8 * PI) * 60); } X.strokeStyle = GOLD; X.lineWidth = 6; X.stroke(); X.beginPath(); X.arc(0, -150, 130, PI, 0); X.stroke(); words('DIAMOND PAWS ONLY', 0, -280, 22, '#c08a00', { high: 0 }); });
        flat('#ffffff', 600, 300); for (let i = 0; i < 16; i++) cloud(i * 120 - 100, 640 + (i % 2) * 20, .9, '#fffdf6');
        sign(1380, 560, 'NOW SERVING: #4,206,969', '#fffaf0', '#c08a00', .04, 14); words('wifi: none (bliss)', 260, 600, 14, '#c0a860', { high: 0 }); zorb(1560, 160, .4);
      },
      light() { shade('#fffdf0', () => glow(800, 200, 700, '#fff0c0')); },
      sound({ osc, env }, a, b) { for (const f of [262, 330, 392]) osc(a, b - a, [[0, f], [b - a, f]], 'sine', env(a, [[0, 0], [1, .012], [b - a - .5, .012], [b - a, 0]])); },
    },
    // The Moon. The flag is up, the Earth is very small, and somebody has been here before us. gravity is low
    lunar: {
      gravity: .45,
      draw(v) {
        flat('#06060f', -600, 1240); stars(v.t, 120);
        at(1260, 160, () => { cut(oval(0, 0, 90), '#3f7fd0', 2); for (const [x, y, a] of [[-30, -20, 36], [30, 30, 30], [10, -50, 16]]) fill(oval(x, y, a, a * .7), '#5fb05a'); fill(oval(-40, 40, 40, 14), '#ffffffaa'); words('home (rent due)', 0, 120, 14, '#7a8ac0', { high: 0 }); });
        fill(blob([[-700, 900], [-700, 560], [-200, 520], [300, 560], [900, 530], [1500, 560], [2300, 540], [2300, 900]]), '#bfbcb4');
        for (const [x, y, r] of [[200, 640, 70], [700, 760, 110], [1150, 620, 50], [1450, 720, 80], [-100, 700, 60]]) { fill(oval(x, y, r, r * .32), '#a8a59c'); fill(oval(x, y + 4, r * .8, r * .22), '#9a978e'); }
        zorb(1150, 612, .55); // somebody lives in that crater
        at(420, 560, () => { line([[0, 0], [0, -200]], '#c9ced9', 6); cut(box(0, -200, 120, 74, 1), '#fffaf0', 1); cut(oval(60, -163, 26), '#e2a552', .5); words('Ð', 60, -161, 30, '#fff', { high: 0 }); });
        for (let i = 0; i < 8; i++) fill(oval(480 + i * 70, 600 + (i % 2) * 18, 12, 6), '#a8a59c'); // paw prints
        cut(box(1520, 560, 120, 60, 1), '#8a8a80', .5); words('1ST DOG', 1580, 580, 12, INK, { high: 0 }); words('(2nd: zorb)', 1580, 600, 10, INK, { high: 0 });
      },
    },
    // Under the park. Somebody dug these. Somebody is still digging. The beams remember block 0
    tunnels: {
      draw(v) {
        flat('#3a2818', -600, 1240); for (let i = 0; i < 40; i++) fill(oval(hash(i) * 2400 - 400, hash(i + 3) * 700 - 100, 20 + hash(i + 5) * 40, 10 + hash(i + 6) * 20), i % 3 ? '#4a3420' : '#2e1e10');
        fill(blob([[-700, 640], [-700, 120], [0, 60], [800, 40], [1600, 60], [2300, 120], [2300, 640]]), '#5a4028'); flat('#4a3420', 640, 300);
        for (const x of [100, 560, 1020, 1480]) { cut(box(x - 20, 80, 40, 580, 2), '#8a6038', 2); cut(box(x - 120, 60, 240, 40, 2), '#7a5030', 2); }
        words('BLOCK 0', 560, 160, 18, '#5a3a1a', { high: 0, turn: -1.57 }); words('wow', 1480, 300, 14, '#5a3a1a', { high: 0, turn: -1.57 });
        for (const x of [330, 790, 1250]) { line([[x, 100], [x, 160]], '#3a2a1a', 3); const k = .8 + .2 * sin(v.t * 6 + x); cut(box(x - 16, 160, 32, 40, 2), '#c9a64a', .5); X.globalAlpha = .25 * k; fill(oval(x, 180, 90), '#ffd080'); X.globalAlpha = 1; fill(oval(x, 180, 8), '#fff0a0'); }
        at(1280, 600, () => { cut(box(-100, -110, 200, 110, 3), '#2a2a2e', 2); for (let i = 0; i < 4; i++) { rect(-86 + i * 46, -96, 36, 80, '#1a1a1e'); fill(oval(-68 + i * 46, -24, 4), (v.t * 3 + i) % 2 < 1 ? '#35c56b' : '#1a4a2a'); } words('MUCH HASH', 0, -122, 14, '#8a8a80', { high: 0 }); }); // somebody's mining rig
        at(240, 640, () => { cut(blob([[-50, 0], [-40, -22], [40, -22], [50, 0]]), GOLD, 1); for (const q of [-1, 1]) cut(oval(q * 50, -12, 14), GOLD, .5); }, -.2); // half a golden bone
        at(720, 650, () => { cut(box(-26, -10, 52, 20, 1), '#2a2a3a', .5); fill(oval(-10, 0, 4), '#ff8ad4'); words('seed?', 0, 22, 10, '#8a6a48', { high: 0 }); }, .3); // a buried wallet. Not your keys
        cut(oval(1560, 640, 70, 18), '#6a6a6a', 1); words('HATCH', 1560, 640, 14, '#3a3a3a', { high: 0 });
      },
      light(v) { shade('#e8d0b0', () => { for (const x of [330, 790, 1250]) glow(x, 200, 360, '#3a2810'); }); },
      sound({ puff }, a, b) { for (let q = a; q < b; q += 2.7) puff(q, .2, 300, 120, 1, .08); },
    },
  },
  props: {
    // A rocket you ride like a horse. doge rides rocketship, then prop rocketship fire 1 and glide rocketship to 1400 -900 over 3
    rocketship: {
      seat: { x: 0, y: -330, size: .8 },
      draw(p) {
        const f = clamp(+p.get('fire', 0));
        if (f > .02) for (const [w, h, c] of [[40, 170, '#ff7a2f'], [28, 120, '#ffc53d'], [14, 70, '#fff6d8']]) { const k = f * (.8 + sin(p.t * 47 + w) * .2); fill(blob([[-w, 700], [w, 700], [Math.round(w * .5), Math.round(700 + h * k * .6)], [0, Math.round(700 + h * k)], [Math.round(-w * .5), Math.round(700 + h * k * .6)]]), c); }
        for (const q of [-1, 1]) cut(blob([[q * 40, 600], [q * 110, 660], [q * 114, 730], [q * 80, 724], [q * 44, 690]]), '#3f6fe0', 2);
        cut(both([[0, 340], [40, 400], [64, 500], [62, 640], [44, 700], [0, 706]]), '#fbf6ea', 2.5); cut(both([[0, 330], [24, 366], [44, 410], [0, 418]]), RED, 1);
        cut(oval(0, 520, 28), '#8e97aa', 1); fill(oval(0, 520, 20), '#26304f'); words('TO THE', 0, 600, 18, RED, { high: 0 }); words('MOON', 0, 626, 22, RED, { high: 0 });
        words('no refunds', 0, 690, 8, '#a5a8b3', { high: 0 });
      },
    },
    // The throne, for whoever rules down there or up there. prop throne at 800, doge on throne
    throne: { z: 1, top: -120, draw(p) { const gold = +p.get('gold', 0) > .5, c = gold ? GOLD : '#4a1010', d = gold ? '#c08a00' : '#2a0404'; cut(blob([[-120, 720], [-120, 380], [-60, 300], [0, 270], [60, 300], [120, 380], [120, 720]]), d, 3); cut(box(-140, 580, 280, 50, 2), c, 2); for (const q of [-1, 1]) cut(box(q * 130 - 20, 540, 40, 180, 2), c, 2); cut(oval(0, 340, 26), gold ? '#fff' : RED, 1); } },
    // A big red button. Do not press it
    button: { z: 3, draw(p) { const k = clamp(+p.get('pressed', 0)); cut(box(-50, 640, 100, 80, 2), '#3a3f55', 2); cut(oval(0, 630 + k * 14, 40, 16), RED, 1.5); words('DO NOT PRESS', 0, 690, 12, '#fff', { high: 0 }); } },
  },
  cast: {
    // Runs Hell like a small business. The fees are the worst part
    devil: { skin: '#c8302a', pale: '#ff9a8a', ear: '#8a1a14', brow: '#2a0404', big: 1.1, wear: ['horns', 'cape'], say: '#ff8a7a', voice: [92, 1, 'gruff'] },
    // Upstairs management. Kind, tired, has seen the whole chart
    angel: { skin: '#fffaf0', pale: '#ffffff', ear: '#f0e6d8', brow: '#e8d8b0', big: .96, wear: ['halo', 'wings'], say: '#fff6c0', voice: [260, 1, 'soft'] },
  },
  wear: {
    horns: { head() { for (const q of [-1, 1]) cut(blob([[q * 30, -70], [q * 54, -110], [q * 46, -150], [q * 60, -110], [q * 52, -70]]), '#2a0404', .8); } },
    halo: { back(p) { const y = -232 + sin((p.T || 0) * 2) * 5; X.beginPath(); X.ellipse(0, y, 56, 14, 0, 0, TAU); X.strokeStyle = GOLD; X.lineWidth = 9; X.stroke(); } },
    wings: { back(p) { const f = sin((p.T || 0) * 5) * .12; for (const q of [-1, 1]) at(q * 30, -110, () => cut(blob([[0, 0], [q * 120, -80], [q * 150, -20], [q * 120, 20], [q * 70, 30]]), '#ffffff', 1.5), q * f); } },
    crown: { head() { at(0, -76, () => { cut(poly([[-46, 10], [-50, -30], [-26, -6], [0, -40], [26, -6], [50, -30], [46, 10]], 2), GOLD, 1); for (const x of [-26, 0, 26]) cut(oval(x, 0, 5), RED, 0); }); } },
    cape: { back() { cut(blob([[-50, -110], [50, -110], [90, 20], [0, 40], [-90, 20]]), '#8a1a14', 1.5); } },
  },
  items: {
    pitchfork: { draw() { at(6, 60, () => { line([[0, 60], [0, -110]], '#3a2a2a', 6); for (const x of [-18, 0, 18]) line([[x, -110], [x, -150]], '#c9ced9', 5); line([[-18, -110], [18, -110]], '#c9ced9', 5); }, PI); } },
    harp: { draw() { at(6, 60, () => { line([[-20, 30], [-20, -40], [24, -30], [20, 30], [-20, 30]], GOLD, 6); for (let i = 0; i < 4; i++) line([[-12 + i * 9, -36], [-12 + i * 9, 26]], '#fff6c0', 1.5); }); } },
    shovel: { draw() { at(6, 60, () => { line([[0, -100], [0, 40]], '#8a6038', 6); cut(blob([[-18, 40], [18, 40], [14, 80], [0, 90], [-14, 80]]), '#c9ced9', .6); }); } },
  },
  sounds: {
    dig(t, { puff }) { for (let i = 0; i < 3; i++) puff(t + i * .4, .15, 900, 200, 1, .5); },
  },
  tunes: { inferno: '96 | lead e3 - g3 - a#3 - a3 - g3 - e3 - - - - - | bass e1 - - - e1 - - - a#1 - - - a1 - - - | drum k . . k s . . . k . k . s . . .' },
});
