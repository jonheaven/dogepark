// The places. Everything is drawn in stage units: 1600 by 900, feet at 720, with spare paper all round for tall and wide screens.
import { X, S, sin, cos, min, max, abs, PI, TAU, floor, hash, blob, both, oval, poly, box, cut, at, line, words } from './paper.js';
import { clamp, ease, mix, MOODS } from './story.js';
import { doll, stranger, who } from './cast.js';
import { add } from './kit.js';

const L = -700, W = 3000, GREEN = '#35c56b', RED = '#e5484d';
export const flat = (colour, y, h, x = L, w = W) => { X.fillStyle = colour; X.fillRect(x, y, w, h); };
const COL = ['#ff5a5f', '#ffd23f', '#3ec6ff', '#7be07b', '#ff8ad4', '#b58cff'];
export const cloud = (x, y, s) => at(x, y, () => cut(blob([[-90, 20], [-80, -18], [-40, -22], [-20, -56], [30, -52], [46, -22], [86, -20], [92, 20]]), '#ffffff', 1.2), 0, s);
export const tree = (x, y, s) => at(x, y, () => { cut(box(-14, -80, 28, 84), '#8a5a3c'); cut(blob([[-80, -80], [-90, -140], [-50, -200], [10, -215], [70, -185], [90, -120], [60, -74]]), '#4f9e4b', 1.5); X.fillStyle = '#6cb95c'; X.fill(blob([[-50, -130], [-20, -185], [30, -180], [20, -140]])); }, 0, s);
export const bunting = (y, t) => { for (let i = -4; i < 18; i++) { const x = i * 110, dip = (k) => y + sin((k % 440 + 440) % 440 / 440 * PI) * 60; line([[x, dip(x)], [x + 110, dip(x + 110)]], '#6b4a5a', 4); for (const q of [20, 72]) at(x + q, dip(x + q), () => cut(poly([[-20, 0], [20, 0], [0, 44]]), COL[(i * 2 + (q > 50) + 60) % 6], .8), sin(t * 3 + i) * .12); } };
export const balloon = (x, y, i, t) => at(x + sin(t * .9 + i) * 14, y + sin(t * 1.3 + i * 2) * 16, () => { line([[0, 40], [8, 100, 0, 170]], '#ffffffaa', 3); cut(both([[0, -52], [34, -40], [42, 0], [16, 38], [0, 44]]), COL[i % 6], 1.4); X.fillStyle = '#ffffff66'; X.fill(oval(-16, -22, 7, 11)); });
export const confetti = (t, n = 70) => { for (let i = 0; i < n; i++) { const y = (hash(i) * 1200 + t * (120 + hash(i + 9) * 130)) % 1200 - 200; at(hash(i + 3) * 1900 - 150 + sin(t * 2 + i) * 24, y, () => { X.fillStyle = COL[i % 6]; X.fillRect(-9, -5, 18, 10); }, t * 3 + i, 1, sin(t * 7 + i)); } };

// The candle. It is one green piece of paper, much taller than it should be.
export function candle(x, base, high, wide, t, since = 9) {
  if (high < 3) return;
  const top = base - high; line([[x, top + 8], [x, top - 95]], '#23964e', wide * .09);
  cut(poly([[x - wide / 2, base], [x - wide / 2, top], [x + wide / 2, top], [x + wide / 2, base]].map((p) => p.map(Math.round)), 0), GREEN, 2.5);
  X.fillStyle = '#7ff0a4'; X.fillRect(x - wide * .38, top + 14, wide * .14, high - 14); X.fillStyle = '#ffffff26'; for (let i = 0; i < high / 120; i++) X.fillRect(x - wide / 2, base - ((i * 120 + t * 260) % high), wide, 20);
}

