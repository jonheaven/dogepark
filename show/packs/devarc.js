// What it takes to launch a coin: a bad drawing, an empty page, one button and one very good lock. And a pigeon.
const { X, sin, cos, PI, TAU, clamp, blob, both, oval, poly, box, cut, at, line, words, read } = park;
const fill = (shape, colour) => { X.fillStyle = colour; X.fill(shape); };
const rect = (x, y, w, h, colour) => { X.fillStyle = colour; X.fillRect(x, y, w, h); };
const INK = '#26222e', RED = '#e5484d';
const lands = (p) => 1 + Math.max(0, .16 - p.age) * 2; // things arrive a little too big

// Four minutes of work. Every wobble is on purpose, nobody else needs to know
const cat = (hat = '#3f6fe0') => {
  const l = (pts, w = 9, c = INK) => line(pts, c, w);
  l([[-62, -20], [-70, 34, -22, 48], [44, 56, 60, 6], [66, -44, 8, -48], [-46, -52, -62, -20]]);
  l([[-54, -34], [-62, -76], [-26, -48]]); l([[24, -46], [56, -80], [56, -22]]);
  fill(oval(-24, -6, 8, 11), INK); fill(oval(26, -12, 11, 8), INK); l([[-8, 12], [2, 20], [12, 10]], 6); l([[2, 20], [-6, 34, -18, 28]], 6); l([[2, 20], [14, 36, 24, 24]], 6);
  for (const y of [8, 22]) { l([[-46, y], [-104, y - 10]], 5); l([[44, y - 4], [106, y + 4]], 5); }
  l([[0, 50], [6, 150]]); l([[2, 78], [-54, 104]]); l([[3, 78], [66, 62]]); l([[6, 150], [-34, 206]]); l([[6, 150], [40, 200], [58, 200]]); l([[6, 146], [84, 150, 92, 96]], 8);
  fill(poly([[-66, -58], [58, -72], [28, -196]], 0), hat); l([[-84, -54], [80, -76]], 11); l([[-66, -58], [28, -196], [58, -72]], 7);
  for (const [x, y] of [[-14, -86], [28, -104], [18, -146]]) { l([[x - 9, y], [x + 9, y]], 5, '#ffd23f'); l([[x, y - 9], [x, y + 9]], 5, '#ffd23f'); }
};
const sheet = (w, title) => { cut(box(-w, 74, w * 2, 580, 3), '#c9ccd6', 5); rect(-w + 12, 86, w * 2 - 24, 44, '#3f6fa8'); words(title, -w + 28, 109, 25, '#fff', { align: 'left', high: 0 }); cut(box(w - 52, 94, 30, 28, 1), RED, .5); line([[w - 45, 101], [w - 29, 115]], '#fff', 4); line([[w - 29, 101], [w - 45, 115]], '#fff', 4); rect(-w + 12, 136, w * 2 - 24, 506, '#fff'); };

