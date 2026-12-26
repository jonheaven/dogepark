// The Town pack for Doge Park: where the news lands on normal people. The corner shop at 2 am, a protest, a bunker where it all
// connects, and the classroom where somebody is about to explain the blockchain to children. Look closely: everything has a joke on it.
const { X, sin, cos, PI, TAU, hash, clamp, blob, both, oval, poly, box, cut, at, line, words, flat, shade, glow, read } = park;
const fill = (shape, colour) => { X.fillStyle = colour; X.fill(shape); };
const rect = (x, y, w, h, colour) => { X.fillStyle = colour; X.fillRect(x, y, w, h); };
const INK = '#26222e', GREEN = '#35c56b', RED = '#e5484d', GOLD = '#ffd23f';
const floor = (c, d) => { flat(c, 640, 900); for (let i = 0; i < 5; i++) line([[-700, 672 + i * i * 14 + i * 22], [2300, 672 + i * i * 14 + i * 22]], d, 4); };
const zorb = (x, y, s = 1) => at(x, y, () => { for (const q of [-1, 1]) line([[q * 6, -12], [q * 10, -24]], '#4f9e4b', 2); cut(oval(0, 0, 13, 12), '#7fce6a', .3); for (const q of [-1, 1]) cut(oval(q * 5, -2, 3), INK, 0); }, 0, s);
const note = (x, y, text, c = '#fffaf0', turn = 0, s = 18) => at(x, y, () => { cut(box(-text.length * s * .32 - 14, -s, text.length * s * .64 + 28, s * 2, 2), c, 1); words(text, 0, 2, s, INK, { high: 0 }); }, turn);
// The lesson. Without words it draws the one everybody needs
const board = (t) => {
  const chalk = '#f4f4ec', at0 = (s, x, y, z = 30) => words(s, x, y, z, chalk, { high: 0 });
  cut(box(-300, 140, 600, 380, 3), '#8a5a34', 3); rect(-282, 158, 564, 344, '#2f5a44'); X.globalAlpha = .1; for (let i = 0; i < 6; i++) line([[-260 + i * 90, 170], [-200 + i * 80, 480]], '#fff', 26); X.globalAlpha = 1;
  if (t) t.split('|').forEach((l, i) => at0(l, 0, 200 + i * 56, i ? 30 : 40));
  else { at0('THE BLOCKCHAIN', 0, 196, 36); for (let i = 0; i < 4; i++) { X.beginPath(); X.rect(-250 + i * 130, 250, 90, 70); X.strokeStyle = chalk; X.lineWidth = 4; X.stroke(); at0(i === 3 ? '?' : 'Đ', -205 + i * 130, 286, 30); if (i < 3) line([[-160 + i * 130, 285], [-120 + i * 130, 285]], chalk, 4); } at0('block 0 → block 1 → block 2 → lunch', 0, 360, 20); at0('1 Đ = 1 Đ', -160, 420, 30); at0('OP_RETURN', 130, 420, 26); at0('(do not return)', 130, 452, 14); }
  cut(box(-260, 506, 520, 14, 1), '#a8784a', .5); rect(-220, 500, 40, 8, '#fff'); rect(160, 500, 30, 8, '#ffd0e0');
  at(230, 470, () => { line([[-16, 0], [16, 0]], chalk, 3); cut(oval(0, -12, 10), chalk, 0); for (const q of [-1, 1]) line([[q * 6, -20], [q * 10, -28]], chalk, 2); }); // a tiny doodle of Zorb, by a student
};
// Picket signs for scene protest, and for prop placard says WORDS
const SIGNS = ['1 Đ = 1 Đ', 'BRING BACK THE DIP', 'WHERE IS MY BONE', 'MUCH ANGRY', 'NO MORE FEES', 'I WAS TOLD THERE WOULD BE A MOON', 'DOWN WITH UP', 'HONK IF HODL'];
const placard = (text, c = '#fffaf0', w = 1) => { line([[0, 0], [0, -150]], '#a8784a', 8); cut(box(-90 * w, -250, 180 * w, 110, 2), c, 1.5); const l = text.split(' '), a = l.slice(0, Math.ceil(l.length / 2)).join(' '), b = l.slice(Math.ceil(l.length / 2)).join(' '); words(b ? a : text, 0, b ? -214 : -196, 22, INK, { high: 0 }); if (b) words(b, 0, -180, 22, INK, { high: 0 }); };

