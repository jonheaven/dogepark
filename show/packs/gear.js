// Gear for Doge Park: dog things, apology things, rides, and looks so a new shibe is not just another coat.
const { X, sin, PI, blob, both, oval, poly, box, cut, at, line, words, read } = park;
const fill = (shape, colour) => { X.fillStyle = colour; X.fill(shape); };
const rect = (x, y, w, h, colour) => { X.fillStyle = colour; X.fillRect(x, y, w, h); };

park.add({
  name: 'gear', by: 'doginals.lol',
  props: {
    suitcase: { z: 1.4, draw() { cut(box(-70, 620, 140, 100, 2), '#3a5a88', 2); cut(box(-20, 590, 40, 36, 2), '#2a4068', 1); rect(-60, 660, 120, 10, '#ffd75e'); } },
    flowers: { draw(p) { for (let i = -2; i < 3; i++) { line([[i * 10, 700], [i * 14, 600]], '#3a8a40', 5); cut(oval(i * 14, 590, 16), ['#e8534a', '#ffd23f', '#ff8ad4', '#fffaf0', '#e8534a'][i + 2], .6); } cut(box(-28, 690, 56, 30, 1), '#7cc56f', .8); } },
    bowl: { draw() { cut(blob([[-50, 680], [50, 680], [40, 724], [-40, 724]]), '#4cb3e8', 1.5); fill(oval(0, 684, 36, 10), '#c4a070'); words('Ð', 0, 708, 18, '#fff', { high: 0 }); } },
    crate: { z: 1.2, top: -40, seat: { x: 0, y: -40 }, draw() { cut(box(-90, 600, 180, 124, 2), '#c4a070', 2); for (let i = 0; i < 4; i++) line([[-80, 620 + i * 26], [80, 620 + i * 26]], '#8a6a42', 4); } },
    cart: { z: 2.4, seat: { x: 0, y: -70, size: .85 }, draw(p) { cut(box(-80, 600, 160, 80, 2), '#c9ced9', 1.5); line([[-70, 680], [-70, 720]], '#5d667a', 6); line([[70, 680], [70, 720]], '#5d667a', 6); cut(oval(-70, 724, 16), '#3a3f55', 1); cut(oval(70, 724, 16), '#3a3f55', 1); line([[80, 600], [120, 540]], '#5d667a', 6); } },
    bike: { z: 2.5, seat: { x: -10, y: -90, size: .9 }, draw(p) { const roll = (p.x || 0) / 30; for (const x of [-70, 70]) at(x, 680, () => { cut(oval(0, 0, 42), '#3a3f55', 1.2); fill(oval(0, 0, 16), '#8e97aa'); }, roll); line([[-70, 680], [0, 600], [70, 680]], '#d8433f', 8); line([[0, 600], [20, 540]], '#5d667a', 6); line([[-20, 540], [50, 540]], '#5d667a', 6); } },
    boat: { z: 2.2, seat: { x: 0, y: -50, size: .9 }, draw(p) { cut(blob([[-160, 680], [-120, 640], [120, 640], [160, 680], [120, 724], [-120, 724]]), '#e8d2a8', 2); fill(blob([[-140, 690], [140, 690], [110, 716], [-110, 716]]), '#4aa8d8'); words('wow', 0, 668, 22, '#8a5a00', { high: 0 }); } },
    plane: { z: 2.6, seat: { x: 0, y: -40, size: .7 }, draw() { cut(blob([[-200, 680], [-80, 640], [160, 650], [210, 680], [160, 710], [-80, 720]]), '#e8eef2', 2); cut(poly([[-20, 660], [40, 560], [80, 660]]), '#c9ced9', 1.5); cut(poly([[-40, 690], [20, 760], [60, 690]]), '#c9ced9', 1.5); words('SUCH FLY', 20, 684, 20, '#3a4a68', { high: 0 }); } },
    citrus: { draw() { cut(oval(0, 690, 28, 26), '#7cc56f', 1.2); fill(oval(-6, 682, 8, 6), '#a8e090'); } },
    umbrella: { draw() { line([[0, 720], [0, 560]], '#5d667a', 6); cut(both([[0, 560], [70, 580], [80, 600], [0, 590]]), '#e8534a', 1.2); } },
    ring: { draw() { cut(oval(0, 690, 22, 10), '#ffd75e', 1); fill(oval(0, 678, 8), '#7ec8f0'); } },
  },
  wear: {
    bow: { head() { at(0, -70, () => { cut(poly([[-36, 0], [-8, -16], [-8, 16]]), '#e8534a', .6); cut(poly([[36, 0], [8, -16], [8, 16]]), '#e8534a', .6); cut(oval(0, 0, 10), '#c23b3b', .4); }); } },
    dress: { body() { cut(both([[0, -90], [28, -88], [50, -20], [58, 20], [0, 28]]), '#ff8ad4', .8); } },
    cone: { head() { cut(both([[0, -20], [50, 10], [70, 50], [0, 58]]), '#f0e0a0', 1); line([[-40, 20], [40, 20]], '#e8d080', 4); } },
    rounds: { eyes: (p, c, T, turn, has) => at(turn, has('up') ? -44 : has('peek') ? 12 : -11, () => { for (const q of [-1, 1]) { X.strokeStyle = '#3a3f55'; X.lineWidth = 5; X.beginPath(); X.ellipse(q * 28, 0, 22, 16, 0, 0, PI * 2); X.stroke(); } line([[-6, 0], [6, 0]], '#3a3f55', 4); }) },
  },
  items: {
    leash: { draw() { at(6, 66, () => { line([[0, -20], [20, 40, 8, 70]], '#8a5a3c', 5); cut(oval(0, -24, 10), '#5d667a', .6); }, PI - 1.4); } },
    ball: { draw() { at(6, 62, () => { cut(oval(0, 0, 18), '#c8e050', .8); line([[-12, -6], [12, 8]], '#fff', 3); }); } },
    treat: { draw() { at(6, 62, () => { cut(blob([[-16, -8], [16, -10], [18, 10], [-14, 12]]), '#c4a070', .6); }); } },
    flower: { draw() { at(6, 58, () => { line([[0, 20], [0, -16]], '#3a8a40', 4); cut(oval(0, -24, 12), '#e8534a', .5); }); } },
  },
  cast: {
    parrot: { skin: '#e8534a', pale: '#ffe08a', ear: '#2b8a4a', big: .55, say: '#ffd23f', voice: [480, 1, 'tiny'] },
  },
});
