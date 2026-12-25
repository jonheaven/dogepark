// Home life for Doge Park: the rooms a crypto bro actually lives in, plus the yard and the roof.
const { X, sin, hash, blob, both, oval, poly, box, cut, at, line, words, flat, shade, glow } = park;
const fill = (shape, colour) => { X.fillStyle = colour; X.fill(shape); };
const rect = (x, y, w, h, colour) => { X.fillStyle = colour; X.fillRect(x, y, w, h); };
const floor = (colour, dark) => { flat(colour, 640, 900); for (let i = 0; i < 5; i++) line([[-700, 672 + i * i * 14 + i * 22], [2300, 672 + i * i * 14 + i * 22]], dark, 4); };
const windowPane = (x, y, w, h, sky) => { cut(box(x, y, w, h), '#5d667a', 2); rect(x + 12, y + 12, w - 24, h - 24, sky); line([[x + w / 2, y + 12], [x + w / 2, y + h - 12]], '#5d667a', 6); };

park.add({
  name: 'life', by: 'doginals.lol',
  scenes: {
    bedroom: {
      draw(v) {
        const night = v.has('night');
        flat(night ? '#2a2740' : '#efe4d4', -600, 1240); floor(night ? '#3a3450' : '#c4a882', night ? '#2e2a42' : '#b39470');
        windowPane(1080, 140, 280, 240, night ? '#1a2048' : '#a8def5');
        if (night) for (let i = 0; i < 8; i++) fill(oval(1110 + hash(i) * 220, 170 + hash(i + 3) * 160, 3), '#fff6c8');
        cut(box(180, 430, 520, 210, 3), '#6b5344', 2); cut(box(200, 390, 480, 70, 2), '#8a6a52', 1.5); cut(box(230, 360, 160, 50, 2), '#fffaf0', 1);
        cut(box(760, 500, 90, 140, 2), '#5d667a', 1.5); rect(778, 518, 54, 36, night ? '#7dffb0' : '#9fd6e8');
        words(night ? '2:14' : '9:02', 805, 542, 18, night ? '#7dffb0' : '#33222b', { high: 0 });
        cut(box(80, 180, 160, 120, 2), '#fff6ea', 1.5); words('SOON', 160, 230, 36, '#d8433f', { high: 0 });
      },
      light(v) { if (v.has('night')) shade('#c8c4e0', () => glow(805, 536, 80, '#16323c')); },
    },
    kitchen: {
      draw() {
        flat('#f3e6c8', -600, 1240); floor('#d8c4a0', '#c4ae88');
        cut(box(80, 280, 520, 360, 2), '#e8dcc4', 2); rect(100, 300, 480, 18, '#c9b48a');
        for (const x of [140, 280, 420]) { cut(box(x, 340, 110, 90, 1), '#fffaf0', 1); cut(oval(x + 55, 385, 10), '#8a6a52', .4); }
        cut(box(700, 360, 280, 280, 2), '#c9ced9', 2); rect(720, 390, 240, 160, '#9fd6e8'); words('COLD', 840, 470, 28, '#2b6ea8', { high: 0 });
        cut(box(1080, 420, 360, 220, 2), '#8a5a3c', 2); rect(1100, 400, 320, 28, '#d8b98a');
        cut(oval(1240, 500, 36, 14), '#fffaf0', .6); fill(oval(1240, 496, 22, 8), '#7cc56f');
        cut(box(1280, 160, 80, 80, 2), '#7cc56f', 1); fill(oval(1320, 200, 22), '#5fae52');
      },
    },
    backyard: {
      draw(v) {
        flat('#8ec8f0', -600, 1240); flat('#7cc56f', 520, 200); floor('#6aaa58', '#5a9848');
        cut(box(40, 180, 420, 460, 2), '#e8d2a8', 2); cut(poly([[20, 190], [250, 40], [480, 190]]), '#c45a3a', 2); windowPane(160, 280, 160, 140, '#a8def5');
        for (let i = 0; i < 9; i++) cut(box(560 + i * 110, 380, 18, 280, 1), '#c4a070', 1);
        line([[560, 420], [1540, 420]], '#c4a070', 10); line([[560, 560], [1540, 560]], '#c4a070', 10);
        cut(oval(1280, 640, 70, 18), '#5a9848', .5); for (let i = 0; i < 5; i++) line([[1240 + i * 18, 640], [1236 + i * 18, 560 - i % 2 * 20]], '#4a8a3a', 6);
        if (v.has('night')) { /* flag only */ }
      },
      light(v) { if (v.has('night')) shade('#b8c0e0'); },
    },
    laundromat: {
      draw(v) {
        flat('#dfe8ee', -600, 1240); floor('#b8c0c8', '#a4acb4');
        for (let i = 0; i < 4; i++) { const x = 140 + i * 340; cut(box(x, 280, 280, 360, 2), '#e8eef2', 2); cut(oval(x + 140, 460, 78), '#8e97aa', 1.5); fill(oval(x + 140, 460, 58), v.t % 2 < 1 ? '#9fd6e8' : '#7eb8d0'); words('Ð', x + 140, 468, 28, '#fff', { high: 0 }); }
        cut(box(80, 140, 400, 80, 2), '#3a3f55', 1.5); words('MUCH WASH', 280, 188, 36, '#ffd75e', { high: 0 });
      },
    },
    rooftop: {
      draw(v) {
        const night = v.has('night');
        flat(night ? '#1a2048' : '#7eb8e8', -600, 1240); floor('#8a8680', '#76726c');
        for (let i = 0; i < 7; i++) { const x = 80 + i * 220, h = 80 + hash(i) * 140; cut(box(x, 640 - h, 160, h, 1), night ? '#2a3058' : '#9aa4b4', 1); if (night) for (let z = 0; z < 4; z++) rect(x + 20 + (z % 2) * 60, 660 - h + 20 + (z > 1 ? 40 : 0), 28, 24, '#ffd98a'); }
        cut(box(40, 560, 1520, 28, 1), '#6a6660', 1);
        words('MUCH VIEW', 800, 120, 40, night ? '#fff6c8' : '#fff', { edge: 8 });
      },
      light(v) { if (v.has('night')) shade('#c4c8e8'); },
    },
  },
});