park.add({
  name: 'devarc', by: 'doginals.lol',
  props: {
    wizardcat: { z: 6, draw(p) { sheet(270, 'untitled drawing 1'); at(-6, 366, () => cat(), sin(p.t * 2) * .012, 1.02); words('CAT WIZERD', 0, 610, 46, INK, { high: 0 }); } },
    // The whole plan, as presented to the public
    emptyplan: { z: 6, draw(p) { sheet(250, 'the plan (final)'); words(p.get('says', 'THE PLAN'), 0, 196, 48, INK, { high: 0 }); line([[-110, 232], [110, 232]], INK, 5); if (p.t % 1 < .55) rect(-206, 264, 5, 38, INK); words('page 1 of 1', 0, 622, 20, '#a5a8b3', { high: 0 }); } },
    // prop coinform says NAME|LINE, then prop coinform asks QUESTION?
    coinform: { z: 6, draw(p) {
      const [a, b = ''] = p.get('says', 'CAT WIZARD|YOUR PILE: 1 IN 5').split('|'), asks = p.get('asks', '');
      cut(box(-270, 74, 540, 580, 4), '#fffaf0', 5); rect(-256, 88, 512, 76, '#ff8ad4'); words('PUP FUN', -236, 128, 50, '#fff', { align: 'left', edge: 8, high: 1 }); words('last step!', 240, 130, 25, '#5a1c3e', { align: 'right', high: 0 });
      cut(box(-236, 186, 150, 150, 2), '#fff', 1); at(-164, 262, () => cat(), 0, .33); words(a, -62, 232, 42, INK, { align: 'left', high: 0 }); words(b, -62, 284, 27, '#8a7a80', { align: 'left', high: 0 });
      if (asks) { const s = 1 + Math.abs(sin(p.t * 5)) * .04; cut(box(-236, 364, 472, 264, 3), '#fff0a8', 2); words(asks, 0, 412, 42, INK, { high: 0 }); at(0, 500, () => { cut(box(-190, -44, 380, 88, 4), '#35c56b', 2.5); words('YES! LOCK 10', 0, -8, 47, '#fff', { edge: 7, high: 0 }); words('(years)', 0, 29, 15, '#1c6b3a', { high: 0 }); }, 0, s); words('no thanks', 0, 584, 24, '#a5936a', { high: 0 }); }
      else for (const [i, t] of ['1. draw a coin', '2. write a plan', '3. get rich'].entries()) { cut(box(-226, 376 + i * 82, 44, 44, 1), '#fff', 1); if (i < 2) line([[-216, 398 + i * 82], [-204, 410 + i * 82], [-184, 380 + i * 82]], '#35c56b', 8); words(t, -160, 400 + i * 82, 36, INK, { align: 'left', high: 0 }); }
    } },
    // It does exactly what it says. prop padlock opens 1 lifts the shackle, one day
    padlock: { z: 7, draw(p) {
      const up = clamp(+p.get('opens', 0) || 0), [a, b = ''] = p.get('says', '').split('|');
      at(0, 430, () => {
        at(0, -up * 46, () => { for (const [w, c] of [[50, INK], [38, '#c9ced9'], [12, '#f4f6fa']]) line([[-84, 0], [-84, -84], [-84, -176, 0, -176], [84, -176, 84, -84], [84, up > .1 ? -40 : 0]], c, w); });
        cut(box(-164, -30, 328, 236, 4), '#f2b632', 5); rect(-150, -18, 300, 20, '#ffe08a'); rect(-150, 178, 300, 16, '#c98a1c');
        for (const x of [-138, 138]) for (const y of [20, 162]) cut(oval(x, y, 9), '#c98a1c', .5);
        if (a) { words(a, 0, 58, 44, INK, { high: 0 }); words(b, 0, 124, 66, INK, { high: 0 }); } else { fill(oval(0, 66, 28), INK); fill(poly([[-14, 74], [14, 74], [24, 146], [-24, 146]], 0), INK); }
      }, 0, lands(p));
    } },
    // Has no idea what a coin is either
    pigeon: { z: 4.6, draw(p) {
      const peck = clamp(sin(p.t * 1.7) * 6 - 4.6), step = sin(p.t * 5) * 3;
      at(0, 720, () => {
        for (const x of [-10, 12]) { line([[x, -34], [x, -2]], '#ff8a6a', 5); line([[x - 14, 0], [x, -4], [x + 6, 0]], '#ff8a6a', 5); }
        cut(blob([[84, -52], [40, -86], [-22, -90], [-50, -62], [-30, -34], [30, -30]]), '#8f98b3', 1.5); cut(blob([[92, -50], [30, -78], [-8, -68], [10, -44], [52, -42]]), '#717a98', .8); for (const x of [40, 60]) line([[x, -66], [x - 10, -44]], '#3f4663', 6);
        at(-36, -78, () => { cut(blob([[-22, 14], [-20, -30], [2, -50], [24, -28], [26, 16], [0, 26]]), '#6b7596', 1); line([[-18, 6], [2, 14, 22, 4]], '#5fb39a', 9); line([[-17, 16], [4, 24, 22, 14]], '#a889d0', 6); fill(poly([[-19, -28], [-46, -18], [-17, -16]], 0), '#ffd9a0'); fill(oval(-6, -30, 8), '#ff9a3c'); fill(oval(-7, -30, 4), INK); }, -peck * 1.1 + step * .012);
      }, 0, 1.15);
    } },
  },
  wear: { // Much Burger, but he only just started
    firstday: { body(p) { cut(both([[0, -100], [30, -102], [50, -62], [52, -16], [0, -10]]), '#d8322f', .8); cut(both([[0, -102], [18, -104], [8, -86], [0, -80]]), '#fff1dc', .4); cut(box(8, -72, 36, 24, 1), '#fffaf0', .4); read('trainee', 26, -64, 9, '#33222b', p); read('day 1', 26, -54, 8, '#d8433f', p); } },
  },
  items: { // dinner
    ketchup: { draw() { at(6, 62, () => { cut(poly([[-22, -34], [22, -36], [24, 34], [-21, 35]], 2), '#e5484d', 1); rect(-19, -30, 38, 7, '#fff1dc'); rect(-18, 24, 36, 6, '#fff1dc'); fill(blob([[0, -14], [12, 4], [0, 16], [-12, 4]]), '#fff1dc'); cut(blob([[14, -38], [26, -52], [36, -40], [26, -30]]), '#c9302f', .4); }, PI); } },
  },
});
