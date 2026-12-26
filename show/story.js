// Reads an episode, one plain line per thing that happens, and turns it into a timeline that can be looked at from any
// moment. Nothing here draws or makes sound, so it also runs in Node.
import { KIT, known } from './kit.js';
import { beatsIn, lengthOf } from './tongue.js';
const { min, max, abs, sin, cos } = Math;
export const mix = (a, b, k) => a + (b - a) * k;
export const clamp = (x, a = 0, b = 1) => max(a, min(b, x));
export const ease = (k) => (k = clamp(k)) * k * (3 - 2 * k);

// How a face looks: lid, brow (up in the middle is sad), mouth curve, mouth open, ears down, pupil size, closed happy eyes,
// tears, and any extras: stars hearts coins spiral for eyes, sweat blush tongue teeth raise (one brow) twitch wobble, and
// for anyone in sunglasses peek or up
export const MOODS = {
  calm: [.18, 0, .35, 0, 0, 1, 0, 0], happy: [0, 0, 1, .35, 0, 1.1, 1, 0], glad: [.05, 0, .9, 0, 0, 1.15, 0, 0], sad: [.34, -1, -.75, 0, .8, 1.1, 0, 0],
  cry: [.4, -1, -1, .25, 1, 1.1, 0, 1], shock: [0, -.3, -.2, .75, -.15, .5, 0, 0], blank: [.3, 0, 0, 0, .25, .5, 0, 0], smug: [.5, .3, .75, 0, 0, 1, 0, 0],
  angry: [.3, 1, -.7, 0, .4, .8, 0, 0], worried: [.05, -.8, -.4, 0, .45, .75, 0, 0], sleepy: [.72, -.1, .1, 0, .4, 1, 0, 0], hype: [0, -.2, 1, .9, -.1, 1.2, 0, 0], asleep: [1.1, 0, .4, 0, .5, 1, 0, 0, 'snore'],
  side: [.42, .2, -.1, 0, .1, .9, 0, 0, 'raise peek', -1, 0], suspicious: [.55, .5, -.35, 0, 0, .75, 0, 0, 'raise peek'], confused: [.05, -.3, -.15, .1, .1, .9, 0, 0, 'raise'], deadpan: [.46, 0, -.12, 0, .2, .85, 0, 0, '', 0, 0],
  gulp: [0, -.7, -.5, 0, .5, .45, 0, 0, 'sweat wobble up'], scream: [0, -.6, -.5, 1.15, -.2, .32, 0, 0, 'sweat up wobble'], twitch: [.3, .1, .2, 0, .3, .4, 0, 0, 'twitch wobble', 0, 0], hopeful: [0, -.6, .3, 0, .1, 1.3, 0, 0, 'shine'],
  teary: [.1, -.9, .55, 0, .6, 1.35, 0, .4, 'shine blush'], proud: [1.1, .1, .9, 0, -.1, 1, 0, 0, 'blush'], love: [0, 0, 1, .3, 0, 1, 0, 0, 'hearts blush'], starry: [0, -.2, 1, .5, -.15, 1, 0, 0, 'stars blush'], rich: [0, -.2, 1, .8, -.15, 1, 0, 0, 'coins tongue'], dizzy: [0, -.3, -.3, .4, .6, 1, 0, 0, 'spiral tongue'],
  // When it really hurts. The last number is how red he goes, below nothing he goes grey
  seething: [.2, 1.1, -.5, 0, .5, .5, 0, 0, 'teeth twitch bloodshot', .1, .1, .45], furious: [.12, 1.5, -1, 0, .7, .4, 0, 0, 'teeth veins bloodshot steam wobble', .1, .1, 1], rage: [0, 1.5, -1, 1.5, .8, .3, 0, 0, 'maw veins bloodshot steam wobble', .1, .1, 1],
  sobbing: [.75, -1.4, -1, 1, 1, 1, 0, 1, 'fountain wobble maw', 0, 0, .2], hollow: [.12, -.6, -.6, .5, 1, .22, 0, 0, 'bags', 0, 0, -1], cope: [.05, -.9, 1.1, 0, .3, .4, 0, 0, 'teeth twitch sweat', .2, 0, 0],
};
Object.assign(KIT.moods, MOODS, { mad: MOODS.angry, crying: MOODS.cry, scared: MOODS.scream, shocked: MOODS.shock, excited: MOODS.hype, confident: MOODS.smug, pissed: MOODS.furious, raging: MOODS.rage, despair: MOODS.hollow, dead: MOODS.hollow, bawling: MOODS.sobbing, coping: MOODS.cope }); // what people type first
const FACE = ['lid', 'brow', 'smile', 'open', 'ears', 'pupil', 'joy', 'tears', 'extra', 'px', 'py'];
const ARMS = { down: [.12, .12], up: [2.5, 2.5], wave: [.12, 2.5], type: [.75, .75], pat: [.12, .95], shrug: [1.25, 1.25], hold: [.12, 1.35] };
Object.assign(KIT.poses, ARMS);
const BODY = { stands: 0, sits: 1, lies: 2 };

