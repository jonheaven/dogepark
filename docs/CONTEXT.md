# The whole story of Doge Park

For anybody, or any AI, that wants to build on this and get it right. It says what this is, how it came about, what was decided and **why**, how the
parts fit, and what is still open. What has happened to the dogs is in `THE-PARK.md`, where our way of telling comes
from is in `INSPIRATIONS.md`, rules of taste are in `STYLE.md`, open work is in `IDEAS.md`.

"The founder" is the person behind doginals.lol, who started the show and has the last word on what goes into this repo. Nobody has the last word on what
goes on Dogecoin.

## What it is

A cartoon with two parents: quick, topical satire, and the calm small stories where one ordinary life falls apart in levels. Told by paper dogs. Two things
make it different from other cartoons:

- **An episode is about 5 to 10 KB of plain text.** No drawing, no video. That is small enough to keep on Dogecoin for good, and simple enough that anybody can
  change a line and press play.
- **Nobody is in charge of it.** An episode or a pack that is on Dogecoin works for everybody, whether we like it or not. This repo is where people work
  together, not a gate.

**The aim:** a show people really watch, also people who never bought a coin, where a stranger's first episode matters as much as ours.

## How it came about (December 2026)

1. **God Candle** was the pilot: Doge sells his couch to buy the dip. It showed that a script could carry a whole joke.
2. **Packs** came next, so nobody has to touch the engine to add a place or a character. Mars and Much Burger were the first. **No Chart On Mars** and
   **Long-Term Investor** were made with them.
3. The first reactions shaped the look: more pain in the faces (`rage`, `hollow`, the candle that falls through the monitor), and a slower pace.
4. **The Supercycle** became Episode One: Christmas, a family dinner, Toby, Granny, Gary, Cheems and Elong Mutt.
5. **The Dev Arc** became Episode Two: Toby makes a coin and locks his own share by mistake.
6. **A town for everybody:** the packs `life`, `away` and `gear`, with bedrooms, beaches, airports and things to hold, most of it not used in any episode yet.
7. **The voices.** The mumbling sounded more alien than dog. Dog noises, muffled speech and real voices were tried side by side, and **real voices for
   everybody** won, because the show should be watchable without reading. On 25 December all five episodes talk, with real pauses.
8. **Left or Right** became Episode Three, the first with a flashback on old paper and with thoughts. The founder asked for a second script with harder jokes: that is
   when Bork got into the vent.
9. **This repo**, the same day, so friends and their AIs can join.

10. **The big toolkit (26 December 2026).** Four new packs made in one go so writers have a world from day one: `news` (newsroom, a loud crypto TV
    studio, a podcast), `power` (a hearing, a court, the Fed, a podium, a summit, the trading pit), `town` (a classroom with a chalkboard that takes your own
    lesson, a bodega, a protest, a tinfoil bunker) and `beyond` (hell, heaven, the Moon, tunnels under Mars, a rocket). Seventeen new characters, each with
    a voice. The engine learned to ride, glide, arc, spin and scale, to float, ghost and glow, to emit paper fire, smoke, coins and confetti, to lay a
    whole world over any place (hell, heaven, space, earthquake, glitch, dream), to zoom, to show a live picture in the corner and to cut with a sound.
    Every old script plays exactly as before: all of it is off until a script asks for it. `open/examples/to-the-moon.park` shows all of it.
    The places are full of small things to pause for (a hidden Zorb in each, `1 Đ = 1 Đ`, OP_RETURN "do not return"), and never a real brand or name.
11. **Two episodes to show the toolkit off (26 December 2026).** **Breaking: Nothing Happened** (a teacher says one doge is one doge, an intern
    puts her coffee on the wrong button, and the central bank prints four trillion dollars just in case) and **The Tunnel to the Moon** (Bork digs
    for the moon, Doge digs for his ball, they hit Hell, pass Heaven and land on the Moon). Writing them found three rough edges, now smoothed:
    new lines are measured before the build, `fx off` really ends every effect, and the build stops when an episode uses a pack it does not list.
