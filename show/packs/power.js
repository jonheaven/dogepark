// The Power pack for Doge Park: the rooms where somebody decides for everybody. A briefing room, a courtroom, a hearing, the
// central bank, a summit and the trading pit, and the people who never answer the question. Nobody here is anybody real.
const { X, sin, cos, PI, TAU, hash, clamp, blob, both, oval, poly, box, cut, at, line, words, flat, shade, glow, read } = park;
const fill = (shape, colour) => { X.fillStyle = colour; X.fill(shape); };
const rect = (x, y, w, h, colour) => { X.fillStyle = colour; X.fillRect(x, y, w, h); };
const INK = '#26222e', GREEN = '#35c56b', RED = '#e5484d', GOLD = '#ffd23f', WOOD = '#7a4a2c', DARK = '#5a3420';
const floor = (c, d) => { flat(c, 640, 900); for (let i = 0; i < 5; i++) line([[-700, 672 + i * i * 14 + i * 22], [2300, 672 + i * i * 14 + i * 22]], d, 4); };
const zorb = (x, y, s = 1) => at(x, y, () => { for (const q of [-1, 1]) line([[q * 6, -12], [q * 10, -24]], '#4f9e4b', 2); cut(oval(0, 0, 13, 12), '#7fce6a', .3); for (const q of [-1, 1]) cut(oval(q * 5, -2, 3), INK, 0); }, 0, s);
// The seal of the Republic of Doge Park. The motto is real, nobody has read it
const seal = (x, y, r = 80) => at(x, y, () => { cut(oval(0, 0, r), GOLD, 1.5); cut(oval(0, 0, r * .8), '#1f3a7a', .5); words('Ð', 0, 4, r * .9, GOLD, { high: 0 }); words('MUCH ORDER', 0, r * .58, r * .16, '#fff', { high: 0 }); }, 0, 1);
const flag = (x, y, c = ['#e5484d', '#fff', '#1f3a7a'], t = 0) => { line([[x, y], [x, y + 420]], '#c9a64a', 6); for (let i = 0; i < 3; i++) fill(blob([[x, y + 10 + i * 34], [x + 70, y + 4 + i * 34 + sin(t * 2 + i) * 6], [x + 140, y + 10 + i * 34], [x + 140, y + 44 + i * 34], [x + 70, y + 38 + i * 34 + sin(t * 2 + i) * 6], [x, y + 44 + i * 34]], 1), c[i]); cut(oval(x, y - 6, 9), GOLD, .3); };
const curtain = (c, d) => { flat(c, -600, 1240); for (let i = -8; i < 26; i++) line([[i * 100, -600], [i * 100 + sin(i) * 10, 640]], d, 18); };
const podium = (x, top, text = 'Ð') => { cut(poly([[x - 120, top], [x + 120, top], [x + 100, 740], [x - 100, 740]], 3), WOOD, 3); rect(x - 124, top - 8, 248, 18, DARK); seal(x, top + 90, 52); for (const q of [-1, 1]) { line([[x + q * 30, top - 4], [x + q * 46, top - 70]], '#3a3f55', 5); cut(oval(x + q * 48, top - 80, 8, 12), '#2b2b33', .4); } };
const nameplate = (x, y, text) => { cut(poly([[x - 70, y], [x + 70, y], [x + 64, y - 30], [x - 64, y - 30]], 1), '#fffaf0', .6); words(text, x, y - 15, 16, INK, { high: 0 }); };

