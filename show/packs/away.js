// Away places for Doge Park: beach, jungle, airport, vet, school, highway, mall. Same Tuesday, different room.
const { X, sin, hash, blob, both, oval, poly, box, cut, at, line, words, flat, shade } = park;
const fill = (shape, colour) => { X.fillStyle = colour; X.fill(shape); };
const rect = (x, y, w, h, colour) => { X.fillStyle = colour; X.fillRect(x, y, w, h); };
const floor = (colour, dark) => { flat(colour, 640, 900); for (let i = 0; i < 5; i++) line([[-700, 672 + i * i * 14 + i * 22], [2300, 672 + i * i * 14 + i * 22]], dark, 4); };
const tree = (x, y, s = 1) => at(x, y, () => { cut(box(-14, -80, 28, 90), '#6b432c', 1); cut(blob([[-90, -70], [-40, -160], [20, -180], [80, -140], [70, -60], [0, -40], [-70, -50]]), '#2f8a4a', 1.4); }, 0, s);

park.add({
  name: 'away', by: 'doginals.lol',
  scenes: {
    beach: {
      draw(v) {
        flat('#7ec8f0', -600, 1240); flat('#f0d48a', 500, 180); floor('#e8c878', '#d4b060');
        fill(blob([[-700, 560], [-200, 520], [400, 550], [1000, 510], [1600, 540], [2300, 520], [2300, 700], [-700, 700]]), '#4aa8d8');
        for (let i = 0; i < 8; i++) line([[-600 + i * 280, 580 + sin(v.t + i) * 8], [-480 + i * 280, 590]], '#bfeaf7', 5);
        cut(poly([[1180, 640], [1280, 420], [1380, 640]]), '#e8534a', 1.5); line([[1280, 420], [1280, 640]], '#fffaf0', 6);
        cut(oval(200, 180, 40), '#ffe08a', .5);
      },
    },
    jungle: {
      draw(v) {
        flat('#3d7a48', -600, 1240); floor('#4a6a38', '#3a5a2c');
        for (const [x, y, s] of [[80, 640, 1.2], [280, 620, .9], [520, 660, 1.4], [900, 630, 1.1], [1200, 650, 1.3], [1480, 620, 1]]) tree(x, y, s);
        for (let i = 0; i < 10; i++) line([[100 + i * 150, 200], [80 + i * 150, 420, 140 + i * 150, 520]], '#2a6a38', 8);
        fill(blob([[600, 700], [900, 680], [1100, 710], [900, 740], [620, 730]]), '#3a8ab0');
        if (v.t % 4 < 2) fill(oval(400 + sin(v.t) * 20, 300, 8, 5), '#e8534a');
      },
      sound({ noise, band, env }, a, b) { noise(a, b - a, band(a, 'bandpass', 1, [[0, 800], [b - a, 900]], env(a, [[0, 0], [.3, .04], [b - a, 0]]))); },
    },
    airport: {
      draw(v) {
        flat('#d8e4ee', -600, 1240); floor('#c0c8d0', '#a8b0b8');
        cut(box(80, 80, 1440, 200, 2), '#3a4a68', 2); words('VERY WAIT', 800, 160, 56, '#ffd75e', { high: 0 }); words(v.has('night') ? 'DELAYED' : 'ON TIME?', 800, 220, 28, '#fff', { high: 0 });
        for (let i = 0; i < 5; i++) { cut(box(120 + i * 280, 360, 200, 80, 2), '#5d667a', 1.5); rect(140 + i * 280, 380, 160, 40, '#9fd6e8'); }
        cut(box(200, 500, 1200, 40, 1), '#8e97aa', 1); for (let i = 0; i < 8; i++) cut(box(240 + i * 140, 470, 40, 30, 1), '#c9ced9', .8);
        cut(box(1180, 140, 280, 160, 2), '#a8def5', 1.5); cut(poly([[1220, 220], [1400, 180], [1420, 220], [1240, 250]]), '#fffaf0', 1);
      },
      light(v) { if (v.has('night')) shade('#c8cce0'); },
    },
    vet: {
      draw() {
        flat('#e8f2ea', -600, 1240); floor('#d0d8d0', '#bcc4bc');
        cut(box(80, 200, 360, 440, 2), '#fffaf0', 2); words('SUCH SHOT', 260, 280, 32, '#2b6ea8', { high: 0 });
        cut(box(160, 340, 200, 220, 2), '#c9ced9', 1.5); rect(180, 360, 160, 120, '#9fd6e8');
        cut(box(700, 480, 500, 160, 2), '#8e97aa', 2); rect(720, 500, 460, 20, '#d8dde6');
        cut(box(1280, 220, 200, 280, 2), '#e8534a', 1.5); words('+', 1380, 360, 80, '#fff', { high: 0 });
      },
    },
    school: {
      draw() {
        flat('#f0e6c8', -600, 1240); floor('#c4b48a', '#b0a078');
        cut(box(200, 80, 1200, 280, 2), '#3a5a40', 2); words('MUCH LEARN', 800, 180, 48, '#fff6c8', { high: 0 }); words('very homework', 800, 250, 28, '#d8e8c8', { high: 0 });
        for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) { cut(box(180 + i * 340, 420 + r * 140, 260, 100, 2), '#c4a070', 1.5); cut(box(220 + i * 340, 400 + r * 140, 80, 30, 1), '#8a6a42', 1); }
      },
    },
    highway: {
      right: 2800,
      draw(v) {
        flat('#8ec0e8', -800, 1600); flat('#7aaa58', 420, 200); flat('#5a5e66', 560, 400);
        for (let i = 0; i < 12; i++) { const x = ((i * 240 - v.t * 180) % 2880 + 2880) % 2880 - 400; rect(x, 700, 80, 14, '#f0e080'); }
        cut(box(200, 200, 280, 80, 2), '#3a5a40', 1.5); words('MUCH EXIT', 340, 248, 28, '#fff', { high: 0 });
        cut(poly([[1800, 640], [2100, 280], [2400, 640]]), '#6a8a58', 1.5);
      },
    },
    mall: {
      draw(v) {
        flat('#ece4f0', -600, 1240); floor('#d0c8d4', '#bcb4c0');
        for (let i = 0; i < 3; i++) { cut(box(100 + i * 480, 160, 420, 420, 2), '#fffaf0', 2); rect(120 + i * 480, 200, 380, 200, v.has('night') ? '#2a3058' : '#c8e0f0'); words(['SUCH SHOP', 'VERY DEAL', 'MUCH STUFF'][i], 310 + i * 480, 460, 28, '#5d4a68', { high: 0 }); }
        cut(box(200, 80, 1200, 50, 1), '#5d4a68', 1); words('THE MALL  (still open)', 800, 112, 28, '#ffd75e', { high: 0 });
      },
      light(v) { if (v.has('night')) shade('#d0cce0'); },
    },
  },
});
