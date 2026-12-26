// Everything the show knows how to put on stage. The engine fills this with its own things and a pack adds more, in exactly
// the same way, so nothing built in is special.
export const KIT = {}; for (const k of 'scenes props cast wear items effects sounds tunes moods poses commands verbs bits'.split(' ')) KIT[k] = Object.create(null);
export const packs = [];
// Short names go to whoever came first: the show itself, then packs in the order they are used. Everything in a pack also
// answers to its full name, like mars/rocket, so two makers can both have a rocket.
export function add(pack) {
  if (pack.name) packs.push({ name: pack.name, by: pack.by || '' });
  for (const k in KIT) for (const n in pack[k]) { KIT[k][n] ??= pack[k][n]; if (pack.name) KIT[k][pack.name + '/' + n] ??= pack[k][n]; }
}
// A second rock is still a rock: rock2 is drawn as rock
export const known = (kind, name) => KIT[kind][name] || KIT[kind][name.replace(/\d+$/, '')];
