// The Casino pack for Doge Park: for the night somebody has too much money, or is sure he will after one more leg. A sportsbook with
// a wall of games, a casino floor where the house always wins (with one exception), the valet out front, and a yellow car you
// can ride. Everything glows, and every wall has a joke for the people who pause.
const { X, sin, cos, abs, PI, TAU, hash, clamp, blob, both, oval, poly, box, cut, at, line, words, flat, shade, glow, read } = park;
const fill = (shape, colour) => { X.fillStyle = colour; X.fill(shape); };
const rect = (x, y, w, h, colour) => { X.fillStyle = colour; X.fillRect(x, y, w, h); };
const clip = (x, y, w, h, f) => { X.save(); X.beginPath(); X.rect(x, y, w, h); X.clip(); f(); X.restore(); };
const INK = '#26222e', GREEN = '#35c56b', RED = '#e5484d', GOLD = '#ffd23f', PINK = '#ff4fa0', CYAN = '#4fe8ff', FELT = '#1f7a46', YEL = '#ffd400';
const zorb = (x, y, s = 1) => at(x, y, () => { for (const q of [-1, 1]) line([[q * 6, -12], [q * 10, -24]], '#4f9e4b', 2); cut(oval(0, 0, 13, 12), '#7fce6a', .3); for (const q of [-1, 1]) cut(oval(q * 5, -2, 3), INK, 0); }, 0, s);
const neon = (text, x, y, s, c, t, o = 0) => words(text, x, y, s, ((t + o) % 3.7) < .07 ? '#4a2a3a' : c, { edge: 6 });
const ticker = (text, x, y, w, t, c = GOLD) => clip(x, y - 14, w, 28, () => { const n = text.length * 9.4; words(text, x + w - ((t * 80) % (n + w)), y, 16, c, { align: 'left', high: 0 }); });
const carpet = (a, b) => { flat(a, 640, 900); for (let r = 0; r < 6; r++) for (let i = 0; i < 26; i++) fill(poly([[i * 100 - 650 + (r % 2) * 50, 660 + r * 44], [i * 100 - 630 + (r % 2) * 50, 672 + r * 44], [i * 100 - 650 + (r % 2) * 50, 684 + r * 44], [i * 100 - 670 + (r % 2) * 50, 672 + r * 44]]), b); };
const chips = (x, y, n, c) => { for (let i = 0; i < n; i++) { cut(oval(x, y - i * 7, 22, 8), c, .4); X.globalAlpha = .7; line([[x - 10, y - i * 7], [x + 10, y - i * 7]], '#fff', 2); X.globalAlpha = 1; } };
// The odds. prop odds says NAME +100|NAME -200 writes your own
const ODDS = 'DOGE PARK vs CATS -110|17-LEG PARLAY +420,000|1 Đ = 1 Đ -10000|MOON BY FRIDAY +6900|GARY SNEEZES OFF|L1 AUCTION LIVE';
const board = (s, t) => {
  cut(box(-320, -130, 640, 270, 3), '#0a0c16', 2); rect(-306, -116, 612, 40, '#1a2040'); words("TONIGHT'S ODDS", 0, -96, 24, GOLD, { high: 0 });
  s.split('|').slice(0, 6).forEach((l, i) => { const w = l.trim().split(' '), b = w.pop(), y = -50 + i * 30; words(w.join(' '), -290, y, 18, '#e8ecff', { align: 'left', high: 0 }); words(b, 290, y, 18, b === 'LIVE' ? ((t % 1) < .5 ? RED : '#5a1a1a') : b[0] === '+' ? GREEN : b[0] === '-' ? '#ffb040' : '#8a90a8', { align: 'right', high: 0 }); });
};
const GAMES = ['DOGS 3  CATS 1', 'FROGS 0  BEARS 0', 'BULLS 2  BEARS 2', 'PUGS 7  GEESE 6', 'FRISBEE: LIVE', 'MARS LEAGUE'];
const tv = (x, y, i, t) => at(x, y, () => {
  cut(box(-84, -56, 168, 112, 2), '#0c0c12', 1.5); rect(-76, -48, 152, 84, ['#2f8a3c', '#3a6ad0', '#2f8a3c', '#c08a4a', '#2f8a3c', '#7a3a2a'][i]); X.globalAlpha = .5; line([[0, -48], [0, 36]], '#fff', 2); X.globalAlpha = 1;
  if (i === 5) zorb(20 + sin(t) * 30, -6, .9); // somebody on Mars has a league now
  else if (i === 4) { const k = (t * .5) % 1; fill(oval(-60 + k * 120, -30 + abs(sin(k * PI)) * -10 + 20, 10, 4), '#ffffff'); }
  else for (let k = 0; k < 6; k++) fill(oval(sin(t * (1 + hash(i + k)) + k * 2) * 60, -30 + hash(k + i * 7) * 50, 4), k % 2 ? '#fff' : RED);
  rect(-76, 36, 152, 14, '#0a0a10'); words(GAMES[i], 0, 43, 11, '#fff', { high: 0 });
});
// The slot machine. prop slots spin 1, then prop slots jackpot 1
const SYM = ['7', 'BONE', 'Đ', '?'];
const slot = (t, spin, jack, i = 0) => {
  cut(box(-62, -360, 124, 360, 3), i % 2 ? '#8a1a3a' : '#a8341a', 2); cut(box(-50, -400, 100, 46, 6), GOLD, 1); words(jack ? 'JACKPOT' : 'MUCH LUCK', 0, -377, jack ? 16 : 13, jack && (t % .4) < .2 ? RED : INK, { high: 0 });
  rect(-48, -300, 96, 60, '#fffaf0'); for (let r = 0; r < 3; r++) { const s = jack ? 'Đ' : SYM[(spin ? Math.floor(t * 14 + r * 3) : r * 2 + i + 1) % 4]; words(s, -32 + r * 32, -270, s.length > 1 ? 9 : 22, s === 'Đ' ? '#c08a00' : RED, { high: 0 }); }
  for (let k = 0; k < 6; k++) fill(oval(-40 + k * 16, -330, 4), (t * 6 + k + i) % 2 < 1 || jack ? GOLD : '#6a4a10');
  cut(box(-44, -200, 88, 30, 2), '#2a1a1a', 1); words('INSERT Đ', 0, -185, 10, '#c9a64a', { high: 0 });
  line([[62, -250], [84, -250], [84, -320]], '#c9ced9', 5); cut(oval(84, -326, 10), RED, .5);
};
// The yellow car. The plate is the first thing anyone reads
const lambo = (d, open, t) => {
  const P = (pts) => pts.map(([x, y]) => [x * d, y]);
  X.globalAlpha = .25; fill(oval(0, 716, 280, 12), '#000'); X.globalAlpha = 1;
  for (const x of [-170, 160]) { cut(oval(x * d, 688, 46), '#16161c', 1); cut(oval(x * d, 688, 24), '#c9ced9', .5); words('Đ', x * d, 689, 20, '#7a7a86', { high: 0 }); }
  cut(blob(P([[-290, 676], [-284, 650], [-120, 612], [-60, 606], [150, 604], [250, 612], [292, 640], [296, 690], [214, 692], [204, 660], [118, 660], [106, 692], [-114, 692], [-126, 660], [-212, 660], [-224, 692], [-292, 692]])), YEL, 2.5);
  fill(blob(P([[-280, 690], [-276, 672], [290, 672], [292, 690]])), '#d4a800');
  fill(blob(P([[-60, 608], [-10, 560], [30, 560], [10, 606]])), '#26304f'); X.globalAlpha = .4; line(P([[-34, 596], [2, 566]]), '#fff', 3); X.globalAlpha = 1; // the windscreen
  fill(blob(P([[20, 640], [90, 630], [96, 652], [26, 656]])), '#1a1a22'); // the scoop
  at(-60 * d, 612, () => cut(blob(P([[0, 0], [150, -6], [150, 36], [10, 40]])), '#f0c400', 1.5), -open * 1.15 * d); // the door goes up, not out
  line(P([[230, 604], [236, 576]]), INK, 6); cut(box(Math.min(200 * d, 300 * d), 566, 100, 14, 3), INK, .5); // the wing
  fill(oval(-276 * d, 662, 14, 8), '#fff6c8'); X.globalAlpha = .18 + .06 * sin(t * 9); fill(poly(P([[-286, 662], [-520, 630], [-520, 700]]), 0), '#fff6c8'); X.globalAlpha = 1;
  cut(box(290 * d - 34, 650, 68, 24, 2), '#fffaf0', 1); words('MUCH', 290 * d, 657, 9, INK, { high: 0 }); words('LAMBO', 290 * d, 668, 11, '#2b6ea8', { high: 0 });
  words('such fast', 40 * d, 682, 10, '#8a6a00', { high: 0 });
};
// The house on the felt. A deed you only half sign
const deed = (p) => {
  const signed = +p.get('signed', 0) > .5, owner = String(p.get('owner', 'THE BIG GUY'));
  cut(box(-170, 300, 340, 240, 3), '#f6ecd0', 2); X.beginPath(); X.rect(-156, 314, 312, 212); X.strokeStyle = '#c9a64a'; X.lineWidth = 3; X.stroke();
  words('DEED', 0, 344, 34, INK, { high: 0 }); words(String(p.get('says', 'ONE HOUSE')), 0, 378, 18, '#5a3a1a', { high: 0 }); words('owner: ' + owner, 0, 404, 13, INK, { high: 0 });
  cut(box(-130, 420, 260, 30, 2), '#ffe8a8', .5); words('PSDT', -94, 435, 16, RED, { high: 0 }); words('partially signed dogecoin transaction', 30, 435, 8, INK, { high: 0 });
  for (const q of [-1, 1]) { line([[q * 76 - 50, 494], [q * 76 + 50, 494]], INK, 2); words(q < 0 ? 'paw 1' : 'paw 2', q * 76, 508, 9, '#8a7a60', { high: 0 }); if (q < 0 || signed) at(q * 76, 480, () => { cut(oval(0, 4, 10, 8), '#5a3a8a', 0); for (let i = 0; i < 4; i++) cut(oval(-12 + i * 8, -8 - (i % 3 ? 3 : 0), 3.5), '#5a3a8a', 0); }); }
  at(126, 340, () => { X.globalAlpha = .7; X.beginPath(); X.arc(0, 0, 26, 0, TAU); X.strokeStyle = RED; X.lineWidth = 3; X.stroke(); words('ON', 0, -6, 10, RED, { high: 0 }); words('CHAIN', 0, 6, 9, RED, { high: 0 }); X.globalAlpha = 1; }, .3);
  words('not a PSBT. this one barks.', 0, 528, 7, '#a8987a', { high: 0 });
};