function room(s, st, t) {
  const night = s.flags.includes('night'), on = (n) => st.at('#' + n, t), px = (n) => st.at('#' + n + '.x', t), god = st.at('god', t);
  flat('#e9b872', -600, 1240); X.fillStyle = '#e2ab61'; for (let x = L; x < 2300; x += 120) X.fillRect(x, -600, 56, 1240);
  flat('#a86b45', 640, 900); for (let i = 0; i < 7; i++) line([[L, 664 + i * i * 9 + i * 20], [2300, 664 + i * i * 9 + i * 20]], '#955b38', 4); cut(box(L, 622, W, 24, 2), '#f6e2bd', 1);
  // Window
  cut(box(786, 138, 248, 268), '#fff4dc', 2); X.save(); X.beginPath(); X.rect(802, 154, 216, 236); X.clip();
  X.fillStyle = night ? '#28305e' : '#8fd6f5'; X.fillRect(800, 150, 220, 240);
  if (night) { cut(oval(960, 212, 27), '#f8efc4', 1); if (s.flags.includes('rain')) for (let i = 0; i < 26; i++) { const y = 150 + (hash(i) * 260 + t * 640) % 260, x = 800 + hash(i + 7) * 230; line([[x, y], [x - 7, y + 28]], '#a9c4f5aa', 3); } else for (let i = 0; i < 9; i++) { X.fillStyle = '#fff'; X.fillRect(806 + hash(i) * 200, 160 + hash(i + 5) * 150, 4, 4); } } else { cut(oval(850, 205, 30), '#ffe06b', 1); cut(blob([[790, 400], [800, 340], [880, 322], [960, 350], [1030, 330], [1030, 400]]), '#6cb95c', 1); }
  X.restore(); cut(box(904, 150, 12, 244, 1), '#fff4dc', .5); cut(box(798, 264, 224, 12, 1), '#fff4dc', .5); cut(box(774, 400, 272, 20), '#fff4dc', 1);
  // Things on the wall, for old shibes
  at(300, 268, () => { cut(box(-86, -118, 172, 236), '#2b3c78', 1.4); cut(oval(0, -28, 46), '#f2ebc9', 1); X.fillStyle = '#ddd3a6'; X.fill(oval(-14, -38, 10)); X.fill(oval(16, -14, 8)); words('SOON', 0, 72, 48, '#ffd75e', { high: .6 }); }, -.03);
  at(642, 236, () => { cut(box(-48, -58, 96, 120), '#fffaf0', 1.2); X.fillStyle = '#d8433f'; X.fillRect(-46, -56, 92, 30); words('DEC 2013', 0, -40, 17, '#fff', { high: 0 }); words('6', 0, 18, 62, '#33222b', { high: 0 }); }, .03);
  cut(box(1150, 332, 270, 18), '#8a5a3c', 1.8);
  at(1206, 306, () => { cut(oval(0, 0, 26, 25), '#6fae3c', 1); X.fillStyle = '#98cf5e'; X.fill(oval(-8, -8, 7, 5)); cut(poly([[-9, -20], [0, -27], [9, -20], [5, -14], [-5, -14]]), '#3f7d2e', .4); });
  at(1290, 305, () => { cut(box(-30, -34, 60, 60), '#7b4a2d', 1); X.fillStyle = '#cfeaf7'; X.fillRect(-23, -27, 46, 46); X.fillStyle = '#1f9d4d'; X.fill(blob([[-20, 8], [-12, -4], [14, -2], [21, 8]])); X.fillStyle = '#ffd23f'; X.fillRect(-15, 1, 28, 4); for (const x of [-8, 1, 10]) { X.fillStyle = '#33222b'; X.beginPath(); X.arc(x, -7, 4.5, 0, TAU); X.fill(); } });
  at(1378, 316, () => dogecar(0), 0, .2);
  // Door
  cut(box(1500, 268, 178, 372), '#fff4dc', 1); cut(box(1516, 284, 146, 356), '#7d4b34', 1); for (const y of [304, 474]) { X.fillStyle = '#6b3d29'; X.fillRect(1536, y, 106, 140); } cut(oval(1534, 474, 9), '#f6c52e', .5);
  // Where the candle went
  if (god > 60) { X.fillStyle = night ? '#28305e' : '#8fd6f5'; cut(poly([[418, -560], [440, 40], [490, 96], [530, 62], [574, 118], [622, 58], [668, 84], [700, -560]], 0), night ? '#28305e' : '#bfeaff', 0); if (night) for (let i = 0; i < 7; i++) { X.fillStyle = '#fff'; X.fillRect(470 + hash(i) * 180, -200 + hash(i + 4) * 260, 5, 5); } line([[440, 40], [410, 110], [428, 160]], '#7a4f35', 4); line([[668, 84], [704, 140], [690, 186]], '#7a4f35', 4); if (on('desk')) candle(560, 640, 1300, 96, t); }
  cut(blob([[180, 800], [420, 752], [900, 748], [1290, 770], [1380, 812], [1120, 860], [520, 866], [210, 842]]), '#c4574f', .6); X.fillStyle = '#e8a34f'; X.fill(blob([[270, 802], [460, 770], [900, 766], [1220, 784], [1290, 812], [1090, 842], [540, 846], [290, 828]])); X.fillStyle = '#c4574f'; X.fill(blob([[330, 804], [500, 782], [900, 778], [1150, 794], [1200, 812], [1060, 830], [560, 834], [350, 820]]));
}
function couch(x) {
  at(x, 0, () => {
    cut(both([[0, 462], [120, 460], [176, 480], [182, 560], [176, 690], [0, 696]]), '#c7a07f', 2.5); X.fillStyle = '#b48a68'; for (let i = 0; i < 24; i++) X.fill(oval(-150 + i % 8 * 43 + (floor(i / 8) % 2) * 18, 500 + floor(i / 8) * 40, 5, 4)); line([[0, 480], [0, 610]], '#a87e5d', 4);
    for (const q of [-1, 1]) cut(box(q * 150 - 12, 700, 24, 40), '#6b432c', 1); cut(both([[0, 604], [150, 606], [160, 640], [156, 716], [0, 720]]), '#d8b494', 1.6); line([[-150, 660], [150, 660]], '#b48a68', 4);
    for (const q of [-1, 1]) cut(blob([[q * 150, 560], [q * 178, 540], [q * 214, 552], [q * 218, 620], [q * 210, 720], [q * 152, 722]]), '#c7a07f', 2);
  });
}
function desk(x, t, up) {
  at(x, 0, () => {
    for (const q of [-1, 1]) cut(box(q * 168 - 15, 670, 30, 128), '#6b432c', 1.5); cut(poly([[-190, 616], [190, 616], [214, 676], [-214, 676]]), '#a8683f', 2); cut(box(-214, 676, 428, 30), '#8a5232', 1);
    cut(poly([[-66, 598], [66, 598], [72, 664], [-72, 664]]), '#3a3f55', 1.4); at(0, 632, () => { X.fillStyle = up ? '#9dffc0' : '#ffd75e'; X.beginPath(); X.arc(0, 0, 17, 0, TAU); X.fill(); words('Ð', 0, 2, 25, '#3a3f55', { high: 0 }); });
    at(-138, 630, () => { cut(box(-20, -26, 40, 50), '#fff', 1); line([[-20, -12], [-42, -8, -38, 10], [-20, 12]], '#fff', 7); words('hodl', 0, 0, 16, '#d8433f', { high: 0 }); }); at(140, 636, () => { cut(poly([[-46, -14], [40, -22], [48, 18], [-40, 26]]), '#ffe66b', .6); words('password:', 0, -8, 15, '#33222b', { high: 0, turn: -.09 }); words('wow', 3, 10, 19, '#d8433f', { high: 0, turn: -.09 }); });
  });
}
// No. 98, the car the shibes paid for
function dogecar(spin) {
  cut(blob([[-210, 30], [-206, -22], [-140, -44], [-92, -92], [54, -96], [116, -48], [196, -40], [208, 30]]), '#ffffff', 2); X.fillStyle = '#d9b04c'; X.fill(blob([[-206, 26], [-200, -10], [0, 4], [204, -14], [206, 28]])); X.fillStyle = '#2b3548'; X.fill(poly([[-122, -46], [-82, -82], [-20, -84], [-20, -46]])); X.fill(poly([[-8, -46], [-8, -84], [48, -84], [88, -46]]));
  words('98', 34, -10, 50, '#23232e', { high: 0 }); at(-140, -14, () => { X.scale(.38, .38); X.fillStyle = '#e2a552'; X.fill(oval(0, 0, 72, 60)); X.fillStyle = '#fff1d8'; X.fill(oval(0, 22, 44, 34)); X.fillStyle = '#23232e'; for (const q of [-26, 26]) X.fill(oval(q, -12, 9)); X.fill(oval(0, 10, 10, 7)); });
  words('MOONROCKET', 60, -106 + 128, 21, '#fff', { high: 0 }); for (const q of [-128, 128]) at(q, 32, () => { cut(oval(0, 0, 38), '#23232e', 1); X.fillStyle = '#c9ccd6'; X.fill(oval(0, 0, 18)); X.fillStyle = '#23232e'; X.fillRect(-15, -3, 30, 6); }, spin);
}

