// An example of a whole new character. Copy this file, rename everything, and make somebody of your own.
//
// Wants:       to deliver one letter that makes somebody happy.
// Is wrong:    he reads them first, "to be ready".
// Talks:       like a form. "one letter. two problems."
// Problem for: Toby, who gets all the letters.
// Soft thing:  he keeps the one nobody claimed, in case they come back.
const { cut, blob, box, at, line, read, words } = park;

park.add({
  name: 'postie', by: 'doginals.lol',
  cast: {
    postie: { skin: '#8a5a3c', pale: '#f4d9b8', ear: '#5f3b26', brow: '#d8b98a', big: .86, wear: ['postcap'], say: '#c9f0a0', voice: [178, .95, 'warm'] },
  },
  wear: {
    // The one thing you know him by: a cap that is a little too important
    postcap: { head: (p) => at(2, -50, () => { cut(blob([[-50, 2], [-44, -26], [-8, -38], [34, -34], [54, -8], [48, 6]]), '#4cb3e8'); cut(blob([[-24, -8], [-74, -4], [-84, 10], [-22, 10]]), '#33222b', .6); read('POST', 4, -13, 19, '#fffaf0', p); }) },
  },
  props: {
    // prop mailbox at 900 · prop mailbox full 1
    mailbox: { z: 1.2, draw(p) {
      cut(box(-12, 560, 24, 166), '#8a5a3c');
      if (p.get('full')) for (const [x, turn] of [[-34, -.3], [4, .1], [38, .35]]) at(x, 458, () => cut(box(-30, -34, 60, 44, 2), '#fffaf0', 1), turn);
      cut(blob([[-86, 566], [-86, 494], [-50, 462], [50, 462], [86, 494], [86, 566]]), '#d8433f', 2);
      line([[-52, 510], [52, 510]], '#33222b', 7); words('BILLS', 0, 542, 28, '#fffaf0', { high: 0 });
    } },
  },
});
