# Making a pack

A pack adds places, things, characters, outfits, sounds or even new script lines. It is one small JavaScript file, inscribed once.
Any episode can then use it, for good, without asking you or us. `packs/mars.js`, `packs/everyday.js` and `packs/xmas.js` are full examples.

```js
const { cut, box, oval, words } = park;             // the paper tools

park.add({
  name: 'joes-diner', by: 'joe',                    // shown in the credits of every episode that uses it
  scenes: { diner: { draw(v) { park.flat('#ffd9a0', -600, 1240); park.flat('#8a5a3c', 640, 900); } } },
  props:  { table: { draw(p) { cut(box(-100, 600, 200, 24), '#d8433f'); cut(box(-10, 624, 20, 96), '#5d667a'); } } },
  cast:   { joe: { skin: '#b9693a', pale: '#ffe9cf', ear: '#7a4a30', wear: ['cap'], say: '#ffb38a', voice: [210, 1] } },
});
```

```
use INSCRIPTION_ID_OF_THE_PACK
scene diner
prop table at 900
joe at 700
joe: such soup.
```

How a character should look and behave is in `STYLE.md`. To check and watch a pack on your own computer: `node check.mjs my-pack.js` and
`node play.mjs --meet my-pack.js` in the Doge Park repo. Or paste it into a page as `<script type="text/doge-pack"> ... </script>`.

**Measures.** The stage is 1600 wide and 900 high, feet stand at 720, a puppet is about 200 tall. Things are drawn around x = 0.

| Part | What it is |
| --- | --- |
| `scenes` | `draw(v)`, and if you like `front(v)` (over the puppets), `light(v)` (colours everything), `sound(kit, from, to)`, `gravity` (.38 is Mars), `right: 2700` (a wide place). `v.has('night')` is a word after the scene name. The script writer finds those by itself; `flags: 'night'` names one it cannot see. `desk: { x, y, size }` is where `at desk` puts somebody |
| `props` | `draw(p)`. `p.get('fire')` reads whatever the script sets with `prop rocket fire 1`. `seat: { x, y, size, window }` lets somebody ride, `door: { x, sound }` lets them enter, `z` below 2 is behind the puppets |
| `cast` | Colours, `wear`, `big`, `voice: [pitch, loudness, kind]` (kinds: soft, gruff, tiny, cat, calm, warm, old, wobble, person, robot, moon, or your own `{ size, tune, breath, growl, wobble, rate, glide, body }`), `cat: 1`, or your own `draw(p)` |
| `wear` | `back`, `body`, `eyes` and `head`, each a drawing. Use `park.read(text, x, y, size, colour, p)` for letters, so they never come out mirrored |
| `items`, `effects`, `sounds`, `tunes` | Something in a paw, over the whole picture, one noise, one looping tune (`'80 lofi \| hum … \| keys … \| sub … \| drum …'`: an eighth note a step, chords as `c3+e3+g3`, lofi adds swing, tape and crackle) |
| `moods`, `poses` | More faces and arms |
| `commands`, `verbs` | New script lines: `countdown 3`, `doge plants flag`. `show.do('any script line')` runs a normal one |

**Names never clash.** Short names go to the show first, then to packs in the order they are used. Every name also works in full:
`prop joes-diner/table at 900`. So give your pack a name of its own.

**Packs can use packs:** `await park.use('INSCRIPTION_ID')` at the top.

**Pictures work too.** Someone who does not code can inscribe a PNG and write `image dog INSCRIPTION_ID 300`.

**A voice that really talks.** Chotu-TTS, KingNish's open text-to-speech library (on /library/kit), lets a line be spoken instead of mumbled. In the
script writer (/library/park) tap "Give everybody a voice", or pick one of seven voices under a line: it writes `aloud adam` above it and works out the sounds. A word that
comes out wrong is respelled there: `aloud adam hodl=hoddle`. On chain the line holds the sounds themselves, as below. It works for any character. The words come up as they are said, mouths follow the voice,
and the music makes room. When a device is slow the show waits a moment for the voice. Where it cannot do it at all the mumble is heard.

Voices: adam, fenrir, michael, lewis (British), heart, bella, nicole. A number after it makes it higher or deeper, a + mixes two, and
`robot` puts it in a tin can: `aloud fenrir 1.2`, `aloud lewis+michael 1.06`, `aloud adam .86 robot`.

The page the script writer makes loads the library for you.

```
aloud lewis hi ɡˈɑt ɐ ʤˈɑb.
narrator: he got a job.
```

**When something breaks** the show says which pack or line, leaves it out and plays on.

**Keep it kind:** small (these are 7 and 10 KB), no real brands, nothing fetched from outside the chain, `v.t` or `p.t` for movement
and `park.hash(i)` instead of random, so every viewer sees the same film.

## What can never change, and what can

Inscribing the engine fixes how lines are read, how puppets move, the camera, subtitles and how packs plug in. Everything else is a
pack and can be added any day. A later engine can be inscribed beside it: old episodes keep the one they point at.

Before it is fixed it was tried on: riding, crowds, clones, weather, night, fights, a place on a TV, memories, throwing, signs,
costumes, giants, upside down, behind furniture, things on puppets, two cars at once, split screens and a scene inside a head.

## What the engine gives a pack (26 December 2026)

A pack can use everything a script can: a prop with `seat` can be ridden (`ride doge rocketship`), a prop or a person can glide, arc, spin and scale,
and `bits` add paper particles that `emit` throws (`park.add({ bits: { snow: { z: .9, rate: 30, life: 1.2, vy: 60, spread: 200, draw: (k, i) => ... } } })`: `k` is how far through its
life a bit is, `i` which bit; drawn with the same paper helpers, the same at every frame for the same time). `effects` lay a world over any scene. Our `beyond` pack is a small example of all of it. Everything stays deterministic: the same
script at the same second always looks the same, so the checker and the preview agree.
The `casino` pack (26 December 2026) adds a ridden car: `lambo` has a `seat` low behind its door, so the rider shows from the waist up and the car is drawn over him. It points left;
`prop lambo right 1` turns it round. Its `bits` add `emit chips`, and its scenes hide small jokes (and one Zorb each) for the people who pause.