function street(s, st, t) {
  const g = st.last('god', t), god = st.at('god', t), age = g && g.dur ? t - g.t : 9, broke = god > 40, open = clamp((god - 40) / 250), party = s.flags.includes('party');
  flat(party ? '#ffc98a' : '#a8def2', -600, 1300); cloud(260 + t * 6, 130, 1.1); cloud(1180 + t * 4, 210, .8); cloud(1500 + t * 5, 60, 1.3);
  cut(blob([[L, 700], [-300, 520], [100, 470], [480, 520], [900, 450], [1300, 520], [1700, 460], [2200, 560], [2300, 700]]), '#8fcf83', 1);
  for (const [x, c, r] of [[-150, '#e88f7a', '#8c4a4a'], [1160, '#7fb6d8', '#40608c'], [1520, '#f0c96a', '#96603a']]) { cut(box(x - 130, 420, 260, 250), c, 2); cut(poly([[x - 165, 430], [x, 290], [x + 165, 430]]), r, 2); for (const q of [-62, 62]) { cut(box(x + q - 32, 470, 64, 70), '#fff4dc', .8); X.fillStyle = '#46618a'; X.fillRect(x + q - 24, 478, 48, 54); } }
  if (broke) { X.fillStyle = '#c9ffd9'; X.globalAlpha = .5; for (let i = 0; i < 12; i++) at(560, 300, () => X.fill(poly([[-16, 0], [16, 0], [120, -1700], [-120, -1700]], 0)), i / 12 * TAU + t * .12); X.globalAlpha = 1; candle(560, 460, god, 150, t); }
  // Doge's house, number 371337
  cut(poly([[330, 404], [560, 210], [790, 404]]), '#d98f55', 0);
  if (broke) { X.fillStyle = GREEN; X.fillRect(485, 180, 150, 270); }
  cut(box(330, 398, 460, 272), '#f2d49b', 2.5);
  for (const q of [-1, 1]) at(560 + q * 262, 418, () => cut(poly([[0, 14], [q * -262, -224], [q * -262, -182], [q * -20, 28]].map(([x, y]) => [x, y])), '#b5483f', 2.5), q * open * .55, 1);
  cut(box(368, 452, 118, 104), '#fff4dc', 1); X.fillStyle = broke ? '#a8ffc4' : '#46618a'; X.fillRect(380, 464, 94, 80); cut(box(422, 460, 9, 90, 0), '#fff4dc', .3);
  cut(box(540, 432, 136, 240), '#fff4dc', 1); cut(box(552, 444, 112, 228), '#7d4b34', .8); cut(oval(570, 566, 8), '#f6c52e', .5); words('371337', 734, 480, 26, '#7d4b34', { high: 0 });
  if (broke && age < 4) for (let i = 0; i < 22; i++) { const a = age - hash(i) * .25; if (a > 0) at(560 + (hash(i + 2) - .5) * 1100 * a, 250 - (500 + hash(i + 5) * 500) * a + 620 * a * a, () => cut(i % 3 ? box(-15, -10, 30, 20) : poly([[-18, 10], [0, -16], [18, 10]]), i % 2 ? '#b5483f' : '#d98f55', 1), a * (i % 2 ? 7 : -6)); }
  if (broke && age < 1.6) for (let i = 0; i < 9; i++) { X.globalAlpha = 1 - age / 1.6; at(560 + (i - 4) * (30 + age * 80), 330 - hash(i) * 60 * age, () => cut(oval(0, 0, 60, 50), '#fff7ea', 1), 0, .5 + age); } X.globalAlpha = 1;
  flat('#d9cdb8', 664, 100); line([[L, 664], [2300, 664]], '#c2b49b', 5); flat('#6d7080', 762, 800); for (let x = -660; x < 2300; x += 210) { X.fillStyle = '#f2e6b0'; X.fill(box(x, 836, 110, 14)); }
  at(990, 806, () => { cut(oval(0, 0, 92, 30), '#4f5263', .5); X.fillStyle = '#80849a'; X.fill(oval(0, 0, 80, 24)); at(0, 2, () => { X.fillStyle = '#5d6174'; X.fill(oval(0, 0, 40, 34)); for (const q of [-1, 1]) X.fill(blob([[q * 14, -26], [q * 30, -48], [q * 40, -14]])); X.fillStyle = '#9a9eb2'; X.fill(oval(0, 13, 25, 17)); X.fillStyle = '#4f5263'; for (const q of [-13, 13]) X.fill(oval(q, -6, 5)); X.fill(oval(0, 6, 6, 5)); }, 0, 1, .42); });
  at(880, 666, () => { cut(box(-7, -90, 14, 90), '#8a5a3c'); cut(both([[0, -140], [34, -134], [36, -92], [0, -90]]), '#3e7fc4', 1); words('Ð', 0, -114, 30, '#ffd75e', { high: 0 }); });
  at(1350, 672, () => { cut(box(-7, -330, 14, 334), '#596070'); cut(box(-86, -330, 172, 44), '#2f8a55', 1); words('SHIBE ST', 0, -307, 28, '#fff', { high: 0 }); });
  if (party) { bunting(130, t); for (let i = 0; i < 5; i++) balloon([130, 960, 1090, 1430, 1240][i], [260, 300, 200, 230, 360][i], i, t); }
}