park.add({
  name: 'town', by: 'doginals.lol',
  scenes: {
    // The corner shop, 2 am. Eggs cost what they cost. The cat is the manager. bodega day turns the lights on outside
    bodega: {
      draw(v) {
        flat('#e8e4d4', -600, 1240); floor('#c8c0b0', '#b8b0a0'); const night = !v.has('day');
        cut(box(60, 120, 300, 300, 2), '#5d667a', 2); rect(76, 136, 268, 268, night ? '#141a30' : '#a8def5'); words('OPEN', 210, 220, 52, (v.t % 2.3) < .08 ? '#633' : '#ff4fa0', { edge: 6 }); words('24/7', 210, 290, 30, '#4fe8ff', { high: 0 }); words('(we live here)', 210, 340, 14, '#8a92a8', { high: 0 });
        for (let r = 0; r < 4; r++) { rect(420, 140 + r * 110, 520, 12, '#a89880'); for (let i = 0; i < 9; i++) { const q = hash(i + r * 11); cut(q > .5 ? box(430 + i * 56, 82 + r * 110, 44, 58, 1) : oval(452 + i * 56, 112 + r * 110, 18, 28), ['#e5484d', GOLD, '#4cb3e8', '#7cc56f', '#ff8a4c'][Math.floor(q * 9.9) % 5], .5); } }
        words('HODL CHIPS', 560, 70, 20, RED, { high: 0 }); words('MUCH COLA', 820, 70, 20, '#2b6ea8', { high: 0 });
        cut(box(1000, 100, 260, 520), '#7c869b', 2); rect(1016, 116, 228, 488, '#bfeaf7'); for (let r = 0; r < 4; r++) for (let i = 0; i < 4; i++) cut(box(1026 + i * 54, 140 + r * 116, 40, 80, 1), ['#c03a3a', '#3a8a3a', '#fff', '#ff8a4c'][(i + r) % 4], .5); words('MUCH COLD', 1130, 80, 22, '#2b6ea8', { high: 0 });
        cut(box(1300, 200, 240, 200, 2), '#fffaf0', 1); for (const [i, [a, b]] of [['EGGS', '$9'], ['BREAD', '$7'], ['HOPE', 'sold out'], ['RENT', 'lol']].entries()) { words(a, 1320, 236 + i * 44, 20, INK, { align: 'left', high: 0 }); words(b, 1520, 236 + i * 44, 20, i > 1 ? RED : INK, { align: 'right', high: 0 }); }
        note(1420, 440, 'NO REFUNDS ON SOLONELY', '#fff6a8', -.04, 12); zorb(1260, 108, .5);
      },
      front() { cut(box(-60, 560, 560, 200, 3), '#8a5a3c', 3); rect(-60, 560, 560, 14, '#6a4028'); cut(box(140, 470, 120, 90, 2), '#3a3f55', 1); rect(152, 482, 96, 40, GREEN); words('$9.00', 200, 502, 20, '#0a2a10', { high: 0 }); at(360, 528, () => { cut(blob([[-40, 30], [-36, -10], [-20, -30], [20, -30], [36, -10], [40, 30]]), '#f0a050', 1); for (const q of [-1, 1]) cut(poly([[q * 16, -26], [q * 30, -56], [q * 36, -20]]), '#f0a050', .5); for (const q of [-1, 1]) line([[q * 18, -8], [q * 8, -8]], INK, 4); words('MGR', 0, 16, 14, '#fff', { high: 0 }); }); },
      light(v) { if (!v.has('day')) shade('#d8d4f0', () => glow(1130, 360, 420, '#183040')); },
    },
    // Town square. Everybody is angry about something different. protest night brings the candles
    protest: {
      draw(v) {
        flat(v.has('night') ? '#1a2040' : '#a8d8f0', -600, 900); flat('#b8a890', 300, 340); floor('#a89880', '#988870');
        cut(box(460, 80, 680, 240, 2), '#e8e0d0', 3); fill(poly([[440, 90], [800, -20], [1160, 90]], 2), '#d8d0c0'); for (let i = 0; i < 6; i++) cut(box(500 + i * 116, 130, 40, 190, 1), '#f8f4ec', 1); words('TOWN HALL', 800, 50, 30, '#5a5040', { high: 0 }); words('closed for lunch', 800, 300, 14, '#8a8070', { high: 0 });
        for (let i = 0; i < 16; i++) { const x = -40 + i * 110 + hash(i) * 30, b = sin(v.t * 3 + i) * 6; at(x, 560 + b, () => { cut(oval(0, 0, 34, 30), ['#e2a552', '#3a3338', '#fbf4e8', '#8b8d9e', '#a9998a'][i % 5], .5); cut(both([[0, 20], [30, 30], [40, 90], [0, 100]]), ['#5b617c', '#c03a3a', '#4aa36c', '#3f6fe0'][i % 4], .5); if (i % 2) at(20, 30, () => placard(SIGNS[(i >> 1) % SIGNS.length]), (hash(i + 3) - .5) * .3, .55); }); }
        zorb(1200, 300, .6); words('also here', 1200, 330, 10, '#5a5040', { high: 0 });
      },
      light(v) { if (v.has('night')) shade('#c8c8f0', () => { for (let i = 0; i < 8; i++) glow(100 + i * 200, 520, 90, '#ffb040'); }); },
    },
    // The bunker. It all connects. The string ran out at the moon
    bunker: {
      draw(v) {
        flat('#5a5a58', -600, 1240); for (let r = 0; r < 12; r++) for (let i = 0; i < 18; i++) rect(i * 140 - 700 + (r % 2) * 70, -400 + r * 90, 132, 82, (i + r) % 3 ? '#626260' : '#6a6a66'); floor('#3a3a38', '#444442');
        cut(box(340, 60, 640, 400, 3), '#b88a5a', 3); rect(356, 76, 608, 368, '#c89a6a');
        const pins = [[420, 130, 'MUCH BURGER'], [880, 120, 'THE MOON'], [650, 260, '1 Đ = 1 Đ'], [460, 380, 'THE VENT'], [860, 380, 'THE PIGEON'], [650, 140, '???']];
        for (const [a, b] of [[0, 2], [1, 2], [2, 3], [2, 4], [3, 4], [5, 2], [0, 5], [1, 4]]) line([[pins[a][0], pins[a][1]], [(pins[a][0] + pins[b][0]) / 2, (pins[a][1] + pins[b][1]) / 2 + 20], [pins[b][0], pins[b][1]]], '#d02a2a', 3);
        for (const [x, y, t] of pins) { note(x, y + 10, t, '#fffaf0', hash(x) * .2 - .1, 14); cut(oval(x, y - 6, 6), RED, .3); }
        for (let r = 0; r < 3; r++) { rect(1100, 200 + r * 130, 360, 12, '#7a5a3a'); for (let i = 0; i < 6; i++) at(1130 + i * 56, 172 + r * 130, () => { cut(box(-22, -28, 44, 56, 2), '#c9ced9', .6); rect(-22, -12, 44, 20, r === 1 && i === 3 ? GOLD : '#c03a3a'); words(r === 1 && i === 3 ? 'BONE' : 'BEANS', 0, -2, 11, '#fff', { high: 0 }); }); }
        line([[200, -600], [200, 80]], INK, 3); cut(oval(200, 96, 20, 26), (v.t % 4) < .1 ? '#665' : '#fff6a8', 1);
        for (const [x, y] of [[60, 380], [180, 440]]) { cut(box(x - 60, y - 50, 120, 100, 3), '#2a2a2e', 2); rect(x - 48, y - 38, 96, 72, hash(Math.floor(v.t * 3) + x) > .5 ? '#2a5a3a' : '#1a3a2a'); words('SIGNAL', x, y, 14, GREEN, { high: 0 }); }
        words('THEY KNOW', 1280, 560, 18, '#8a8a88', { high: 0 }); zorb(1440, 590, .45);
      },
      light() { shade('#d8d0c0', () => glow(200, 200, 600, '#3a3020')); },
    },
    // The classroom. Teacher at desk, the class in rows. The board says whatever prop chalkboard says
    classroom: {
      desk: { x: 1240, y: 0, size: 1 },
      draw(v) {
        flat('#f0e6c8', -600, 1240); floor('#b88a5a', '#a87a4a');
        for (let i = 0; i < 12; i++) at(120 + i * 124, 40, () => { cut(box(-50, -30, 100, 70, 1), ['#ffd9d0', '#d0f0ff', '#e0ffd0', '#fff0c0'][i % 4], .6); words('DOGECOIN!'[i] || 'Đ', 0, 6, 40, ['#d02a2a', '#2a6ad0', '#2a9a4a', '#c08a00'][i % 4], { high: 0 }); });
        if (!v.prop('chalkboard')) at(0, -20, () => at(670, 0, () => board(v.prop('chalkboard', 'says') || '')));
        cut(oval(1320, 170, 56), '#fffaf0', 2); line([[1320, 170], [1320, 130]], INK, 5); line([[1320, 170], [1320 + cos(v.t * .1) * 32, 170 + sin(v.t * .1) * 32]], INK, 4); words('3:04', 1320, 250, 14, '#8a7a60', { high: 0 });
        cut(box(1420, 200, 160, 200, 2), '#d0e8ff', 1); words('RULES', 1500, 230, 20, INK, { high: 0 }); for (const [i, r] of ['1. no running', '2. no rugs', '3. not your keys,', '   not your crayons'].entries()) words(r, 1440, 270 + i * 30, 14, INK, { align: 'left', high: 0 });
      },
      front(v) {
        for (let i = 0; i < 4; i++) { const x = 120 + i * 260; cut(box(x - 90, 650, 180, 30, 2), '#c8945a', 2); for (const q of [-1, 1]) rect(x + q * 70 - 4, 680, 8, 80, '#8a5a34'); }
        cut(box(1080, 600, 320, 160, 3), '#8a5a34', 3); rect(1080, 600, 320, 14, '#6a4028'); at(1340, 580, () => { cut(oval(0, 0, 24, 22), '#d02a2a', 1); line([[0, -20], [4, -34]], '#5a3a1a', 4); fill(blob([[4, -30], [20, -40], [14, -26]]), GREEN); }); words('teacher', 1180, 680, 18, '#f0d8a8', { high: 0 });
      },
    },
  },
  props: {
    // prop chalkboard says LESSON|line|line. Without words it draws the lesson everybody needs
    chalkboard: { z: 1, draw(p) { board(p.get('says', '')); } },
    // prop placard says WORDS. Hold it high
    placard: { z: 3, draw(p) { at(0, 720, () => placard(p.get('says', 'MUCH ANGRY'))); } },
    // prop receipt says TOTAL. It keeps coming
    receipt: { z: 6, draw(p) { const k = clamp(p.age * .6); cut(box(-80, 120, 160, 80 + k * 520, 1), '#fffaf0', 2); for (let i = 0; i < Math.floor(k * 14); i++) { words(['EGGS', 'MILK', 'BREAD', 'MORE EGGS', 'BAG FEE', 'FEE FEE'][i % 6], -66, 160 + i * 36, 14, INK, { align: 'left', high: 0 }); words('$' + (3 + hash(i) * 9).toFixed(2), 66, 160 + i * 36, 14, INK, { align: 'right', high: 0 }); } if (k > .9) words(p.get('says', '$84.20'), 0, 680, 30, RED, { high: 0 }); } },
  },
  cast: {
    // Follows the coins. Pins it on the wallet, never on the dog
    detective: { skin: '#c8a070', pale: '#f6e6c8', ear: '#a07848', brow: '#5a4028', big: 1.02, wear: ['trench', 'fedora'], say: '#ffe8b0', voice: [118, .9, 'calm'] },
    // Accidentally right half the time. Which half is the question
    tinfoil: { skin: '#b0a890', pale: '#f0ece0', ear: '#908870', brow: '#6a6450', big: .96, wear: ['foilhat', 'vest'], say: '#d8ffd0', voice: [230, 1.1, 'wobble'] },
    // Only wanted eggs
    normie: { skin: '#d8b890', pale: '#fff4e2', ear: '#b09068', brow: '#6a5040', big: .98, wear: ['sweater'], say: '#ffe0d0', voice: [175, .95, 'soft'] },
    // Films everything, understands nothing, 2 million followers
    influencer: { skin: '#f0c8a0', pale: '#fff8f0', ear: '#d0a078', brow: '#8a6040', big: .94, wear: ['crop', 'bigshades'], say: '#ffb0f0', voice: [320, 1.1, 'tiny'] },
    // Teaches the future to children who have phones. Thinks the cloud is weather
    teacher: { skin: '#c0b090', pale: '#f8f0e0', ear: '#a09070', brow: '#7a6a50', big: 1.02, wear: ['vest', 'halfmoons', 'bald'], say: '#f0e0c0', voice: [135, .9, 'warm'] },
  },
  wear: {
    trench: { body(p) { cut(both([[0, -106], [40, -104], [58, -40], [62, 4], [0, 8]]), '#a88a5a', .8); line([[-4, -100], [-4, 0]], '#8a6a3a', 3); line([[-44, -50], [44, -50]], '#7a5a2a', 6); for (const y of [-80, -64]) cut(oval(10, y, 4), '#5a4028', .2); } },
    fedora: { head() { at(4, -64, () => { cut(blob([[-92, 10], [-60, -2], [60, -2], [92, 10], [0, 18]]), '#5a4a3a', 1); cut(blob([[-50, 0], [-46, -48], [0, -40], [46, -48], [50, 0]]), '#6a5a4a', 1); rect(-48, -14, 96, 10, '#2a2018'); }, .06); } },
    foilhat: { head(p, c, T) { at(0, -58, () => { cut(poly([[-60, 10], [0, -90], [60, 10]], 4), '#d8dde6', 1.5); for (let i = 0; i < 5; i++) line([[-40 + i * 20, 4], [-10 + i * 6, -60]], '#ffffff', 2); at(0, -96, () => { line([[0, 0], [0, -20]], '#a8b0c0', 3); cut(oval(0, -24, 5), T % 1 < .5 ? RED : '#c9ced9', 0); }); }); } },
    vest: { body() { cut(both([[0, -104], [36, -104], [50, -56], [50, -14], [0, -10]]), '#e8e0d0', .8); cut(both([[10, -100], [36, -104], [50, -56], [50, -14], [12, -12]]), '#7a5a3a', .6); } },
    sweater: { body() { cut(both([[0, -104], [36, -104], [52, -54], [50, -14], [0, -10]]), '#c8607a', .8); line([[-40, -40], [40, -40]], '#a8405a', 6); } },
    crop: { body(p) { cut(both([[0, -104], [36, -104], [48, -66], [0, -62]]), '#ff8ad4', .8); read('ICONIC', 0, -82, 9, '#fff', p); } },
    bigshades: { eyes: (p, c, T, turn) => at(turn, -12, () => { for (const q of [-1, 1]) cut(oval(q * 30, 0, 28, 22), '#2a1a2a', .5); line([[-4, -4], [4, -4]], GOLD, 4); }) },
    halfmoons: { eyes: (p, c, T, turn) => at(turn, 0, () => { for (const q of [-1, 1]) { X.beginPath(); X.ellipse(q * 30, 0, 22, 12, 0, 0, PI); X.strokeStyle = '#7a6040'; X.lineWidth = 4; X.stroke(); line([[q * 8 - 22 * q + q * 0, 0], [q * 52, 0]], '#7a6040', 3); } }) },
    bald: { head() { X.globalAlpha = .35; fill(oval(0, -70, 40, 16), '#fffaf0'); X.globalAlpha = 1; } },
  },
  items: {
    magnifier: { draw() { at(6, 60, () => { line([[0, 10], [0, 60]], '#5a4028', 8); X.beginPath(); X.ellipse(0, -16, 26, 26, 0, 0, TAU); X.fillStyle = '#bfeaf766'; X.fill(); X.strokeStyle = '#c9a64a'; X.lineWidth = 7; X.stroke(); }, PI); } },
    selfie: { draw() { at(6, 60, () => { line([[0, 0], [0, -110]], '#3a3f55', 4); cut(box(-16, -150, 32, 50, 2), '#23232e', .5); rect(-12, -144, 24, 38, '#ff8ad4'); }); } },
    groceries: { draw() { at(6, 66, () => { cut(blob([[-34, -20], [34, -20], [38, 40], [-38, 40]]), '#c8a070', 1); line([[-10, -20], [-16, -44]], '#e8d8a0', 8); cut(oval(14, -30, 12), RED, .4); }); } },
    pointer: { draw() { at(6, 60, () => line([[0, 20], [0, -140]], '#a8784a', 6), PI - .6); } },
    beans: { draw(p) { at(6, 64, () => { cut(box(-18, -24, 36, 48, 2), '#c9ced9', .6); rect(-18, -10, 36, 20, '#c03a3a'); read('BEANS', 0, 0, 8, '#fff', p); }); } },
  },
  sounds: {
    chant(t, { blip }) { for (let i = 0; i < 4; i++) { blip(t + i * .5, 220, 200, .25, .3, 'sawtooth'); blip(t + i * .5 + .25, 260, 240, .2, .3, 'sawtooth'); } },
    schoolbell(t, { blip }) { for (let i = 0; i < 14; i++) blip(t + i * .07, 1400, 1380, .06, .2, 'square'); },
  },
});