12. **The casino pack and The Yellow Car (26 December 2026).** `sportsbook`, `casino` and `valet`, a yellow `lambo` you ride (plate MUCH LAMBO), `slots`,
    `deed` (a half-signed PSDT), `bigcoin` (both sides are doge), `odds`, `auction` (on chain, no takebacks), `parlayslip` and `chipstack`; `dealer`, `bookie`,
    `parlay` and `vip`. Episode nine, **The Yellow Car**: Doge rolls into town in a yellow car he won at an on-chain auction for one doge, gives everything
    away, and wins a house on a coin flip so he can give that away too. No domain names on the art or in the scripts: an episode on chain outlives any website.
13. **doge.show and Somebody Typed This (26 December 2026).** The show got a website of its own, and the owner wanted an episode about how the show works that anybody can join. It teaches by
    doing: the rule that takes Barry away (a new scene empties the stage) is a real one, and the two lines on the chalkboard are the ones that bring him back. Nobody has decided who Barry is, so
    that somebody else can. A second bork (`bork2`) now has Bork's voice, and Barry has his own.

## Tools around the show (26 December 2026)

- `registry.json` is the one list of episodes, packs and what is on chain. build.mjs, told.mjs, review.mjs, open/check.mjs and the site read it.
- `npm run dogepark:build` runs everything in order (build, measure new lines, voices, export to ../dogepark). `npm run dogepark:publish` prints the order to
  inscribe in and records each id: title card first, then the engine, the packs, the episodes, the subtitles.
- On the site: the writer takes .words files (subtitles) into the preview, the download and the inscription, voices in Spanish (Alex, Dora), Share draft,
  and Save clip for X (9:16 or 16:9, recorded in the browser). /dogepark/ai has the News Desk. /dogepark/translate is the Translation & Review Desk.
  /dogepark/all has the drafts board: unranked, newest first, apart from the chain list. public/dogepark-prompt.json sets a topical weekly prompt.
- The Spanish voice is also a 572 KB add-on (`scripts/chotu-es/addon.mjs`) that borrows the 442 KB it shares with the English voice on chain.
- `node scripts/dogepark/frames.mjs EPISODE 12 40.5 "one x"` saves pictures of chosen moments (a time, or while somebody says those words) to check the
  framing without watching it all. Without times it lists every line with its time. `--voice` uses the voiced page.
- An episode page carries only the packs its registry entry lists. build.mjs stops when a script uses a place, person, thing or sound from another pack.

## What was decided, and why

| Decision | Why |
| --- | --- |
| An episode is a script, not a video | Small, can be changed by anybody, can be checked by anybody |
| A small fixed engine and open packs | Once the engine is on chain it can never change. So everything that may grow is outside it |
| No list of approved packs in the engine | That would make somebody the gate, and the show would stop when they do |
| Everybody is the same doll | A new character costs one line of colours and gets all 31 faces, walking, sitting, dancing and every outfit |
| Subtitles always | Many watch without sound. It must be funny on mute |
| Real voices, all made from seven | One shared file of 1 MB, Chotu-TTS by KingNish. A voice is less than 1 KB in it, and pitch and mixing make the rest of the cast |
| Each sentence is said on its own | The voice ran over its full stops. Now a stop is .36 s and `...` is .75 s. Approved by ear, keep it |
| The show waits when a voice is late | A short breath is better than a line that is lost |
| Long screams are not spoken | These voices only read. The show's own scream is funnier |
| `pace 1.2` unless a script says something else | The first cut felt rushed. God Candle keeps `pace 1`, it was liked as it is |
| A flashback looks like old, folded paper | You see at once that it is long ago, without a word. The founder's idea |
| Thoughts hang in a cloud, softly spoken, mouth shut | So we can be let in on what somebody would never say. One line of script, for everybody |
| Music is slow lofi with a mood for each moment | It should feel like a late evening, not like a kids' show |
| Much Burger, Pup Fun, Solonely | Our own names, colours and logos. No real brand, and no "Mc" or "Mac" |
| Elong Mutt is a parody under a made-up name | No real person says anything in this show |
| Hodling doge is the happy ending, a new coin somewhere else is the trouble | That is the heart of it. But never a dig at tokens or art on Dogecoin |
| Trader jokes are fine | The people who watch know them. The story still has to work for somebody who does not |
| Money is never the reward | Somebody is kind once in every episode. That is the reward |
| The parent of the whole show is a title card, not an episode | So no episode stands above another. Only its holder can mark a work as "from the show" |
| Everybody's work is listed the same way, newest first | No ranking, no thumbnails, nobody is vouched for |