function park(s, st, t) {
  const party = s.flags.includes('party'), god = st.at('god', t);
  flat(party ? '#8fe0f5' : '#a8def2', -600, 1300); cut(oval(1380, 110, 62), '#ffe06b', 1.5); cloud(420 + t * 5, 120, 1.2); cloud(1050 + t * 4, 200, .8); cloud(40 + t * 5, 260, .7);
  cut(blob([[L, 700], [-200, 480], [240, 420], [620, 500], [980, 430], [1400, 480], [1800, 420], [2300, 520], [2300, 760]]), '#9ad98c', 1); if (god > 3) candle(1160, 520, god, 104, t);
  cut(blob([[L, 760], [-300, 560], [300, 540], [800, 570], [1200, 530], [1700, 570], [2300, 540], [2300, 800]]), '#7cc56f', 1.5); tree(140, 610, 1.15); tree(1500, 600, 1.3); tree(1650, 620, .9); tree(-120, 620, 1.2);
  // The gate
  for (const x of [330, 790]) cut(box(x - 14, 300, 28, 320), '#8a5a3c', 1.5); cut(blob([[300, 330], [330, 260], [560, 208], [790, 260], [820, 330], [790, 322], [560, 280], [330, 322]]), '#a8683f', 2); 'DOGE PARK'.split('').forEach((c, i) => { const k = (i - 4) / 4; words(c, 560 + k * 182, 268 + k * k * 26, 46, '#ffe9b8', { high: .5, turn: k * .2 }); });
  flat('#8fd07a', 610, 900); cut(blob([[L, 660], [0, 612], [700, 626], [1300, 606], [2300, 650], [2300, 1400], [L, 1400]]), '#93d67c', 1);
  cut(blob([[1010, 660], [1130, 634], [1330, 640], [1420, 664], [1300, 690], [1080, 690]]), '#5fb7e0', .5); X.fillStyle = '#ffffff66'; X.fill(oval(1200, 656, 50, 4)); at(1260 + sin(t * .5) * 50, 656, () => { cut(blob([[-26, 4], [-22, -10], [4, -8], [10, -26], [26, -24], [24, 4]]), '#ffd23f', .5); X.fillStyle = '#ef8a34'; X.fill(poly([[24, -20], [38, -15], [24, -11]])); X.fillStyle = '#33222b'; X.fill(oval(18, -18, 2.6)); });
  // Her bench
  at(270, 668, () => { for (const q of [-82, 82]) cut(box(q - 12, -34, 24, 40), '#8d8a93', 1); cut(box(-112, -50, 224, 20), '#b9b5be', 1); cut(box(-104, -112, 208, 40), '#b9b5be', 1); words('best seat', 0, -91, 25, '#6d6a75', { high: 0 }); });
  if (!party) for (let i = 0; i < 26; i++) { const x = hash(i) * 1900 - 150, y = 700 + hash(i + 30) * 190; line([[x, y], [x - 5 + sin(t * 2 + i) * 2, y - 20]], '#5fae52', 4); line([[x + 7, y], [x + 13 + sin(t * 2 + i) * 2, y - 16]], '#5fae52', 4); if (i % 4 === 0) at(x + 30, y - 18, () => { cut(oval(0, 0, 8), '#fff', .4); X.fillStyle = '#ffd23f'; X.fill(oval(0, 0, 3.5)); }); }
  if (party) {
    bunting(80, t); for (let i = 0; i < 7; i++) balloon([90, 470, 700, 930, 1310, 1450, 230][i], [250, 180, 330, 230, 250, 350, 420][i], i, t);
    const hush = st.at('crowd', t, 'party'), moods = ['hype', 'happy', 'starry', 'love', 'rich', 'happy', 'teary', 'hype', 'scream', 'glad']; for (let i = 0; i < 9; i++) { const beat = floor(t / 1.3 + hash(i) * 3), party = hush === 'party', m = MOODS[party ? moods[floor(hash(beat * 3 + i * 7) * 10)] : hush], since = (t / 1.3 + hash(i) * 3 - beat) * 1.3; doll(stranger(i), { T: t + i * .7, x: [70, 200, 390, 520, 740, 960, 1130, 1430, 1560][i], y: -64 + hash(i + 2) * 22, dir: i % 2 ? 1 : -1, body: 0, a0: party ? 2.4 : .12, a1: party ? 2.4 : .12, busy: party ? 'up' : '', dance: party && i % 3 ? 1 : 0, jump: party && !(i % 3) ? abs(sin(t * 6 + i)) * 50 : 0, tilt: 0, felt: party ? since : 9, px: party ? sin(beat * 5 + i) : ([70, 200, 390, 520, 740, 960, 1130, 1430, 1560][i] < 1090 ? 1 : -1) * (i % 2 ? 1 : -1), py: 0, lid: m[0], brow: m[1], smile: m[2], open: m[3], ears: m[4], pupil: m[5], joy: m[6], tears: m[7], extra: m[8] || '' }); }
    at(1110, 716, () => { cut(box(-120, -70, 240, 74), '#fff4dc', 1.5); X.fillStyle = '#ff8ad4'; for (let i = 0; i < 6; i++) X.fill(poly([[-118 + i * 40, -70], [-78 + i * 40, -70], [-98 + i * 40, -46]])); cut(box(-78, -128, 156, 58), '#ffe9b8', 1.2); cut(box(-52, -170, 104, 44), '#ffd1e8', 1); X.fillStyle = '#c23b3b'; for (let i = 0; i < 6; i++) X.fill(oval(-62 + i * 25, -124, 8)); words('many cake', 0, -97, 27, '#8a5232', { high: 0 }); for (const x of [-30, 0, 30]) { X.fillStyle = GREEN; X.fillRect(x - 5, -200, 10, 32); X.fillStyle = '#ffb02e'; X.fill(oval(x, -208 + sin(t * 20 + x) * 2, 5, 8)); } });
  }
}

function space(s, st, t) {
  flat('#191a3d', -600, 2100); cut(blob([[L, -600], [2300, -600], [2300, 120], [1400, 260], [700, 140], [L, 300]]), '#22244f', 0);
  for (let i = 0; i < 90; i++) { const r = hash(i + 50) > .85 ? 7 : 3.5, a = .5 + sin(t * 3 + i) * .4; X.globalAlpha = a; X.fillStyle = '#fff8d8'; const x = hash(i) * 2400 - 400, y = hash(i + 20) * 1400 - 350; if (r > 5) at(x, y, () => X.fill(poly([[0, -11], [3, -3], [11, 0], [3, 3], [0, 11], [-3, 3], [-11, 0], [-3, -3]], 0))); else X.fillRect(x, y, r, r); } X.globalAlpha = 1;
  candle(1190, 1500, st.at('god', t) + (st.at('god', t) > 1 ? 560 : 0), 170, t);
  cut(blob([[L, 1500], [-300, 960], [300, 850], [800, 826], [1300, 850], [1900, 960], [2300, 1500]]), '#3a8fd0', 3); X.fillStyle = '#5cbf6a'; X.fill(blob([[200, 900], [420, 862], [640, 868], [700, 930], [480, 1000], [260, 980]])); X.fill(blob([[960, 880], [1240, 868], [1400, 930], [1160, 980]])); if (st.at('god', t) > 1) { X.fillStyle = GREEN; X.fillRect(1105, 820, 170, 100); }
  // Still waiting for its ride
  at(280 + sin(t * .6) * 16, 250 + cos(t * .8) * 14, () => { for (const q of [-1, 1]) { cut(box(q * 78 - 42, -22, 84, 44), '#4a6fd0', 1); line([[q * 78, -22], [q * 78, 22]], '#9fb8ff', 3); } cut(box(-34, -34, 68, 68), '#d8dbe6', 1.4); words('Ð', 0, 2, 48, '#c08a1c', { high: 0 }); words('any day now', 0, 66, 26, '#9fb8ff', { high: 0 }); }, -.12 + sin(t * .7) * .06);
}