export function story(text) {
  const tracks = {}, lines = [], sounds = [], cards = [], memes = [], candles = [], jumps = [], effects = [], tunes = {}, problems = [], cast = new Set();
  const meters = {}, smashes = [], emits = []; let t = 0, pace = 1.2, poster = 4.1, spoken = 'en', count = 0, joke = 'not financial advice.', title = '', price = 50;
  // A track is one thing that changes: where Doge is, how far his ears are down
  const at = (key, when = t, none = 0) => {
    const list = tracks[key]; let s;
    if (list) for (let i = list.length; i--;) if (list[i].t <= when) { s = list[i]; break; }
    if (!s) return none;
    if (!s.dur || typeof s.v !== 'number' || when >= s.t + s.dur) return s.v;
    const k = (when - s.t) / s.dur;
    return mix(s.from, s.v, s.even ? k : ease(k));
  };
  const last = (key, when) => { const l = tracks[key]; if (l) for (let i = l.length; i--;) if (l[i].t <= when) return l[i]; };
  const moving = (key, when) => { const s = last(key, when); return s && s.even && when < s.t + s.dur && s.from !== s.v ? s : 0; };
  const set = (key, v, dur = 0, even = 0) => (tracks[key] ??= []).push({ t, v, dur, even, from: at(key, t, typeof v === 'number' ? v : 0) });
  // Where something is, also when it rides on something else. Things on stage have a # in front, puppets do not.
  const where = (key, when = t, deep = 0) => {
    const host = at(key + '.ride', when, ''); if (!host || deep > 4) return { x: at(key + '.x', when), y: at(key + '.y', when), turn: at(key + '.turn', when), size: at(key + '.size', when, 1) };
    const h = where(host, when, deep + 1), seat = (host[0] === '#' && known('props', host.slice(1))?.seat) || (key[0] === '#' || at(key + '.free', when) ? { x: 0, y: -190 } : { x: 84, y: -128, size: .42 }), a = h.turn, k = h.size, x = (seat.x + at(key + '.dx', when)) * k, y = (seat.y - at(key + '.dy', when)) * k;
    return { x: h.x + x * cos(a) - y * sin(a), y: h.y + x * sin(a) + y * cos(a), turn: a + at(key + '.tilt', when), size: k * (seat.size || 1) * at(key + '.size', when, 1), host };
  };
  const named = (w) => (tracks['#' + w] ? '#' + w : w), there = (w) => { if (!tracks['#' + w] && !tracks[w + '.x'] && !tracks[w + '.ride']) trouble(`${w} is not on stage yet.`, 'stage', w); return named(w); }, spot = (w) => (isNaN(w) ? where(there(w)).x : +w);
  const place = () => KIT.scenes[at('scene')?.name] || {};
  const rows = [], marks = [], seen = []; let row = 0; // when each line happens, what is wrong with it, and who it is about
  const trouble = (why, kind, name) => { problems.push(`line ${row}: ${why}`); marks.push({ row, why, kind, name }); }, num = (w) => (w === undefined || isNaN(w) ? (trouble(w === undefined ? 'a number is missing here.' : `${w} should be a number.`), 0) : +w), need = (kind, name, what) => { if (name && !known(kind, name)) trouble(`no ${what} called ${name}. Is its pack loaded?`, kind, name); };

  const commands = {
    title: (r) => { title = r; }, language: (r) => { spoken = r.split(' ')[0].toLowerCase(); }, // what is spoken, when it is not English: language es
    credit: (r) => { joke = r; },
    scene: (r) => { // a new place: everyone leaves
      const [name, ...flags] = r.split(/[ ,]+/); need('scenes', name, 'place'); if (name === 'split') flags.forEach((f) => need('scenes', f, 'place')); set('sides', ''); if (name === 'title' || name === 'end') { set('label', ''); commands.meter('off'); } for (const e of [...effects, ...emits]) e.end = min(e.end, t); if (tracks.pip) set('pip', '');
      for (const c of cast) { set(c + '.on', 0); for (const [k, v] of [['ride', ''], ['size', 1], ['turn', 0]]) if (tracks[c + '.' + k]) set(c + '.' + k, v); }
      for (const k in tracks) if (/^#[\w/]+$/.test(k)) set(k, 0);
      set('scene', { name, flags, t }); set('cam.x', 800); set('cam.y', 450); set('cam.w', 1600); set('follow', '');
    },
    prop: (r, long) => {
      const [name, how, x, y] = r.split(' '), k = '#' + name; need('props', name, 'thing');
      if (how === 'gone') set(k, 0);
      else if (how === 'to') { set(k + '.x', +x, long || 1, 1); if (y) set(k + '.y', +y, long || 1, 1); }
      else if (how === 'at') { set(k, 1); set(k + '.since', t); set(k + '.x', num(x ?? 0)); if (y || tracks[k + '.y']) set(k + '.y', +(y ?? 0)); for (const [q, v] of [['turn', 0], ['size', 1], ['open', 0], ['ride', '']]) if (tracks[k + '.' + q]) set(k + '.' + q, v); }
      else if (how === 'flies') { const go = t, far = long || .8, y0 = at(k + '.y'), y1 = +(r.split(' ')[4] ?? y0), top = min(y0, y1) - 220, x0 = where(k).x, x1 = spot(r.split(' ')[3]); for (let i = 1; i < 13; i++) { const q = i / 12; t = go + far * (i - 1) / 12; set(k + '.x', x0 + (x1 - x0) * q, far / 12, 1); set(k + '.y', (1 - q) ** 2 * y0 + 2 * q * (1 - q) * top + q * q * y1, far / 12, 1); } t = go; } // thrown in a curve
      else if (how === 'on') { set(k, 1); set(k + '.since', t); set(k + '.ride', there(x)); }
      else if (how === 'opens' || how === 'closes') { set(k + '.open', +(how === 'opens'), long ?? .4); const s = known('props', name)?.door?.sound; if (s) sounds.push({ t, k: 'fx', name: s }); }
      else if (how === 'turns') set(k + '.turn', +x / 57.3, long || 0);
      else if (how) set(k + '.' + how, x === undefined ? 1 : isNaN(x) ? r.split(' ').slice(2).join(' ') : +x, long || 0); // anything else is up to the thing: prop rocket fire 1
    },
    camera: (r, long = 0) => {
      const [how, a, b, c] = r.split(' '), go = (x, y, w) => { set('cam.x', x, long); set('cam.y', y, long); set('cam.w', w, long); set('follow', ''); };
      const head = (n) => { const w = where(named(n)); return 720 + w.y - w.size * (named(n)[0] === '#' ? 100 : at(n + '.body') === 2 ? 60 : 175); }, mid = (n) => where(named(n)).x, big = (n) => (named(n)[0] === '#' ? 1 : min(3, where(n).size));
      if (/^(close|medium|follow)$/.test(how)) there(a);
      if (how === 'wide') go(800, 450, 1600);
      else if (how === 'close') go(mid(a) + 10, head(a) + 12, 500 * big(a));
      else if (how === 'medium') go(mid(a), head(a) + 40, 860 * big(a));
      else if (how === 'two') { const x = spot(a), y = spot(b); go((x + y) / 2, 560, max(720, abs(x - y) * 1.35 + 420)); }
      else if (how === 'follow') { set('follow', named(a)); set('cam.w', +(b || 900), long); }
      else go(num(how), num(a), +b || 900);
    },
    shake: (r) => { set('shake', +r || 1); set('shaken', t); },
    crowd: (r) => { if (r !== 'party' && !KIT.moods[r]) trouble(`no face called ${r}.`, 'moods', r); set('crowd', r); },
    music: (r) => { if (r !== 'off' && !new RegExp(`^\\s*tune\\s+${r.replace(/\W/g, '.')}\\s`, 'm').test(text)) need('tunes', r, 'music'); sounds.push({ t, k: 'music', name: r }); },
    effect: (r, long) => { const [name, how, x, y] = r.split(' '); need('effects', name, 'effect'); if (how === 'off') { for (const e of effects) if (e.name === name) e.end = min(e.end, t); } else effects.push({ name, t, end: long || how === 'at' ? t + (long || .6) : 1e9, x: +(x ?? 800), y: +(y ?? 450) }); },
    use: () => {}, image: () => {}, dogepark: () => {}, // loaded before the story starts
    sound: (r) => { need('sounds', r, 'sound'); sounds.push({ t, k: 'fx', name: r }); },
    tune: (r) => { const [n, ...rest] = r.split(' '); tunes[n] = rest.join(' '); },
    level: (r) => { set('label', r === 'off' ? '' : r); if (r !== 'off') sounds.push({ t, k: 'fx', name: 'pop' }); }, // stays in the corner: level 2: The Dip | couches: 0
    meter: (r, long = .5) => { if (r === 'off') return Object.keys(meters).forEach((m) => set(m, -1)); const [, name, n] = r.match(/^(.*?)\s*(-?[\d.]+|off)?$/); { const k = 'meter ' + name; meters[k] = name; if (n === 'off') set(k, -1); else set(k, +n, at(k, t, -1) < 0 ? 0 : long); } }, // meter sanity 80
    snap: (r) => { commands.camera('close ' + r); set('shake', .7); set('shaken', t); sounds.push({ t, k: 'fx', name: 'slam' }); }, // the sudden zoom on a face
    sides: (r) => set('sides', r === 'off' ? '' : r), // names for the two halves of scene split
    poster: () => { poster = t; }, // this moment is the picture people see before they press play
    card: (r, long = 1.7) => { cards.push({ t, end: t + long, text: r }); t += long; },
    meme: (r, long = 2.2) => { const m = r.match(/^(.*?)(?: at (\d+) (\d+))?$/); memes.push({ t, end: t + long, text: m[1], x: m[2] ? +m[2] : -1, y: +m[3] }); },
    wait: (r) => { if (isNaN(r) && !tracks[r + '.x']) return trouble(`wait for a number of seconds, or for somebody on stage. ${r} is neither.`); t += isNaN(r) ? max(0, ((s) => (s ? s.t + s.dur - t : 0))(moving(r + '.x', t))) : +r * (/^(title|end)$/.test(at('scene')?.name) ? 1 : pace); },
    pace: (r) => { pace = num(r) || 1; }, // 1 is quick, 1.2 is normal, 1.5 is slow
    // The candle that ends everything: falls through the screen, and the desk
    crash: () => { sounds.push({ t, k: 'fx', name: 'whistle' }); t += .3; smashes.push(t); candles.push({ t, dur: .16, from: price, to: price = 3 }); t += .16; sounds.push({ t, k: 'fx', name: 'smash' }); set('shake', 2.4); set('shaken', t); t += .3; },
    paper: (r) => { const n = { flat: 0, normal: 1, old: 2 }[r]; if (n === undefined) return trouble('paper is flat, normal or old.'); set('paper', n); }, // old is for things that happened long ago
    fade: (r, long = .5) => { set('fade', r === 'out' ? 1 : 0, long); if (r === 'out') t += long; },
    chart: (r, long = .7) => { // chart 50 starts there, chart -20 draws a candle
      if (!/^[-+]/.test(r)) { price = num(r); candles.push({ t, dur: 0, from: price, to: price, start: 1 }); return; }
      candles.push({ t, dur: long, from: price, to: price += num(r) }); sounds.push({ t, k: 'candle', up: +r > 0, dur: long, size: abs(+r) }); t += long;
    },
    candle: (r, long = 1.5) => set('god', num(r), long),
    // ── Motion: anybody or anything, from here to there, eased. y below 0 is up. The script does not wait, wait does
    ride: (r) => { const [n, host, dx, dy, tilt] = r.split(' '); if (!host) return trouble('ride who on what: ride doge rocketship'); there(host); const k = tracks['#' + n] ? '#' + n : n; if (k[0] === '#') set(k + '.ride', named(host)); else { cast.add(n); acts.rides(n, [host]); } set(k + '.free', 1); set(k + '.dx', +dx || 0); set(k + '.dy', +dy || 0); set(k + '.tilt', (+tilt || 0) / 57.3); }, // rides along, wherever it goes: ride doge rocketship 0 20 -10
    dismount: (r) => { const k = there(r); if (k[0] === '#') { const w = where(k); set(k + '.ride', ''); set(k + '.x', w.x); set(k + '.y', w.y); } else land(r); set(k + '.free', 0); },
    glide: (r, long = 1) => { const [n, x, y] = r.split(' '), k = there(n); if (at(k + '.ride', t, '')) commands.dismount(n); set(k + '.x', spot(x), long); if (y !== undefined) set(k + '.y', num(y), long); }, // glide rocketship 1400 -900 over 3
    arc: (r, long = 1.2) => { const [n, x, y, high] = r.split(' '), k = there(n); if (at(k + '.ride', t, '')) commands.dismount(n); const go = t, w = where(k), x0 = w.x, y0 = w.y, x1 = spot(x), y1 = y === undefined ? y0 : num(y), top = min(y0, y1) - (+high || 300); for (let i = 1; i < 17; i++) { const q = i / 16; t = go + long * (i - 1) / 16; set(k + '.x', x0 + (x1 - x0) * q, long / 16, 1); set(k + '.y', (1 - q) ** 2 * y0 + 2 * q * (1 - q) * top + q * q * y1, long / 16, 1); } t = go; }, // arc rocketship 2000 -1200 600 over 3
    spin: (r, long = .6) => { const [n, deg] = r.split(' '), k = there(n); set(k + '.turn', at(k + '.turn', t) + num(deg) / 57.3, long); },
    scale: (r, long = .5) => { const [n, s] = r.split(' '), k = there(n); set(k + '.size', num(s), long); }, // scale doge 3.5: a boss. scale doge .4: on a shoulder
    float: (r, long) => acts.floats(r.split(' ')[0], r.split(' ').slice(1), long), ghost: (r, long) => acts.ghosts(r.split(' ')[0], r.split(' ').slice(1), long), aura: (r) => acts.glows(r.split(' ')[0], r.split(' ').slice(1)),
    // Paper bits that come out of something: emit fire at rocketship 0 -10, emit coins 800 200 over 3, emit off
    emit: (r, long) => { const [kind, a, b, c, d] = r.split(' '); if (kind === 'off' || a === 'off') { for (const e of emits) if (kind === 'off' || e.kind === kind) e.end = min(e.end, t); return; } if (!known('bits', kind)) return trouble(`no bits called ${kind}. There are ${Object.keys(KIT.bits).filter((q) => !q.includes('/')).join(', ')}.`, 'bits', kind); const on = /^(at|on)$/.test(a) ? there(b) : ''; emits.push({ kind, t, end: long ? t + long : 1e9, on, x: on ? +(c || 0) : +(a ?? 800), y: on ? +(d || 0) : +(b ?? 450) }); },
    fx: (r, long) => { if (r !== 'off') return commands.effect(r, long); for (const e of effects) e.end = min(e.end, t); }, // the same as effect: fx hell, fx earthquake over 2. fx off ends every effect still on
    zoom: (r, long = .4) => commands.camera('close ' + r, long),
    pip: (r) => { if (r === 'off') return set('pip', ''); const [name, ...label] = r.split(' '); need('scenes', name, 'place'); set('pip', name + '|' + (label.join(' ') || 'LIVE')); }, // a small live picture of another place: pip lunar LIVE FROM THE MOON
    sting: (r) => { const s = { heaven: ['flash', 'choir'], hell: ['redflash', 'thunder'], scratch: ['freeze', 'scratch'], white: ['flash', 'whoosh'], red: ['redflash', 'boom'] }[r]; if (!s) return trouble('sting heaven, hell, scratch, white or red.'); effects.push({ name: s[0], t, end: t + (r === 'scratch' ? 1 : .7), x: 800, y: 450 }); sounds.push({ t, k: 'fx', name: s[1] }); if (r === 'hell' || r === 'red') { set('shake', 1.6); set('shaken', t); } if (r === 'scratch') t += .9 * pace; }, // a hard cut you can hear
  };
  const land = (n) => { if (at(n + '.ride', t, '')) { const w = where(n); set(n + '.ride', ''); set(n + '.x', w.x); set(n + '.y', 0); } };
  const acts = {
    rides: (n, a) => { if (!cast.has(a[0])) need('props', a[0], 'thing'); if (known('props', a[0])) there(a[0]); // another puppet carries it on the shoulder, small, like a bad idea
      set(n + '.on', 1); set(n + '.ride', named(a[0])); set(n + '.z', 2); },
    gets: (n) => land(n), // gets off
    wears: (n, a) => { if (a[0] === 'nothing') return set(n + '.wear', ''); a.forEach((w) => need('wear', w, 'outfit')); set(n + '.wear', a.join(' ')); },
    stays: (n, a) => { if (!/^(behind|front)$/.test(a[0])) trouble('stays behind, or stays front.'); set(n + '.z', { behind: .8, front: 3.5 }[a[0]] || 2); }, // behind the furniture, or in front of everybody
    size: (n, a, long) => set(n + '.size', num(a[0]), long || 0), turns: (n, a, long) => set(n + '.turn', num(a[0]) / 57.3, long || 0),
    rises: (n, a, long) => set(n + '.y', -num(a[0]), long || .5),
    // Walks to the door of something and is gone. These two take their time, the script waits for them.
    enters: (n, a) => { there(a[0]); const k = '#' + a[0], d = known('props', a[0])?.door || { x: 0 }, to = where(k).x + d.x * where(k).size, far = abs(to - where(n).x) / 270; commands.prop(a[0] + ' opens'); acts.walks(n, [to]); t += max(.45, far); set(n + '.z', .9); set(n + '.size', .8, .25); t += .15; commands.prop(a[0] + ' closes'); t += .4; set(n + '.on', 0); set(n + '.size', 1); set(n + '.z', 2); },
    exits: (n, a) => { there(a[0]); const k = '#' + a[0], d = known('props', a[0])?.door || { x: 0 }; commands.prop(a[0] + ' opens'); land(n); set(n + '.x', where(k).x + d.x * where(k).size); set(n + '.y', 0); set(n + '.z', .9); set(n + '.size', .85); set(n + '.body', 0); set(n + '.on', 1); t += .4; set(n + '.z', 2); set(n + '.size', 1, .25); t += .3; commands.prop(a[0] + ' closes'); },
    feels: (n, mood, long) => { set(n + '.felt', t); const m = KIT.moods[mood]; FACE.slice(0, 9).forEach((f, q) => set(n + '.' + f, m[q] ?? '', long ?? .12)); for (const q of [9, 10]) if (q in m) set(n + '.' + FACE[q], m[q], .12); if (m[11] || tracks[n + '.red']) set(n + '.red', m[11] || 0, long ?? (m[11] ? .35 : .2)); },
    peeks: (n) => acts.feels(n, 'side'),
    takes: (n) => { const go = t; acts.looks(n, ['away']); acts.feels(n, 'deadpan'); t = go + .45; sounds.push({ t, k: 'fx', name: 'gasp' }); acts.feels(n, 'scream'); acts.looks(n, ['ahead']); jumps.push({ n, t, long: .4, high: 74 }); t = go; }, // a double take
    at: (n, a) => { set(n + '.on', 1); if (at(n + '.ride', t, '')) set(n + '.ride', ''); if (a[0] === 'desk' && place().desk) { const d = place().desk; set(n + '.x', d.x); set(n + '.y', d.y); set(n + '.size', d.size); set(n + '.z', 2); set(n + '.body', 0); } else if (a[0] === 'desk') { set(n + '.x', 560); set(n + '.y', -46); set(n + '.z', .5); set(n + '.body', 1); } else { set(n + '.x', spot(a[0])); set(n + '.y', 0); set(n + '.z', 2); set(n + '.body', 0); } acts.paws(n, [a[0] === 'desk' ? 'type' : 'down']); if (a[1]) acts.faces(n, [a[1]], 0); },
    on: (n, a) => { set(n + '.on', 1); set(n + '.x', spot(a[0]) + +(a[1] || 0)); set(n + '.y', known('props', a[0])?.top ?? -88); set(n + '.z', 2); set(n + '.body', 1); acts.paws(n, ['down']); },
    walks: (n, a, long, speed = 270) => { land(n); const to = spot(a[a.length - 1]), from = at(n + '.x'); set(n + '.on', 1); set(n + '.dir', to < from ? -1 : 1, .18); set(n + '.x', to, long || abs(to - from) / speed, 1); set(n + '.run', +(speed > 400)); },
    runs: (n, a, long) => acts.walks(n, a, long, 640),
    leaves: (n) => set(n + '.on', 0),
    faces: (n, a, long = .18) => set(n + '.dir', a[0] === 'left' ? -1 : a[0] === 'right' ? 1 : spot(a[0]) < at(n + '.x') ? -1 : 1, long),
    looks: (n, a) => { const p = { ahead: [0, 0], away: [-1, 0], up: [.3, -1], down: [.3, 1], us: [-.35, .1], back: [-1, .2], left: [-at(n + '.dir', t, 1), .1], right: [at(n + '.dir', t, 1), .1] }[a[0]] || [abs(spot(a[1] || a[0]) - at(n + '.x')) < 1 ? 0 : (spot(a[1] || a[0]) < at(n + '.x') ? -1 : 1) * at(n + '.dir', t, 1), .1]; set(n + '.px', p[0], .15); set(n + '.py', p[1], .15); },
    paws: (n, a) => { if (!KIT.poses[a[0]]) trouble(`no way to hold paws called ${a[0]}.`, 'poses', a[0]); const p = KIT.poses[a[0]] || ARMS.down; set(n + '.a0', p[0], .15); set(n + '.a1', p[1], .15); set(n + '.busy', a[0]); },
    holds: (n, a) => { if (a[0] !== 'nothing') need('items', a[0], 'thing to hold'); set(n + '.item', a[0] === 'nothing' ? '' : a[0]); acts.paws(n, [a[0] === 'nothing' ? 'down' : 'hold']); },
    screams: (n) => { acts.feels(n, 'rage'); speak(n, 'AAAAAAAAAAAA!!'); },
    slams: (n, a) => { const go = t; for (let i = 0; i < +(a[0] || 3); i++) { t = go + i * .34; set(n + '.a0', 2.3, .14); set(n + '.a1', 2.3, .14); t += .16; set(n + '.a0', .5, .07); set(n + '.a1', .5, .07); t += .07; sounds.push({ t, k: 'fx', name: 'slam' }); set('shake', .8); set('shaken', t); } t += .15; }, // both paws on the desk
    jumps: (n, a) => { const c = +(a[0] || 1), g = place().gravity || 1; for (let i = 0; i < c; i++) jumps.push({ n, t: t + i * (.4 / g + .02), long: .4 / g, high: 74 / g }); },
    dances: (n) => set(n + '.dance', 1), stops: (n) => set(n + '.dance', 0),
    tilts: (n, a) => set(n + '.tilt', +(a[0] || 0) / 57, .25),
    // One doll, anything: doge floats, doge ghosts .6, doge glows gold (holy, hell, neon, green, blue or #colour), off to stop
    floats: (n, a, long) => set(n + '.float', a[0] === 'off' ? 0 : +(a[0] || 1), long ?? .6),
    ghosts: (n, a, long) => set(n + '.ghost', a[0] === 'off' ? 0 : +(a[0] || .6), long ?? .4),
    glows: (n, a) => set(n + '.aura', a[0] === 'off' ? '' : a[0] || 'gold'),
  };

  // What a pack's own commands and verbs may use. do() runs any normal script line.
  const api = { get t() { return t; }, set t(v) { t = v; }, set, at, where, trouble, do: (l) => read(l), sound: (name, d = 0) => { need('sounds', name, 'sound'); sounds.push({ t: t + d, k: 'fx', name }); } };
  const NEEDS = /^(ride|dismount|glide|arc|spin|scale|float|ghost|aura|emit|fx|zoom|pip|sting|rides|wears|at|on|walks|runs|faces|looks|paws|holds|enters|exits|size|turns|rises|stays|scene|prop|camera|sound|music|effect|card|meme|wait|chart|candle|level|crowd|snap|title|pace|sides)$/;
  const read = (raw, i = row - 1, top = 0) => {
    row = i + 1; const line = raw.replace(/(^|\s)#.*/, '').trim(); if (!line) return;
    const said = line.match(/^(\+?)([\w/]+)( +thinks)?:\s*(.+)$/i); // toby thinks: only we hear this
    if (said) seen.push({ row, who: said[2].toLowerCase(), t, voice: 1, on: at(said[2].toLowerCase() + '.on'), scene: at('scene') }); // a voice from outside is fine, a page may still ask
    if (said) { speak(said[2].toLowerCase(), said[4], said[1], said[3] ? 1 : 0); if (top) lines.at(-1).n = count++; return; } // the n-th written line, for the other languages
    let long; const rest = line.replace(/\s+over\s+([\d.]+)$/, (_, n) => { long = +n; return ''; }), [first, ...words] = rest.split(/\s+/), key = first.toLowerCase();
    if (commands[key]) { if (!words.length && NEEDS.test(key)) return trouble(`${key} needs something after it.`); return commands[key](words.join(' '), long); }
    if (KIT.commands[key]) return KIT.commands[key](words, api, long);
    const act = words[0]?.toLowerCase();
    if (words.length < 2 && NEEDS.test(act)) return trouble(`${line} ... what?`);
    if (KIT.moods[act] || act in BODY || acts[act] || KIT.verbs[act]) cast.add(key); // a spelling mistake is not a new character
    if (!/^(wears|holds|leaves|stops|gets|size)$/.test(act)) seen.push({ row, who: key, t, on: at(key + '.on'), scene: at('scene') });
    if (KIT.moods[act]) return acts.feels(key, act, long);
    if (act in BODY) return set(key + '.body', BODY[act], .2);
    if (acts[act]) return acts[act](key, words.slice(1), long);
    if (KIT.verbs[act]) return KIT.verbs[act](key, words.slice(1), api, long);
    trouble(`the show does not know "${line}".`, 'line', act ? key + ' ' + act : key);
  };
  text.split('\n').forEach((l, i) => { rows[i] = t; try { read(l, i, 1); } catch (e) { trouble(`could not be read: ${e.message}`); } });

  // A line lasts as long as its barks, and never less than it takes to read
  function speak(who, words, over, mind = 0) {
    cast.add(who); const first = sounds.length;
    const start = t, list = words.split(/\s+/), when = [], loud = /!/.test(words), slow = /\.\.\.$/.test(words) ? 1.35 : 1; let at_ = t + .06;
    for (const w of list) {
      when.push(at_);
      const n = beatsIn(w), wow = /^w+o+w+\W*$/i.test(w);
      if (/(.)\1{3,}/i.test(w) && /[a-z]/i.test(w)) { const dur = clamp(w.length * .13, .9, 2.8); sounds.push({ t: at_, k: 'howl', who, dur, loud, oh: /o{3}/i.test(w) }); at_ += dur; } // NOOOOOO!! is one long scream
      else if (wow) { sounds.push({ t: at_, k: 'wow', who, loud }); at_ += .62; } else if (/[\p{L}\p{N}_]/u.test(w)) { const beats = [], word = { t: at_, k: 'word', who, w: w.toLowerCase(), beats, loud, soft: slow > 1, up: /\?/.test(w), far: when.length / list.length, last: when.length === list.length }; sounds.push(word); for (let q = 0; q < n; q++) { beats.push(at_ - word.t); sounds.push({ t: at_, k: 'bark', who, loud, up: /\?/.test(w) && q === n - 1, soft: slow > 1 }); at_ += (loud ? .125 : .15) * slow * (1 + (pace - 1) * .4); } word.dur = at_ - word.t; } else at_ += .3;
      at_ += (/[.?!]$/.test(w) ? .22 : /,$/.test(w) ? .14 : .035) * pace;
    }
    const end = max(at_ + .35 + (pace - 1) * 1.4, start + (.7 + lengthOf(words) * .043) * pace); // time to read it, and to see the face after
    lines.push({ t: start, end, who, list, when, done: at_, mind });
    if (mind) for (let i = first; i < sounds.length; i++) sounds[i].mind = 1; // no mouth moves and nobody turns around
    if (!over) t = end;
  }
  // Every new scene starts empty, so it is easy to give a face to somebody who has not come in
  const notes = [], said = new Set(); for (const s of seen) if (s.scene && cast.has(s.who) && !(s.voice && known('cast', s.who))) { const next = (tracks.scene.find((q) => q.t > s.t || q.v.t > s.scene.t) || { t: 1e9 }).t, id = s.who + s.scene.t + s.voice; if (!said.has(id) && !s.on && !(tracks[s.who + '.on'] || []).some((q) => q.v && q.t >= s.t && q.t < next)) { said.add(id); notes.push({ row: s.row, who: s.who, voice: s.voice, why: `${s.who} is not in this scene yet.` }); } }
  return { able: [commands, acts, BODY].map((o) => Object.keys(o)), rows, marks, notes, smashes, emits, title, spoken, joke, poster, meters, end: t, things: Object.keys(tracks).filter((k) => /^#[\w/]+$/.test(k)), at, last, where, effects, moving, lines, sounds, cards, memes, candles, jumps, tunes, problems, cast: [...cast] };
}