park.add({
  name: 'power', by: 'doginals.lol',
  scenes: {
    // The briefing room. Somebody at desk takes no questions, then takes one by mistake
    podium: {
      desk: { x: 800, y: 0, size: 1 },
      draw(v) {
        curtain('#1f3a7a', '#18306a'); floor('#3a2a2a', '#4a3434'); seal(800, 170, 110);
        flag(260, 120, undefined, v.t); flag(1200, 120, undefined, v.t + 1);
        words('PRESS ROOM', 800, 320, 30, '#c9d6ff', { high: 0 }); words('questions: 0 / answers: 0', 1500, 610, 12, '#8fa0d0', { align: 'right', high: 0 });
        cut(box(1460, 380, 60, 40, 1), RED, .5); words('DO NOT', 1490, 394, 9, '#fff', { high: 0 }); words('PRESS', 1490, 408, 9, '#fff', { high: 0 }); // the press room has one button
      },
      front() { podium(800, 560); },
    },
    // The court. The judge at desk sits up high, everybody else stands and sweats
    court: {
      desk: { x: 800, y: -170, size: 1 },
      draw(v) {
        flat('#c9a77c', -600, 1240); for (let i = -6; i < 20; i++) rect(i * 120 - 60, -600, 8, 1240, '#b8956a'); floor('#6b4a30', '#7a573a'); seal(800, 120, 90);
        for (const x of [120, 1480]) { cut(box(x - 26, 80, 52, 560, 2), '#eadcc4', 2); rect(x - 40, 70, 80, 20, '#d8c8aa'); rect(x - 40, 630, 80, 20, '#d8c8aa'); }
        cut(box(1300, 470, 120, 170, 2), WOOD, 2); words('WITNESS', 1360, 500, 18, '#fff', { high: 0 });
        words('IN Ð WE TRUST', 800, 240, 26, DARK, { high: 0 }); words('exhibit A: a screenshot', 220, 610, 11, '#8a6a48', { high: 0 }); zorb(1440, 96, .5);
      },
      front(v) { cut(box(420, 440, 760, 330, 3), WOOD, 3); rect(420, 440, 760, 22, DARK); nameplate(800, 520, 'THE HONOURABLE'); for (let i = 0; i < 6; i++) rect(450 + i * 124, 560, 90, 170, '#6e4228'); },
    },
    // The hearing. A row of senators who never used it, asking someone who invented it. The witness sits at the right
    hearing: {
      desk: { x: 600, y: -150, size: .9 },
      draw(v) {
        flat('#e8dcc2', -600, 1240); for (let i = -4; i < 18; i++) cut(box(i * 160 - 40, 40, 120, 300, 2), '#d8caa8', 1); floor('#5a2a2a', '#6a3434'); seal(600, 110, 80);
        flag(80, 80, undefined, v.t); words('CAN YOU EXPLAIN THE INTERNET', 600, 236, 20, '#8a7050', { high: 0 }); words('(in one word)', 600, 262, 14, '#a8906a', { high: 0 });
        cut(box(1460, 140, 100, 70, 1), '#fffaf0', .5); words('BREAK', 1510, 162, 14, INK, { high: 0 }); words('in 4 hrs', 1510, 186, 12, RED, { high: 0 });
      },
      front(v) {
        cut(box(60, 420, 1080, 160, 3), WOOD, 3); rect(60, 420, 1080, 16, DARK); for (const [x, t] of [[200, 'SEN. FLOOF'], [420, 'SEN. GARY?'], [600, 'CHAIR'], [780, 'SEN. ASLEEP'], [1000, 'SEN. NOBODY']]) nameplate(x, 460, t);
        cut(box(1200, 600, 360, 150, 3), '#6e4228', 3); rect(1200, 600, 360, 14, DARK); nameplate(1380, 650, 'WITNESS'); for (const q of [1300, 1460]) { line([[q, 600], [q + 10, 540]], '#3a3f55', 5); cut(oval(q + 12, 530, 8, 12), '#2b2b33', .4); }
        X.globalAlpha = .9; at(1180, 594, () => { cut(box(-30, -40, 60, 40, 1), '#fffaf0', .3); words('glass', 0, -20, 11, '#8ab4d8', { high: 0 }); }); X.globalAlpha = 1; // of water, untouched for four hours
      },
    },
    // The central bank. Marble, a dial and a machine that goes brrr. fed night is after hours
    fed: {
      desk: { x: 800, y: 0, size: 1 },
      draw(v) {
        flat('#ece6dc', -600, 1240); floor('#b8b0a0', '#a8a090');
        for (const x of [100, 340, 1260, 1500]) { cut(box(x - 40, 60, 80, 580, 1), '#f8f4ec', 2); for (let i = -2; i < 3; i++) rect(x + i * 14 - 2, 80, 4, 540, '#e0d8c8'); rect(x - 56, 44, 112, 26, '#e0d8c8'); }
        cut(box(560, 70, 480, 300, 4), '#2a3a2e', 3); rect(576, 86, 448, 268, '#e8f0e0'); words('THE RATE', 800, 120, 30, INK, { high: 0 });
        const k = clamp(.5 + sin(v.t * .4) * .3); at(800, 300, () => { X.beginPath(); X.arc(0, 0, 140, PI, 0); X.strokeStyle = '#c9d6c0'; X.lineWidth = 26; X.stroke(); X.beginPath(); X.arc(0, 0, 140, PI, PI + k * PI); X.strokeStyle = k > .6 ? RED : GREEN; X.stroke(); line([[0, 0], [cos(PI + k * PI) * 120, sin(PI + k * PI) * 120]], INK, 8); cut(oval(0, 0, 14), INK, .5); });
        words('vibes-based since forever', 800, 346, 12, '#7a8a70', { high: 0 });
      },
      front() { cut(box(380, 600, 840, 170, 3), '#3a2a22', 3); rect(380, 600, 840, 14, '#5a4232'); words('THE BOARD', 800, 660, 30, GOLD, { high: 0 }); },
      light(v) { if (v.has('night')) shade('#c8c8e6', () => glow(800, 300, 600, '#20304a')); },
    },
    // The summit: every flag, one photo, no plan. Speech at desk
    summit: {
      desk: { x: 800, y: 0, size: 1 },
      draw(v) {
        flat('#14203a', -600, 1240); floor('#22304e', '#2a3a5e'); cut(box(300, 60, 1000, 340, 4), '#0a1020', 3); rect(316, 76, 968, 308, '#2b4a8a');
        at(800, 220, () => { cut(oval(0, 0, 110), '#4f9ed8', 1); for (const [x, y, a] of [[-40, -30, 40], [30, 20, 50], [50, -50, 20]]) fill(oval(x, y, a, a * .6), '#7cc56f'); });
        words('WORLD SUMMIT', 800, 110, 40, '#fff', { edge: 7 }); words('on solving everything (again)', 800, 360, 20, '#c9d6ff', { high: 0 });
        const C = [['#e5484d', '#fff', '#1f3a7a'], [GREEN, '#fff', GOLD], ['#222', RED, GOLD], ['#1f3a7a', GOLD, '#1f3a7a'], ['#fff', RED, '#fff'], ['#7fce6a', '#7fce6a', '#7fce6a']];
        for (let i = 0; i < 6; i++) flag(i < 3 ? 40 + i * 90 : 1340 + (i - 3) * 90, 150, C[i], v.t + i); // the last flag is Mars. Nobody invited Mars
      },
      front() { podium(800, 560); },
    },
    // The pit: everybody shouting numbers at a wall of numbers
    pit: {
      draw(v) {
        flat('#1a1f2a', -600, 1240); floor('#2a2f3a', '#343a48');
        for (let i = 0; i < 4; i++) { const x = 100 + i * 370; cut(box(x, 60, 330, 220, 3), '#0a0c12', 2); for (let r = 0; r < 6; r++) { const up = hash(i * 9 + r + Math.floor(v.t * 1.5)) > .45; words(['DOGE', 'BONE', 'MUCH', 'WOW', 'RENT', 'HOPE'][(r + i) % 6], x + 20, 90 + r * 32, 20, '#c9d6ff', { align: 'left', high: 0 }); words((up ? '▲ ' : '▼ ') + (hash(i + r * 3 + Math.floor(v.t)) * 9).toFixed(2), x + 310, 90 + r * 32, 20, up ? GREEN : RED, { align: 'right', high: 0 }); } }
        rect(-700, 300, 3000, 46, '#0a0c12'); const msg = 'MARKETS CLOSE MIXED  •  ANALYSTS BLAME THE MOON  •  BONE FUTURES HALTED  •  A DOG BOUGHT THE TOP  •  '; for (let x = -((v.t * 140) % 1800) - 700; x < 2300; x += 1800) words(msg, x, 324, 24, GOLD, { align: 'left', high: 0 });
        cut(oval(1480, 440, 50), GOLD, 1.5); line([[1480, 390], [1480, 360]], '#c9a64a', 6); words('ring me', 1480, 520, 14, '#8a8aa0', { high: 0 });
      },
    },
  },
  props: {
    // prop gavel at 900, then prop gavel hit 1 over .1 to bang it. Order in the court
    gavel: { z: 3, draw(p) { const h = +p.get('hit', 0); cut(box(-60, 650, 120, 30, 2), WOOD, 1); at(-10, 600, () => { line([[0, 0], [90, -40]], DARK, 10); cut(box(-50, -26, 70, 44, 3), '#8a5a34', 1); }, -.6 + (1 - h) * .6); } },
    // The phone that only rings for the end of the world. prop redphone ring 1
    redphone: { z: 3, draw(p) { const r = +p.get('ring', 0) ? sin(p.t * 50) * .08 : 0; at(0, 660, () => { cut(box(-60, -20, 120, 60, 3), '#c02a2a', 1.5); cut(blob([[-70, -30], [-50, -56], [50, -56], [70, -30], [40, -24], [-40, -24]]), '#e5484d', 1); for (let i = 0; i < 9; i++) cut(oval(-30 + (i % 3) * 30, -2 + Math.floor(i / 3) * 12, 4), '#fff', 0); }, r); } },
    // It goes brrr. prop printer brrr 1 sends bills out of the top
    printer: { z: 2.5, draw(p) { const on = +p.get('brrr', 0); at(on ? sin(p.t * 60) * 3 : 0, 0, () => { cut(box(-130, 480, 260, 240, 4), '#5d667a', 3); rect(-110, 500, 220, 40, '#2a2f3a'); words('BRRR', 0, 520, 26, on ? GREEN : '#556', { high: 0 }); cut(box(-90, 560, 180, 20, 1), '#1a1f2a', .5); words('MONEY PRINTER', 0, 640, 18, '#c9d6ff', { high: 0 }); words('(do not unplug)', 0, 670, 12, '#8a92a8', { high: 0 }); if (on) for (let i = 0; i < 8; i++) { const k = (p.t * 1.2 + i / 8) % 1; at(-60 + hash(i) * 120 + sin(k * 8 + i) * 30, 470 - k * 520, () => { cut(box(-30, -14, 60, 28, 1), '#a8d8a0', .6); words('Ð', 0, 0, 16, '#2a6a3a', { high: 0 }); }, sin(k * 9 + i)); } }); } },
    // prop rugpull at 1200, prop rugpull pulled 1 over .3. Every launch has one, somewhere
    rugpull: { z: 3, draw(p) { const k = clamp(+p.get('pulled', 0)); cut(box(-70, 600, 140, 120, 3), '#3a3f55', 2); words('RUG', 0, 640, 30, GOLD, { high: 0 }); words('PULL', 0, 680, 30, GOLD, { high: 0 }); at(0, 600, () => { line([[0, 0], [0, -160]], '#c9ced9', 12); cut(oval(0, -170, 26), RED, 1); }, -.9 + k * 1.8); words(k > .5 ? 'oops' : 'do not', 0, 740, 12, '#8a92a8', { high: 0 }); } },
    // prop subpoena says YOU. The paper nobody wants to get, very large
    subpoena: { z: 6, draw(p) { cut(box(-200, 120, 400, 520, 2), '#fffaf0', 4); words('SUBPOENA', 0, 190, 44, INK, { high: 0 }); line([[-150, 226], [150, 226]], INK, 4); words(p.get('says', 'YOU'), 0, 330, 60, RED, { high: 0 }); for (let i = 0; i < 5; i++) rect(-150, 400 + i * 30, 300 - hash(i) * 120, 8, '#c9ccd6'); seal(120, 570, 40); words('page 1 of 4,000', -80, 600, 14, '#a5a8b3', { high: 0 }); } },
    // prop briefcase opens 1 shows what is inside. Nothing good
    briefcase: { z: 3, draw(p) { const o = clamp(+p.get('open', 0)); cut(box(-80, 620, 160, 100, 3), '#3a2a22', 2); line([[-30, 620], [-30, 600], [30, 600], [30, 620]], '#2a1a12', 8); if (o > .1) { cut(box(-76, 620 - 90 * o, 152, 90 * o, 2), '#4a3a32', 1); for (let i = 0; i < 3; i++) cut(box(-60 + i * 42, 600 - 60 * o, 36, 20, 1), '#a8d8a0', .5); } } },
    // prop nameplate says SEN. FLOOF, for anyone at a desk
    nameplate: { z: 4.5, draw(p) { nameplate(0, 700, p.get('says', 'SOMEBODY')); } },
  },
  cast: {
    // Has been in office since the fax. Asks what a wallet is, twice
    senator: { skin: '#d8c8b0', pale: '#fffaf0', ear: '#b0a088', brow: '#ffffff', big: 1.04, wear: ['pinstripe', 'flagpin', 'silver'], say: '#ffe0b0', voice: [110, .9, 'old'] },
    // Order. Mostly
    judge: { skin: '#8a6a50', pale: '#e8d8c0', ear: '#6a4a30', brow: '#e8e0d8', big: 1.05, wear: ['robe', 'specs'], say: '#e0d0ff', voice: [100, .9, 'warm'] },
    // Controls the money, cannot control his face
    banker: { skin: '#c8b8a0', pale: '#f6f0e6', ear: '#a89880', brow: '#8a8070', big: 1, wear: ['pinstripe', 'specs'], say: '#c9f0c0', voice: [120, .8, 'calm'] },
    // Said "we are a family" while doing the layoffs
    ceo: { skin: '#e0c090', pale: '#fff6e0', ear: '#b89860', brow: '#6a5030', big: .98, wear: ['turtleneck'], say: '#dff0ff', voice: [150, .85, 'person'] },
    // Moves the market by sneezing. Has never sneezed
    whale: { skin: '#7a8aa8', pale: '#dfe6f2', ear: '#5a6a88', brow: '#ffffff', big: 1.3, wear: ['topper', 'monocle', 'pinstripe'], say: '#a8d8ff', voice: [88, .9, 'gruff'] },
    // Confirms nothing. Denies everything else
    general: { skin: '#a89060', pale: '#f0e6c8', ear: '#887040', brow: '#5a4a30', big: 1.08, wear: ['medals', 'beret'], say: '#d8ffb0', voice: [96, .95, 'gruff'] },
  },
  wear: {
    pinstripe: { body() { cut(both([[0, -104], [36, -104], [52, -56], [50, -12], [0, -10]]), '#2a2e3a', .8); for (let i = -2; i < 3; i++) if (i) line([[i * 16, -100], [i * 18, -14]], '#4a5060', 2); cut(both([[0, -104], [14, -104], [0, -62]]), '#fffaf0', .4); cut(poly([[-6, -100], [6, -100], [8, -66], [0, -58], [-8, -66]]), '#1f3a7a', .4); } },
    flagpin: { body() { at(-30, -84, () => { rect(-7, -5, 14, 10, '#1f3a7a'); rect(-7, -1, 14, 3, RED); }); } },
    silver: { head() { at(0, -66, () => cut(blob([[-70, 14], [-56, -16], [0, -26], [56, -16], [70, 14], [0, 0]]), '#e8e8f0', .6)); } },
    robe: { body() { cut(both([[0, -106], [44, -104], [62, -40], [66, 0], [0, 4]]), '#1a1a22', .8); cut(both([[0, -106], [12, -104], [0, -86]]), '#fffaf0', .3); } },
    specs: { eyes: (p, c, T, turn) => at(turn, -11, () => { for (const q of [-1, 1]) { X.beginPath(); X.ellipse(q * 30, 0, 22, 18, 0, 0, TAU); X.strokeStyle = '#3a2a22'; X.lineWidth = 4; X.stroke(); } line([[-8, 0], [8, 0]], '#3a2a22', 4); }) },
    turtleneck: { body() { cut(both([[0, -110], [24, -110], [40, -100], [50, -54], [48, -12], [0, -10]]), '#16161c', .8); line([[-24, -100], [24, -100]], '#2a2a32', 6); } },
    topper: { head() { at(6, -66, () => { cut(oval(0, 0, 70, 13), '#16161c', 1); cut(box(-44, -86, 88, 86), '#16161c', 1); rect(-43, -24, 86, 12, '#8a2a3a'); }, .08); } },
    monocle: { eyes: (p, c, T, turn) => at(turn + 30, -11, () => { X.beginPath(); X.ellipse(0, 0, 22, 22, 0, 0, TAU); X.strokeStyle = GOLD; X.lineWidth = 4; X.stroke(); line([[18, 14], [26, 60, 10, 100]], GOLD, 2); }) },
    medals: { body(p) { cut(both([[0, -104], [36, -104], [52, -56], [50, -12], [0, -10]]), '#4a5a34', .8); for (let i = 0; i < 4; i++) at(-34 + (i % 2) * 14, -88 + Math.floor(i / 2) * 18, () => { rect(-5, -6, 10, 6, [RED, GOLD, '#1f3a7a', GREEN][i]); cut(oval(0, 6, 5), GOLD, .2); }); read('?', 26, -70, 12, GOLD, p); } },
    beret: { head() { at(-10, -76, () => { cut(blob([[-70, 10], [-60, -20], [10, -30], [70, -6], [60, 14]]), '#3a4a2a', 1); cut(oval(-40, -2, 8), GOLD, .2); }, -.15); } },
  },
  items: {
    gavel: { draw() { at(6, 60, () => { line([[0, -10], [0, 50]], DARK, 7); cut(box(-24, -30, 48, 26, 2), '#8a5a34', .6); }, PI); } },
    document: { draw(p) { at(6, 64, () => { cut(box(-22, -30, 44, 58, 1), '#fffaf0', .6); for (let i = 0; i < 4; i++) rect(-14, -20 + i * 12, 28, 4, '#c9ccd6'); }); } },
    cash: { draw(p) { at(6, 64, () => { for (let i = 0; i < 3; i++) cut(box(-26, -10 - i * 6, 52, 22, 1), '#a8d8a0', .5); read('Ð', 0, -10, 14, '#2a6a3a', p); }); } },
  },
  sounds: {
    gavel(t, { blip, puff }) { for (let i = 0; i < 3; i++) { blip(t + i * .22, 380, 120, .09, .6, 'square'); puff(t + i * .22, .05, 2000, 400, 1, .5); } },
    brrr(t, { blip }) { for (let i = 0; i < 12; i++) blip(t + i * .06, 90, 70, .05, .3, 'sawtooth'); },
  },
  tunes: { anthem: '84 | lead c4 - - e4 g4 - - - c5 - b4 - a4 - g4 - - - | keys c3+e3+g3 - - - - - - - f3+a3+c4 - - - g3+b3+d4 - - - | bass c2 - - - c2 - - - f2 - - - g2 - - - | drum k . . . s . . . k . k . s . . .' },
});