// The laptop, very close
// The wallet with the chart, 1300 by 720. The page is the same on a big screen and on his monitor
function wallet(st, t) {
  X.fillStyle = '#fdf6e4'; X.fillRect(100, 0, 1500, 900);
  X.fillStyle = '#efe0b8'; X.fillRect(150, 78, 1300, 84); for (const [i, w] of ['Wow', 'Such Send', 'Much Receive'].entries()) { const x = [250, 470, 750][i], n = [130, 230, 270][i]; cut(box(x - n / 2, 94, n, 54), i ? '#fff9e8' : '#ffd75e', .8); words(w, x, 122, 32, '#6b4a1a', { high: 0 }); }
  X.strokeStyle = '#eadfc4'; X.lineWidth = 3; for (let y = 250; y < 800; y += 100) { X.beginPath(); X.moveTo(150, y); X.lineTo(1450, y); X.stroke(); }
  const now = st.candles.filter((c) => c.t <= t), begin = now.findLastIndex((c) => c.start), list = now.slice(max(0, begin)), first = list[0]?.from ?? 60, bars = []; let p = first;
  for (let i = 0; i < 11; i++) { const d = (hash(i + first) - .43) * 22 + 1; bars.unshift([p + d, p]); p = clamp(p + d, 25, 96); } // yesterday, worked out backwards
  for (const c of list.slice(1)) bars.push([c.from, mix(c.from, c.to, ease((t - c.t) / c.dur))]);
  const y = (v) => 770 - v * 5.6, slide = bars.length - 13; bars.forEach(([a, b], i) => {
    const x = 235 + (i - max(0, slide)) * 92, up = b >= a, big = i > 10, end = b < 8 ? y(b) + 60 : y(b), top = min(y(a), end), h = max(8, abs(end - y(a))); if (x < 190) return;
    line([[x, top - 14 - hash(i) * 26], [x, top + h + 12 + hash(i + 8) * 24]], up ? '#23964e' : '#a82f36', 6); X.fillStyle = 'rgba(35,15,30,.18)'; X.fillRect(x - 24, top + 9, 56, h); X.fillStyle = up ? GREEN : RED; X.fillRect(x - 28, top, 56, h); X.fillStyle = '#ffffff30'; X.fillRect(x - 22, top + 4, 9, max(0, h - 8));
  });
  const b = bars.at(-1); if (list.length > 1) { const down = b[1] < b[0]; words(b[1] < 8 ? 'much down' : down ? 'so down' : 'very up', b[1] < 8 ? 560 : 520, b[1] < 8 ? 620 : 660, b[1] < 8 ? 120 : 100, down ? RED : GREEN, { high: 1, turn: -.07 }); }
}
function screen(s, st, t) {
  flat('#2a2230', -600, 2100); cut(box(110, 40, 1380, 800, 5), '#3a3f55', 3); cut(box(L, 850, W, 700, 0), '#6b4a3a', 3); X.save(); X.clip(box(150, 78, 1300, 720, 0)); wallet(st, t); X.restore();
}
// The giant red candle. y0 is where it comes from, y1 how deep it goes, glass the part that cracks
function smash(age, x, y0, y1, wide, [gx, gy, gw, gh]) {
  const k = clamp(age / .16) ** 2, foot = y0 + (y1 - y0) * k, hit = age - .16;
  if (hit > 0) { X.save(); X.beginPath(); X.rect(gx, gy, gw, gh); X.clip(); X.fillStyle = '#7a0d1255'; X.fillRect(gx, gy, gw, gh); for (let i = 0; i < 15; i++) { const a = i * TAU / 15 + hash(i) * .4, p = [[x, gy + gh * .72]]; for (let r = 1; r < 6; r++) p.push([x + cos(a + (hash(i * 7 + r) - .5) * .5) * r * gw * .15, gy + gh * .72 + sin(a + (hash(i * 5 + r) - .5) * .5) * r * gw * .15]); line(p, '#ffffffd0', 5 - i % 3); line(p.map(([a, b]) => [a + 3, b + 3]), '#2b1f2a66', 2); } X.restore(); }
  const shake = hit > 0 ? sin(age * 80) * 16 * max(0, 1 - hit * 2.2) : 0; X.save(); X.translate(shake, 0);
  cut(poly([[x - wide / 2, y0 - 700], [x + wide / 2, y0 - 700], [x + wide / 2, foot], [x + wide * .22, foot + 26], [x, foot - 4], [x - wide * .2, foot + 30], [x - wide / 2, foot]].map((p) => p.map(Math.round)), 0), RED, 3); X.fillStyle = '#ffffff33'; X.fillRect(x - wide * .38, y0 - 700, wide * .13, foot - y0 + 690); X.fillStyle = '#7a0d1244'; X.fillRect(x + wide * .3, y0 - 700, wide * .2, foot - y0 + 700); X.restore();
  if (hit <= 0) return;
  for (let i = 0; i < 34; i++) { const a = -PI * hash(i + 3), v = 500 + hash(i) * 1100, px = x + cos(a) * v * hit, py = gy + gh * .8 + sin(a) * v * hit + 1500 * hit * hit; if (py < 1100) at(px, py, () => cut(poly([[-20, 12], [4, -24], [22, 14]]), ['#dff2f7', '#3a3f55', '#e5484d'][i % 3], .6), hit * (hash(i) - .5) * 22, .5 + hash(i + 9)); }
  if (hit < .9) { X.globalAlpha = 1 - hit / .9; for (let i = 0; i < 10; i++) at(x + cos(i * 2.4) * (60 + hit * 420), min(y1, 700) + sin(i * 2.4) * 40 - hit * 90, () => cut(oval(0, 0, 70, 56), '#e8d6c8', 1), 0, .7 + hit); X.globalAlpha = 1; }
  if (hit < .35) { X.globalAlpha = (1 - hit / .35) * .75; flat('#e5484d', -900, 2700, -2000, 5600); X.globalAlpha = 1; }
}
const smashed = (v, ...how) => { const t0 = v.st.smashes.findLast((q) => q <= v.t && q >= (v.s.t || 0)); if (t0 !== undefined) smash(v.t - t0, ...how); };
// His desk seen from the side of the monitor: the chart and the face at once
function monitor(v) {
  const dark = v.has('night'); flat('#e9b872', -600, 1240); X.fillStyle = '#e2ab61'; for (let x = L; x < 2300; x += 120) X.fillRect(x, -600, 56, 1240); flat('#a86b45', 640, 900);
  at(150, 170, () => { cut(box(-74, -100, 148, 200), '#2b3c78', 1.4); cut(oval(0, -22, 40), '#f2ebc9', 1); words('SOON', 0, 62, 34, '#ffd75e', { high: 0 }); });
  at(450, 150, () => { cut(box(-92, -56, 184, 112, 2), '#fffaf0', 1.2); words('buy high', 0, -20, 29, '#33222b', { high: 0 }); words('sell couch', 0, 20, 29, '#d8433f', { high: 0 }); });
  cut(poly([[985, 560], [1115, 560], [1150, 668], [950, 668]]), '#2f3346', 2); cut(box(626, 64, 848, 506, 5), '#2d3042', 4); X.save(); X.clip(box(650, 88, 800, 443, 0)); X.translate(650 - 150 * .6154, 88 - 78 * .6154); X.scale(.6154, .6154); wallet(v.st, v.t); X.restore();
  if (dark) { X.globalAlpha = .1; X.fillStyle = '#fff'; X.fill(poly([[650, 88], [900, 88], [700, 531], [650, 531]])); X.globalAlpha = 1; }
}
function monitorFront(v) {
  smashed(v, 1290, 88, 860, 210, [650, 88, 800, 443]);
  cut(box(-700, 640, 3000, 46, 2), '#8a5232', 3); flat('#6f4128', 684, 900); cut(box(-700, 684, 3000, 10, 0), '#5d3520', .5);
  cut(poly([[190, 612], [560, 612], [590, 652], [160, 652]]), '#e6e9ff', 1.5); for (let r = 0; r < 3; r++) for (let i = 0; i < 12; i++) { X.fillStyle = '#aab1c8'; X.fillRect(192 - r * 6 + i * (30 + r), 617 + r * 11, 23, 8); }
  at(655, 606, () => { cut(box(-30, -42, 60, 80, 2), '#fff', 1.4); line([[-28, -20], [-60, -12, -56, 22], [-28, 22]], '#fff', 10); words('hodl', 0, 0, 24, '#d8433f', { high: 0 }); });
  const gone = v.st.smashes.findLast((q) => q + .16 <= v.t && q >= (v.s.t || 0)); if (gone !== undefined) { X.fillStyle = RED; X.fillRect(1185, 620, 210, 300); X.fillStyle = '#ffffff33'; X.fillRect(1210, 620, 27, 300); for (const q of [-1, 1]) cut(poly([[1290 + q * 105, 632], [1290 + q * 190, 636], [1290 + q * 150, 662], [1290 + q * 175, 690], [1290 + q * 104, 700]]), '#a8683f', 1.5); }
}