**Tried and turned down:** dog barks instead of words, a paw over the mouth, a burger place that sounds like the real one, a real billionaire's name,
kids' show music, unexplained slang in Episode One, and an ending where the crash is somebody else's fault.

## How the parts fit

```
script (.park, plain text)                 what happens, one line at a time
   ↓ read by  show/story.js                turns lines into a timetable: who, where, which face, when
   ↓ using    show/kit.js                  the box of everything that exists. The engine and each pack add to it in the same way
   ↓ drawn by show/main.js                 camera, order, subtitles, cards. Asks for the picture at a time t
        show/paper.js                      the paper tools: cut, blob, oval, box, words
        show/cast.js                       the doll: body, head, faces, clothes, and the first characters
        show/sets.js                       the first places, things, outfits and effects
   ↓ heard by show/sound.js, tunes.js      noises, mumbles and music, all made by code
   ↓ spoken by show/voice/                 ties a line to Chotu-TTS: who says it, the pauses, the mouth, the music going down
packs (show/packs/*.js)                    more places, things, people, outfits, sounds, faces and even new script lines
```

- **The picture depends only on the time.** That is why there is no random and no clock in a pack: everybody sees the same film, and jumping works.
- **`www/`** is the website, doge.show: pick an episode and it plays, one after the other, on a phone too. Plain files, no account, no tracking. An episode that is not ready shows how far it is, and a voice that is late is waited for once instead of again and again.
- **`show/dogepark.js`** is all of the engine squeezed into one file of 54 KB. `npm install` and `npm run build` make exactly that file again.
- **An episode page** is the engine, the packs it uses and the script. On chain it can point at the engine, packs and voices by their ids instead.
- **Voices need sounds, not spelling.** The page at doginals.lol/library/park looks up how words sound and writes it into the script (`aloud adam hi ɡˈɑt ɐ ʤˈɑb.`).
  You write plain words. `play.mjs` in this repo does not do that step, so there the dogs mumble.
- **Who has which voice:** narrator adam · doge michael 1.1 · toby fenrir 1.2 · gary michael .87 · granny bella+nicole .9 · cheems lewis+michael 1.06 ·
  bork fenrir+adam .9 · elong adam+michael .97 · rug lewis 1.02 · brrr adam .86 robot · floof bella 1.35 · moon nicole .85 · zorb lewis 1.32. The number is the pitch.
  Anybody else gets one by name, always the same one.
- **On Dogecoin** an episode is any page with a Doge Park script in it, and a pack is a script that calls `park.add` with a `name` and a `by`. That is how
  doginals.lol/dogepark/all finds them. There is no form to fill in.

## Where things stand (25 December 2026)

- **Nothing of the show is on Dogecoin yet.** The order: the title card, the speech library, then the episodes. So the engine can still change, but only for a good
  reason: every change has to keep all six episodes the same.
- All six episodes play and talk. The first two were approved scene by scene, so do not rewrite them. Left or Right was approved as a script. The other three are open to ideas.
- Two episodes of season one are planned and not written: see `SEASON.md`. More is in `IDEAS.md`.
- Not tested yet: old phones.

## If you are an AI

- The show is the judge, not your memory of it. Run `check.mjs` often. A word that is not in `EPISODES.md` does not exist.
- Your first draft will be too short, too explained and too close to the examples. Write more scenes, cut the explaining, invent your own.
- A joke that needs a paragraph of code is usually a joke that needs a better line. New drawings come last.
- Read one real episode from top to bottom before you write: `show/episodes/supercycle.park` for story, `long-term-investor.park` for the calm narrator,
  `god-candle.park` for timing.
- You cannot hear or feel the timing. Say so, and let a person watch.
- Facts about Dogecoin come from `LORE.md`, where they are marked as checked or not. Look up news again before you use it.