park.add({
  name: 'casino', by: 'doginals.lol',
  scenes: {
    // The sportsbook. A wall of games nobody watches for the game. bookie at desk takes the bets
    sportsbook: {
      desk: { x: 1220, y: 0, size: 1 },
      draw(v) {
        flat('#141826', -600, 1240); for (let i = 0; i < 9; i++) rect(i * 200 - 700, -600, 6, 1240, '#1a1f30'); carpet('#3a1f3a', '#4a2a4a');
        for (const [x, y, i] of [[110, 120, 0], [290, 120, 1], [110, 250, 2], [1310, 120, 3], [1490, 120, 4], [1490, 250, 5], [290, 250, 1], [1310, 250, 2]]) tv(x, y, i, v.t);
        at(800, 190, () => board(ODDS, v.t)); ticker('TICKETS ARE FINAL  ///  REGRETS ARE ALSO FINAL  ///  WE DO NOT TAKE BETS ON DOGE. 1 Đ = 1 Đ  ///  THE GOOSE IS QUESTIONABLE  ///', 480, 350, 640, v.t);
        neon('PLEASE BET RESPONSIBLY', 800, 394, 20, PINK, v.t); words('(we did not)', 800, 420, 12, '#8a90c0', { high: 0 });
        at(1220, 410, () => { cut(box(-150, -30, 300, 56, 2), '#2a2e44', 1.5); words('BETS · PAYOUTS · TISSUES', 0, -2, 16, GOLD, { high: 0 }); });
      },
      front(v) {
        for (const x of [20, 260]) { cut(blob([[x - 110, 760], [x - 110, 600], [x - 90, 580], [x + 90, 580], [x + 110, 600], [x + 110, 760]]), '#8a1a2a', 2.5); for (let i = 0; i < 6; i++) fill(oval(x - 80 + (i % 3) * 80, 610 + (i > 2) * 40, 4), '#5a0a1a'); }
        cut(box(60, 640, 160, 18, 2), '#2a1a1a', 1); at(110, 630, () => cut(box(-18, -6, 36, 8, 1), '#fffaf0', .3), .2); words('IOU 1 Đ - GARY', 160, 672, 9, '#e8d8c0', { high: 0 });
        cut(box(1020, 590, 400, 170, 3), '#3a2a22', 3); rect(1020, 590, 400, 16, '#5a4030'); cut(box(1060, 620, 120, 40, 2), '#fffaf0', 1); words('BET SLIPS', 1120, 640, 13, INK, { high: 0 }); words('no refunds. no regrets. (some regrets)', 1220, 690, 11, '#c9b090', { high: 0 });
        at(1360, 600, () => { cut(box(-14, -40, 28, 40, 1), '#7a8aa8', .5); for (const q of [-6, 4]) line([[q, -40], [q + 4, -62]], GOLD, 3); });
      },
      light(v) { shade('#c0c8f0', () => { glow(800, 200, 520, '#2a3a6a'); for (const x of [110, 290, 1310, 1490]) glow(x, 180, 160, '#1a2a4a'); glow(640, 420, 200, '#4a1a3a'); }); },
      sound({ puff }, a, b) { for (let q = a; q < b; q += 1.1) puff(q, .7, 500, 300, 1, .03); },
    },
    // The casino floor. No clocks, no windows, one sign that tells the truth. dealer at desk stands behind the felt
    casino: {
      desk: { x: 800, y: 0, size: 1 },
      draw(v) {
        flat('#2a0f2e', -600, 1240); for (let i = 0; i < 20; i++) fill(oval(i * 120 - 640, 20 + (i % 2) * 30, 4), '#6a3a6a'); carpet('#5a1424', '#7a2a2a');
        neon('HOUSE ALWAYS WINS', 800, 96, 44, PINK, v.t); neon('(EXCEPT 1 Đ = 1 Đ)', 800, 150, 22, CYAN, v.t, 1.3);
        for (let i = 0; i < 4; i++) at(70 + i * 140, 620, () => slot(v.t, 1, 0, i));
        zorb(70 + 2 * 140 + 32, 620 - 270, .45); // third machine, third reel. Look again
        at(1330, 330, () => { cut(oval(0, 0, 160), '#3a1a10', 3); at(0, 0, () => { for (let i = 0; i < 18; i++) { X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, 146, i * TAU / 18, (i + 1) * TAU / 18); X.fillStyle = i ? (i % 2 ? RED : '#16161c') : FELT; X.fill(); at(cos((i + .5) * TAU / 18) * 120, sin((i + .5) * TAU / 18) * 120, () => words(i ? String(i * 2) : 'Đ', 0, 0, 13, '#fff', { high: 0 }), (i + .5) * TAU / 18 + PI / 2); } cut(oval(0, 0, 50), '#c9a64a', 1); words('Đ', 0, 1, 34, '#6a4a10', { high: 0 }); }, v.t * .8); fill(poly([[-14, -176], [14, -176], [0, -146]]), GOLD); words('SPIN TO WIN (A SPIN)', 0, 192, 15, GOLD, { high: 0 }); });
        at(240, 96, () => { cut(oval(0, 0, 36), '#fffaf0', 2); words('?', 0, 2, 36, INK, { high: 0 }); words('NO CLOCKS', 0, 54, 13, '#c9a0c0', { high: 0 }); });
        at(1580, 150, () => { cut(box(-70, -60, 140, 70, 2), '#3a2a22', 1.5); words('CASH OUT', 0, -38, 14, GOLD, { high: 0 }); words('tuesday', 0, -16, 12, '#c9b090', { high: 0 }); });
        for (const x of [1140, 1300, 1460]) { cut(box(x - 6, 600, 12, 110, 2), GOLD, .5); cut(oval(x, 596, 12), GOLD, .5); } for (const x of [1140, 1300]) line([[x, 616], [x + 80, 646, x + 160, 616]], '#a8102a', 9);
      },
      front(v) {
        cut(blob([[500, 770], [500, 640], [560, 606], [1040, 606], [1100, 640], [1100, 770]]), '#5a2a10', 3); fill(blob([[524, 770], [524, 648], [574, 622], [1026, 622], [1076, 648], [1076, 770]]), FELT);
        X.globalAlpha = .5; X.beginPath(); X.ellipse(800, 720, 200, 60, 0, PI, TAU); X.strokeStyle = '#bfe8c8'; X.lineWidth = 2; X.stroke(); X.globalAlpha = 1; words('1 Đ PAYS 1 Đ', 800, 700, 16, '#bfe8c8', { high: 0 });
        chips(580, 690, 6, RED); chips(620, 700, 4, '#3f6fe0'); chips(1010, 694, 7, '#16161c'); chips(1050, 704, 3, GOLD);
      },
      light(v) { shade('#e0c0e0', () => { glow(800, 120, 520, '#6a1a4a'); glow(800, 680, 380, '#1a4a2a'); glow(1330, 330, 260, '#4a2a10'); for (let i = 0; i < 4; i++) glow(70 + i * 140, 400, 120, '#5a2a10'); }); },
      sound({ blip }, a, b) { for (let q = a + .7; q < b; q += 2.9) blip(q, 1200 + hash(q) * 600, 1200, .05, .05, 'square'); },
    },
    // Out front, at night. The marquee, the red carpet and a valet who has seen every car and every face
    valet: {
      draw(v) {
        flat('#141a3a', -600, 1240); for (let i = 0; i < 50; i++) { X.globalAlpha = .4 + .4 * sin(v.t * 2 + i); fill(oval(hash(i) * 2400 - 400, hash(i + 40) * 300 - 300, 2), '#fffbe6'); } X.globalAlpha = 1;
        cut(box(260, -100, 1080, 740, 2), '#3a1a3a', 3); for (let i = 0; i < 8; i++) rect(300 + i * 130, 260, 60, 90, (i + Math.floor(v.t)) % 5 ? '#ffd88a' : '#7a5a3a');
        at(800, 140, () => { cut(box(-380, -100, 760, 190, 4), '#1a0a1a', 3); for (let i = 0; i < 40; i++) { const a = i / 40, x = a < .5 ? -370 + a * 2 * 740 : 370 - (a - .5) * 2 * 740, y = a < .5 ? -90 : 80; fill(oval(x, y, 6), (i + Math.floor(v.t * 6)) % 3 ? GOLD : '#6a4a10'); } neon('THE GOLDEN BONE', 0, -30, 50, GOLD, v.t); words('TONIGHT: ONE COIN. ONE FLIP.', 0, 34, 20, PINK, { high: 0 }); });
        zorb(1158, 222, .5); // somebody is on the marquee. He did not pay to get in either
        cut(box(680, 400, 240, 240, 2), '#c9a64a', 2); rect(694, 414, 102, 226, '#ffe8a8'); rect(804, 414, 102, 226, '#ffe8a8'); words('NO DOGS', 800, 450, 14, INK, { high: 0 }); words('(except all dogs)', 800, 470, 10, INK, { high: 0 });
        flat('#8a8a90', 640, 60); flat('#3a3a44', 700, 200); for (let i = 0; i < 12; i++) rect(i * 200 - 640, 790, 100, 8, GOLD); fill(poly([[700, 640], [900, 640], [960, 700], [640, 700]]), '#a8102a');
        for (const x of [120, 1520]) { line([[x, 640], [x + 20, 360]], '#6a4a2a', 18); for (let i = 0; i < 5; i++) at(x + 20, 360, () => cut(blob([[0, 0], [70, -30], [150, 10], [80, -6]]), '#2a7a3a', 1), i * 1.26 + .3); }
        at(1260, 640, () => { cut(box(-60, -120, 120, 120, 2), '#2a2e44', 2); words('VALET', 0, -96, 18, GOLD, { high: 0 }); words('PARKING: 40 Đ', 0, -66, 12, '#fffaf0', { high: 0 }); for (let i = 0; i < 4; i++) { line([[-40 + i * 26, -48], [-40 + i * 26, -34]], '#c9ced9', 2); cut(oval(-40 + i * 26, -28, 5), i === 2 ? YEL : '#8a8a90', 0); } words('(cars are yellow at own risk)', 0, -10, 7, '#8a90c0', { high: 0 }); });
      },
      light(v) { shade('#b0b8f0', () => { glow(800, 520, 420, '#5a3a10'); glow(800, 140, 460, '#4a3a20'); }); },
    },
  },
  props: {
    // The yellow car. ride doge lambo, then glide lambo 900 over 2. prop lambo right 1 faces it the other way, prop lambo doors 1 opens them up
    lambo: { z: 5, seat: { x: 40, y: -76, size: .78 }, draw(p) { lambo(+p.get('right', 0) > .5 ? -1 : 1, clamp(+p.get('doors', 0)), p.t); } },
    // A slot machine on its own: prop slots spin 1, prop slots jackpot 1
    slots: { z: 3, draw(p) { at(0, 720, () => { const j = +p.get('jackpot', 0) > .5; if (j) { X.globalAlpha = .25 + .1 * sin(p.t * 12); fill(oval(0, -220, 200), GOLD); X.globalAlpha = 1; } slot(p.t, +p.get('spin', 0) > .5, j, 1); }); } },
    // prop deed says ONE HOUSE · owner NAME · signed 1 (the second paw)
    deed: { z: 5, draw: deed },
    // A very large coin. prop bigcoin flip 1 turns it over and over; arc and spin do the rest. Look at the other side
    bigcoin: { z: 6, draw(p) { const f = +p.get('flip', 0) > .5, c = f ? cos(p.t * 16) : 1, w = Math.max(.08, abs(c)); at(0, 560, () => { X.globalAlpha = .3; fill(oval(0, 0, 100), GOLD); X.globalAlpha = 1; at(0, 0, () => { cut(oval(0, 0, 70), '#e8b020', 2); cut(oval(0, 0, 56), '#f6c52e', .5); if (w > .3) { words('Đ', 0, 2, 64, '#8a5a00', { high: 0 }); words(c < 0 ? 'ALSO DOGE' : 'DOGE', 0, -40, 11, '#8a5a00', { high: 0 }); } }, 0, 1); }); } },
    // prop odds says NAME +100|NAME -200, a board of your own on legs
    odds: { z: 1, draw(p) { for (const q of [-1, 1]) line([[q * 200, 430], [q * 200, 720]], '#3a3f55', 10); at(0, 300, () => board(String(p.get('says', ODDS)), p.t)); } },
    // An auction that lives on chain: prop auction says WHAT · bid 1 · bids 1
    auction: { z: 1, draw(p) { for (const q of [-1, 1]) line([[q * 160, 440], [q * 160, 720]], '#3a3f55', 10); cut(box(-260, 140, 520, 310, 3), '#10141e', 2.5); rect(-246, 154, 492, 44, '#1a2a4a'); fill(oval(-210, 176, 8), (p.t % 1) < .5 ? RED : '#5a1a1a'); words('L1 AUCTION · LIVE', 10, 176, 24, '#e8ecff', { high: 0 }); const b = +p.get('bid', 1), r = [['LOT', String(p.get('says', 'ONE YELLOW CAR'))], ['HIGH BID', b.toLocaleString('en-US') + ' Đ'], ['BIDS', String(p.get('bids', 1))], ['ENDS IN', '3 BLOCKS']]; r.forEach(([a, c], i) => { words(a, -226, 228 + i * 40, 18, '#8a90c0', { align: 'left', high: 0 }); words(c, 226, 228 + i * 40, 20, i === 1 ? GREEN : '#fffaf0', { align: 'right', high: 0 }); }); words('bids are on chain. no takebacks.', 0, 400, 13, GOLD, { high: 0 }); words('OP_RETURN: much bid', 0, 428, 10, '#5a6a8a', { high: 0 }); } },
    // The ticket that was going to change everything. prop parlayslip lost 1 crosses out the last leg
    parlayslip: { z: 6, draw(p) { const legs = ['DOGS WIN', 'CATS LOSE', 'OVER 2.5 NAPS', 'GOOSE SCORES', 'NO RAIN', 'MOON: UP', 'BULLS +3', 'PUGS ML', 'COIN: HEADS', 'REF SNEEZES', 'BALL IS ROUND', 'GRASS: GREEN', 'FROGS +7', 'BEARS NAP', 'TOBY HODLS', 'NAP AT HALF', 'DOG CATCHES FRISBEE'], lost = +p.get('lost', 0); cut(box(-120, 130, 240, 520, 2), '#fffaf0', 2); words('PARLAY · 17 LEGS', 0, 154, 16, INK, { high: 0 }); legs.forEach((l, i) => { const bad = i >= 17 - lost, y = 182 + i * 24; words(l, -104, y, 11, bad ? RED : INK, { align: 'left', high: 0 }); words(bad ? 'X' : i === 16 ? '...' : '✓', 104, y, 13, bad ? RED : GREEN, { align: 'right', high: 0 }); }); words(lost ? 'PAYS: 0' : 'PAYS: +420,000', 0, 604, 20, lost ? RED : '#2b6ea8', { high: 0 }); words('psst: bet less', 0, 632, 8, '#a8a8a8', { high: 0 }); } },
    // Chips on the floor or a table: prop chipstack much 1
    chipstack: { z: 5, draw(p) { const k = clamp(+p.get('much', .5)); for (let s = 0; s < 4; s++) chips(-60 + s * 40, 716 - (s % 2) * 6, Math.round(3 + k * (8 + s * 3)), [RED, '#3f6fe0', '#16161c', GOLD][s]); } },
  },
  cast: {
    // Deals the cards, flips the coin, has seen everything twice
    dealer: { skin: '#e8d0a8', pale: '#fffaf0', ear: '#c0a070', brow: '#5a4030', big: 1, wear: ['waistcoat', 'bowtie', 'visor'], say: '#c8ffd8', voice: [150, .9, 'calm'] },
    // Takes the bets, never smiles, writes everything down
    bookie: { skin: '#9a8a7a', pale: '#e6ded0', ear: '#7a6a5a', brow: '#3a3028', big: 1.04, wear: ['polo', 'headset', 'pencil'], say: '#ffe0a0', voice: [108, .9, 'gruff'] },
    // Sixteen legs in, always one leg away
    parlay: { skin: '#f0c080', pale: '#fff4e0', ear: '#c89a50', brow: '#7a5a30', big: .98, wear: ['jersey', 'backcap'], say: '#ffd0d0', voice: [215, 1.1, 'wobble'] },
    // The high roller. Fur coat, gold shades, a house he can bet
    vip: { skin: '#e0b870', pale: '#fff2d8', ear: '#b88a40', brow: '#5a3a10', big: 1.12, wear: ['furcoat', 'bling', 'goldshades'], say: '#ffe89a', voice: [122, 1, 'warm'] },
  },
  wear: {
    visor: { head() { at(0, -68, () => { X.globalAlpha = .85; cut(blob([[-70, 10], [-60, -6], [60, -6], [70, 10], [0, 30]]), '#2fa860', .8); X.globalAlpha = 1; rect(-62, -10, 124, 8, '#1a6a3a'); }); } },
    bowtie: { body() { at(0, -98, () => { for (const q of [-1, 1]) cut(poly([[0, 0], [q * 22, -12], [q * 22, 12]]), RED, .4); cut(oval(0, 0, 6), '#a02a2a', .3); }); } },
    waistcoat: { body() { cut(both([[0, -104], [36, -104], [52, -56], [50, -12], [0, -10]]), '#fffaf0', .8); cut(both([[14, -100], [36, -104], [50, -56], [50, -14], [16, -12]]), '#16161c', .6); } },
    headset: { head() { line([[-84, -10], [-80, -92, 0, -94], [80, -92, 84, -10]], '#2a2a30', 6); for (const q of [-1, 1]) cut(oval(q * 84, -6, 12), '#2a2a30', .4); line([[84, 0], [60, 40], [30, 46]], '#2a2a30', 3); cut(oval(28, 46, 6), '#555', 0); } },
    pencil: { head() { at(58, -50, () => { cut(box(-4, -34, 8, 50, 1), GOLD, .3); fill(poly([[-4, 16], [4, 16], [0, 26]]), '#e8c8a0'); }, .5); } },
    polo: { body() { cut(both([[0, -104], [36, -104], [52, -56], [50, -12], [0, -10]]), '#5a6a8a', .8); cut(both([[0, -106], [20, -106], [6, -86]]), '#7a8aaa', .4); } },
    jersey: { body(p) { cut(both([[0, -104], [38, -104], [54, -56], [52, -12], [0, -10]]), RED, .8); line([[-38, -100], [38, -100]], '#fff', 4); read('17', 0, -60, 26, '#fff', p); } },
    backcap: { head() { at(0, -66, () => { cut(blob([[-56, 8], [-52, -30], [0, -44], [52, -30], [56, 8]]), '#3f6fe0', 1); cut(blob([[-40, 0], [-92, -6], [-98, 6], [-44, 10]]), '#2f5fc0', .6); }); } },
    furcoat: { body() { cut(both([[0, -112], [48, -112], [68, -50], [66, -4], [0, -2]]), '#f4efe6', 1.6); for (let i = 0; i < 7; i++) for (const q of [-1, 1]) cut(oval(q * (40 + i * 3), -108 + i * 16, 10), '#ffffff', .3); } },
    bling: { body(p) { line([[-34, -102], [-20, -66, 0, -58], [20, -66, 34, -102]], GOLD, 7); cut(oval(0, -48, 18), GOLD, .6); read('Đ', 0, -47, 22, '#8a5a00', p); } },
    goldshades: { eyes: (p, c, T, turn) => at(turn, -11, () => { cut(poly([[-56, -14], [56, -14], [50, 12], [10, 14], [4, -2], [-4, -2], [-10, 14], [-50, 12]], 4), '#1a1410', .5); line([[-56, -14], [56, -14]], GOLD, 5); }) },
  },
  items: {
    ticket: { draw(p) { at(6, 60, () => { cut(box(-22, -70, 44, 110, 1), '#fffaf0', .6); for (let i = 0; i < 7; i++) line([[-14, -58 + i * 12], [10, -58 + i * 12]], i === 6 ? RED : '#8a8a8a', 2); read('17', 0, 30, 10, RED, p); }, -.2); } },
    chips: { draw() { at(6, 66, () => chips(0, 0, 6, RED)); } },
    keys: { draw(p) { at(6, 60, () => { X.beginPath(); X.ellipse(0, -10, 10, 10, 0, 0, TAU); X.strokeStyle = '#c9ced9'; X.lineWidth = 3; X.stroke(); cut(box(-14, 0, 28, 36, 6), YEL, .6); read('L', 0, 18, 14, INK, p); line([[8, -16], [26, -40]], '#c9ced9', 4); }); } },
    cards: { draw(p) { at(6, 60, () => { for (const q of [-1, 1]) at(q * 10, 0, () => { cut(box(-18, -26, 36, 52, 3), '#fffaf0', .6); read(q < 0 ? 'A' : 'Đ', 0, 0, 18, q < 0 ? INK : RED, p); }, q * .25); }); } },
    wad: { draw(p) { at(6, 60, () => { for (let i = 0; i < 4; i++) at(0, 0, () => { cut(box(-30, -14, 60, 28, 1), '#a8d8a0', .5); read('Đ', 0, 0, 14, '#2a6a3a', p); }, -.4 + i * .25); }); } },
  },
  bits: {
    chips: { z: .9, rate: 10, life: 1.6, vy: -480, g: 900, spread: 380, spin: 4, draw: (k, i) => { cut(oval(0, 0, 16, 16), [RED, '#3f6fe0', '#16161c', GOLD][i % 4], .5); X.beginPath(); X.ellipse(0, 0, 10, 10, 0, 0, TAU); X.strokeStyle = '#fff'; X.lineWidth = 2; X.setLineDash([4, 4]); X.stroke(); X.setLineDash([]); } },
  },
  sounds: {
    vroom(t, { osc, env }) { osc(t, 1.4, [[0, 55], [.45, 150], [.8, 96], [1.4, 50]], 'sawtooth', env(t, [[0, 0], [.08, .22], [1.1, .16], [1.4, 0]])); },
    jackpot(t, { blip }) { for (let i = 0; i < 14; i++) blip(t + i * .08, 900 + (i % 3) * 300, 900 + (i % 3) * 300, .07, .22, 'square'); },
    chips(t, { blip }) { for (let i = 0; i < 5; i++) blip(t + i * .05, 2400 - i * 100, 2000, .03, .2, 'triangle'); },
    flip(t, { blip }) { blip(t, 1800, 2600, .4, .3, 'sine'); blip(t + .05, 3600, 3000, .3, .1, 'sine'); },
  },
  tunes: { vegas: '112 | lead g3 - b3 d4 - b3 a3 - f#3 - a3 - g3 - - - | bass g1 - - - d2 - - - c2 - - - d2 - - - | drum k . s . k k s . k . s . k . s s' },
});
