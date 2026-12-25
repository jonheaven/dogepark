/** Words a place understands after its name. The show ignores any other one without a word, so the guide and the checker both use this. */
export const flagsOf = (s) => [...new Set([...(typeof s?.flags === 'string' ? s.flags.split(' ') : []), ...[...Object.values(s ?? {}).join(' ').matchAll(/\.has\(["'`](\w+)/g)].map((m) => m[1])])].filter(Boolean);
/** These two work everywhere, as a sound. */
export const HEARD = ['rain', 'birds'];
