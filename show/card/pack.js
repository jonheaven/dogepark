// The title card: the show's parent inscription. Its picture is doge-park.webp, cut 900 by 900 from the middle of card.park at 1 second.
const { X, blob, cut, at, words, flat, poly, TAU, hash, sin } = park;
const cloud = (x, y, s) => at(x, y, () => cut(blob([[-90, 20], [-70, -20], [-30, -26], [0, -56], [46, -30], [86, -14], [92, 22], [0, 30]]), '#fffdf4', 2), 0, s);
const L = -700, COL = ['#fff8e6', '#ff5a5f', '#3ec6ff', '#fff8e6', '#ff8ad4', '#fff8e6', '#ff5a5f', '#7be07b'];
const row = (t, x, step, y, size, k) => [...t].forEach((c, i) => words(c, x + i * step, y, size, COL[i + k], { edge: size * .13, high: 3, turn: (hash(i + k + 3) - .5) * .2 }));
park.add({ name: 'titlecard', by: 'doge park', scenes: { card: { draw() {
  flat('#ffcf5c', -600, 2100); X.fillStyle = '#ffbd3d'; for (let i = 0; i < 14; i++) at(800, 600, () => X.fill(poly([[0, 0], [-190, -1700], [190, -1700]], 0)), i / 14 * TAU + .1);
  cloud(415, 330, .8); cloud(1195, 350, .85);
  cut(blob([[L, 860], [-100, 640], [400, 590], [800, 566], [1200, 590], [1700, 640], [2300, 860], [2300, 1500], [L, 1500]]), '#7cc56f', 3);
  park.tree(405, 660, .8); park.tree(1200, 660, .85);
  row('DOGE', 516, 190, 146, 212, 0); row('PARK', 554, 164, 338, 160, 4);
  cut(blob([[L, 1500], [L, 700], [400, 684], [800, 694], [1200, 682], [2300, 700], [2300, 1500]]), '#5fae52', 2);
  words('do only good everyday', 800, 820, 62, '#fffbe8', { edge: 12, turn: -.012 });
} } } });