function title(s, st, t, small) {
  const a = t - s.t, pop = (k) => { k = clamp(k); return k >= 1 ? 1 : 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2; };
  flat('#ffcf5c', -600, 2100); X.fillStyle = '#ffbd3d'; for (let i = 0; i < 14; i++) at(800, 600, () => X.fill(poly([[0, 0], [-190, -1700], [190, -1700]], 0)), i / 14 * TAU + a * .06);
  cloud(200, 170, 1.1); cloud(1430, 230, 1.2); cut(blob([[L, 860], [-100, 700], [400, 640], [800, 624], [1200, 640], [1700, 700], [2300, 860], [2300, 1500], [L, 1500]]), '#7cc56f', 3);
  tree(170, 730, 1.1); tree(1440, 730, 1.25);
  [...'DOGE'].forEach((c, i) => letter(c, 420 + i * 250, 206, 250, i, a)); [...'PARK'].forEach((c, i) => letter(c, 545 + i * 172, 404, 165, i + 4, a));
  const up = pop((a - 2.05) / .45); if (a > 2.05) at(0, (1 - up) * 420, () => doll(who('doge'), { T: t, x: 800, y: 80, dir: 1, body: 0, a0: a > 3.9 ? 2.5 : .12, a1: a > 3.9 ? 2.5 : .12, busy: a > 3.9 ? 'up' : '', px: a > 3.9 ? 0 : -.9, py: .1, tilt: a > 3.9 ? 0 : -.06, talk: 0, jump: a > 3.9 && a < 4.35 ? sin((a - 3.9) / .45 * PI) * 70 : 0, lid: a > 3.9 ? 0 : .3, brow: 0, smile: a > 3.9 ? 1 : .4, open: a > 3.9 ? .6 : 0, ears: 0, pupil: 1.1, joy: 0, tears: 0 }));
  cut(blob([[L, 1500], [L, 850], [200, 826], [800, 842], [1400, 824], [2300, 850], [2300, 1500]]), '#5fae52', 2);
  if (a > 3) at(800, 852, () => words(st.title, 0, 0, 62, '#fffbe8', { edge: 12 }), -.015, pop((a - 3) / .35)); if (a > 3.9) { words('wow', 1130, 610, 64, '#ff5a8a', { turn: .15 }); words('so episode', 440, 640, 48, '#3a8fd0', { turn: -.1 }); }
}
const letter = (c, x, y, size, i, a) => { const k = (a - .25 - i * .19) / .5; if (k <= 0) return; const drop = k < .55 ? 1 - (k / .55) ** 2 : max(0, sin((k - .55) / .45 * PI)) * (k < 1 ? .12 : 0); at(x, y - drop * 700, () => { words(c, 0, 0, size, ['#fff8e6', '#ff5a5f', '#3ec6ff', '#fff8e6', '#ff8ad4', '#fff8e6', '#ff5a5f', '#7be07b'][i], { edge: size * .13, high: 3, turn: (hash(i + 3) - .5) * .22 + sin(a * 2 + i) * .015 }); }); };

function end(s, st, t) {
  const a = t - s.t; flat('#2b3c78', -600, 2100); for (let i = 0; i < 40; i++) { X.globalAlpha = .4 + sin(t * 2 + i) * .3; X.fillStyle = '#fff8d8'; X.fillRect(hash(i) * 2000 - 200, hash(i + 20) * 900 - 100, 5, 5); } X.globalAlpha = 1;
  cut(oval(800, 262, 178), '#f2ebc9', 3); X.fillStyle = '#ddd3a6'; for (const [x, y, r] of [[700, 190, 26], [890, 200, 20], [720, 340, 22]]) X.fill(oval(x, y, r)); at(800, 402, () => { X.translate(0, -720); doll(who('doge'), { T: t, x: 0, y: 0, dir: 1, body: 1, a0: .12, a1: .12, px: -.5, py: -.4, lid: .35, brow: 0, smile: .8, open: 0, ears: 0, pupil: 1.1, joy: a > 3.4 ? 1 : 0, tears: 0, tilt: .05 }); });
  if (a > .3) words('do only good everyday', 800, 548, 86, '#ffd75e', { edge: 14 }); if (a > 1.1) words(st.joke, 800, 652, 42, '#ffffff', { edge: 8 }); if (a > 2) { words(st.credit, 800, 730, 32, '#9fb8ff', { high: 0 }); if (st.thanks) words(st.thanks, 800, 782, 28, '#ffd75e', { high: 0 }); }
}

// Light that comes after the puppets: the whole room goes blue, then lamps and screens shine through
export const glow = (x, y, r, c) => { const g = X.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, c); g.addColorStop(1, '#000'); X.fillStyle = g; X.fillRect(x - r, y - r, r * 2, r * 2); };
export const shade = (colour, lamps) => { X.globalCompositeOperation = 'multiply'; flat(colour, -600, 2100); X.globalCompositeOperation = 'screen'; lamps?.(); X.globalCompositeOperation = 'source-over'; };
const trend = (st, t) => { const c = st.candles.findLast((q) => q.t <= t && !q.start); return c ? (c.to > c.from ? 1 : -1) : 0; };
const night = (v) => v.has('night') && shade('#a6abe6', () => { if (v.prop('desk')) glow(v.prop('desk', 'x'), 590, 330, trend(v.st, v.t) < 0 ? '#6a1e1e' : '#1f5a3c'); else glow(800, 560, 520, '#3a260c'); glow(960, 212, 170, '#33365a'); });

add({
  scenes: {
    room: { flags: 'night', draw: (v) => room(v.s, v.st, v.hand), light: night }, screen: { draw: (v) => screen(v.s, v.st, v.t), front: (v) => smashed(v, 1180, -60, 960, 300, [150, 78, 1300, 720]) },
    monitor: { desk: { x: 330, y: -56, size: 1.55 }, draw: monitor, front: monitorFront, light: (v) => v.has('night') && shade('#cfd0f4', () => { const down = trend(v.st, v.t) < 0; glow(1050, 310, 760, down ? '#5a1010' : '#123a26'); glow(420, 420, 380, down ? '#451008' : '#0f2e1e'); }) }, space: { draw: (v) => space(v.s, v.st, v.hand) },
    street: { flags: 'party', draw: (v) => street(v.s, v.st, v.hand), front: (v) => v.has('party') && confetti(v.t) }, park: { flags: 'party', draw: (v) => park(v.s, v.st, v.hand), front: (v) => v.has('party') && confetti(v.hand, 90) },
    title: { draw: (v) => title(v.s, v.st, v.t) }, end: { draw: (v) => end(v.s, v.st, v.t) },
  },
  props: {
    desk: { z: 1, back: (p) => p.used && cut(box(-66, 500, 132, 250), '#5b6aa8', 2), draw: (p) => desk(0, p.hand, trend(p.st, p.t) > 0) },
    couch: { z: 1, top: -88, seat: { x: 0, y: -88 }, draw: () => couch(0) },
    sign: { draw: (p) => { const text = p.get('says', 'wow'), w = Math.max(120, Math.round(text.length * 23 + 50)); cut(box(-8, 560, 16, 162, 1), '#8a5232', 1); cut(box(-w / 2, 480, w, 96, 3), '#fffaf0', 2); words(text, 0, 529, 42, '#33222b', { high: 0 }); } },
    // Shows any other place: prop tv shows mars
    tv: { z: .3, draw: (p) => { cut(box(-190, 180, 380, 236, 3), '#2d2a36', 2.5); p.mini(p.get('shows', 'screen'), [], -176, 193, 352, 198, p.age); X.fillStyle = '#e5484d'; X.fillRect(160, 400, 9, 9); } },
    car: { z: 5, seat: { x: 20, y: 60, size: .7 }, draw: (p) => at(0, 832 + sin(p.t * 40) * 2, () => { dogecar(-p.t * 16); for (let i = 1; i < 5; i++) line([[230 + i * 14, -80 + i * 24], [350 + i * 44, -80 + i * 24]], '#ffffffcc', 6); }, 0, 1.15) },
  },
  effects: {
    night: { draw: () => shade('#8f96dc') }, sunset: { draw: () => shade('#ffc79a') },
    memory: { draw: (e) => { shade('#f0d3a0'); const { x, y, w } = e.v.view, g = X.createRadialGradient(x, y, w * .28, x, y, w * .6); g.addColorStop(0, '#fff6e000'); g.addColorStop(1, '#fff6e0'); X.fillStyle = g; X.fillRect(x - w, y - w, w * 2, w * 2); } },
    fight: { draw: (e) => { const h = Math.floor(e.t * 12); for (let i = 0; i < 11; i++) at(e.x + cos(i * 2.4 + h) * 90, e.y + 130 + sin(i * 2.4 + h) * 60, () => cut(oval(0, 0, 80, 66), i % 2 ? '#efe3d0' : '#fff7ea', 1), 0, .8 + hash(i + h) * .5); for (let i = 0; i < 4; i++) at(e.x + cos(h + i * 1.7) * 200, e.y + 80 + sin(h * 2 + i * 1.7) * 130, () => words(['!', '★', '#', '?'][i], 0, 0, 80, ['#e5484d', '#ffc53d'][i % 2], { edge: 12 }), hash(h + i) - .5); } },
    confetti: { draw: (e) => confetti(e.t) },
    rain: { draw: (e) => { for (let i = 0; i < 90; i++) { const y = (hash(i) * 1300 + e.t * 1300) % 1300 - 250, x = hash(i + 7) * 2000 - 200; line([[x, y], [x - 12, y + 52]], '#a9c4f5aa', 4); } } },
    snow: { draw: (e) => { for (let i = 0; i < 90; i++) { const y = (hash(i) * 1300 + e.t * (70 + hash(i + 3) * 70)) % 1300 - 250; X.fillStyle = '#fff'; X.beginPath(); X.arc(hash(i + 7) * 2000 - 200 + sin(e.t + i) * 30, y, 4 + hash(i + 1) * 6, 0, TAU); X.fill(); } } },
    poof: { draw: (e) => { X.globalAlpha = 1 - e.k; for (let i = 0; i < 9; i++) at(e.x + cos(i * 2.4) * (20 + e.k * 110), e.y + sin(i * 2.4) * (14 + e.k * 70) - e.k * 30, () => cut(oval(0, 0, 60, 50), '#fff7ea', 1), 0, .5 + e.k * .7); X.globalAlpha = 1; } },
    flash: { draw: (e) => { X.globalAlpha = 1 - e.k; flat('#ffffff', -900, 2700, -2000, 5600); X.globalAlpha = 1; } },
    // Whole worlds over any place. Each one is only the time, so it looks the same however you get to a moment
    hell: { draw: (e) => { shade('#ff9a80', () => glow(e.v.view.x, 900, 900, '#6a1400')); for (let i = 0; i < 40; i++) { const k = (e.t * (.18 + hash(i) * .2) + hash(i + 3)) % 1, x = e.v.view.x - 900 + hash(i + 7) * 1800 + sin(e.t * 2 + i) * 20; X.globalAlpha = 1 - k; X.fillStyle = i % 3 ? '#ffb040' : '#ff5a1a'; X.fillRect(x, 980 - k * 1200, 6, 6); } X.globalAlpha = 1; } },
    heaven: { draw: (e) => { shade('#fff6dc', () => { for (let i = 0; i < 7; i++) { X.globalAlpha = .16 + .06 * sin(e.t + i); X.fillStyle = '#fff0b0'; X.beginPath(); X.moveTo(e.v.view.x - 400 + i * 130, -500); X.lineTo(e.v.view.x - 700 + i * 260, 1000); X.lineTo(e.v.view.x - 600 + i * 260, 1000); X.fill(); } X.globalAlpha = 1; }); for (let i = 0; i < 8; i++) cloud(((i * 300 + e.t * 30) % 2600) - 500, 780 + (i % 2) * 40, .9); } },
    space: { draw: (e) => { shade('#8090d0'); for (let i = 0; i < 120; i++) { const x = ((hash(i) * 3000 - e.t * (40 + hash(i + 2) * 120)) % 3000 + 3000) % 3000 - 700, y = hash(i + 50) * 1500 - 300; X.globalAlpha = .5 + .5 * sin(e.t * 3 + i); X.fillStyle = '#fffbe6'; X.fillRect(x, y, 3 + hash(i + 9) * 3, 3 + hash(i + 9) * 3); } X.globalAlpha = 1; } },
    earthquake: { draw: (e) => { for (let i = 0; i < 50; i++) { const y = (hash(i) * 1400 + e.t * (300 + hash(i + 4) * 300)) % 1400 - 400; X.fillStyle = i % 2 ? '#8a7a66aa' : '#c9b89aaa'; X.fillRect(e.v.view.x - 900 + hash(i + 7) * 1800, y, 5 + hash(i) * 6, 5 + hash(i) * 6); } } },
    glitch: { draw: (e) => { const h = floor(e.t * 15); for (let i = 0; i < 6; i++) { if (hash(h + i * 7) > .55) continue; const y = e.v.view.y - 500 + hash(h * 3 + i) * 1000, hh = 8 + hash(h + i) * 60; X.globalAlpha = .55; X.fillStyle = ['#ff2f6a', '#2fe8ff', '#7cff6b'][i % 3]; X.fillRect(e.v.view.x - 900 + (hash(h - i) - .5) * 80, y, 1800, hh); } X.globalAlpha = 1; } },
    dream: { draw: (e) => { shade('#ffe6f4'); const { x, y, w } = e.v.view, g = X.createRadialGradient(x, y, w * .2, x, y, w * .62); g.addColorStop(0, '#ffd6f000'); g.addColorStop(1, '#f6c8ffdd'); X.fillStyle = g; X.fillRect(x - w, y - w, w * 2, w * 2); for (let i = 0; i < 14; i++) { X.globalAlpha = .5 + .5 * sin(e.t * 2 + i); words('✦', x - w / 2 + hash(i) * w, y - 300 + ((hash(i + 3) * 700 - e.t * 30) % 700 + 700) % 700, 28, '#fff', { high: 0 }); } X.globalAlpha = 1; } },
    redflash: { draw: (e) => { X.globalAlpha = (1 - e.k) * .85; flat('#e5262a', -900, 2700, -2000, 5600); X.globalAlpha = 1; } },
    freeze: { draw: (e) => { shade('#d8d4cc'); words('*record scratch*', e.v.view.x, e.v.view.y - e.v.view.w * .2, e.v.view.w * .05, '#fffaf0', { edge: 10, turn: -.05 }); } },
    speed: { draw: (e) => { for (let i = 0; i < 26; i++) { const x = 2100 - (hash(i) * 2400 + e.t * 3600) % 2400, y = hash(i + 5) * 1000 - 50; line([[x, y], [x + 200, y]], '#ffffff99', 5); } } },
  },
  // Paper bits for emit: emit fire at rocketship. draw(k, i) gets how old the bit is (0 to 1) and which one it is
  bits: {
    fire: { z: .95, rate: 40, life: .7, vy: 260, spread: 120, draw: (k, i) => cut(oval(0, 0, 26 * (1 - k) + 4), ['#fff6d8', '#ffc53d', '#ff7a2f', '#e5484d'][Math.min(3, k * 4 | 0)], 0) },
    flame: { rate: 30, life: .9, vy: -160, spread: 70, draw: (k) => cut(blob([[-18, 0], [0, -40], [18, 0], [0, 14]]), k < .4 ? '#ffc53d' : '#ff7a2f', 0) },
    smoke: { z: .9, rate: 10, life: 2.6, vy: 90, spread: 160, draw: (k, i) => { X.globalAlpha = (1 - k) * .7; cut(oval(0, 0, 30 + k * 60), i % 2 ? '#d9d4cc' : '#bdb6ac', 0); X.globalAlpha = 1; } },
    embers: { rate: 14, life: 2.2, vy: -220, spread: 160, draw: (k, i) => { X.globalAlpha = 1 - k; X.fillStyle = i % 2 ? '#ffb040' : '#ff5a1a'; X.fillRect(-4, -4, 8, 8); X.globalAlpha = 1; } },
    coins: { rate: 10, life: 1.6, vy: -520, g: 900, spread: 420, spin: 3, draw: () => { cut(oval(0, 0, 18), '#f6c52e', .6); words('Ð', 0, 1, 20, '#8a5a00', { high: 0 }); } },
    bills: { rate: 8, life: 2.4, vy: -360, g: 380, spread: 500, spin: 2, draw: () => { cut(box(-32, -15, 64, 30, 1), '#a8d8a0', .6); words('Ð', 0, 0, 18, '#2a6a3a', { high: 0 }); } },
    sparks: { rate: 30, life: .5, vy: -300, g: 900, spread: 700, draw: (k) => line([[0, 0], [8, -8]], k < .5 ? '#fff6a8' : '#ffb040', 4) },
    confetti: { rate: 24, life: 2.2, vy: -560, g: 700, spread: 600, spin: 5, draw: (k, i) => { X.fillStyle = COL[i % COL.length]; X.fillRect(-7, -4, 14, 8); } },
    hearts: { rate: 6, life: 2, vy: -140, spread: 120, draw: (k) => { X.globalAlpha = 1 - k; words('♥', 0, 0, 40, '#ff4f7b', { high: 1 }); X.globalAlpha = 1; } },
    tears: { rate: 18, life: .8, vy: -80, g: 900, spread: 260, draw: () => cut(blob([[0, -12], [8, 4], [0, 10], [-8, 4]]), '#7cc7f2', 0) },
  },
});
