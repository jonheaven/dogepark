# Doge Park

**The open source, community driven, L1 Dogecoin show.** A cartoon about small, honest disasters, made by everybody and kept on Dogecoin.

An episode is a page of plain text. The show turns it into paper puppets that talk, sulk, scream and dance, with music. Characters, places and props are
small add-on files that any episode can use. **No pictures, no video files, no studio.**

```
scene park birds
doge at 600
toby at 950 left
toby cope
toby: i am down ninety percent.
doge side
doge: such ten left. wow.
```

## Make something

| You | Do this |
| --- | --- |
| have an idea, no code | Write it at [doginals.lol/library/park](https://doginals.lol/library/park) and press play |
| have an AI | Give it this repo and say *"read AGENTS.md and make me an episode"*, or *"a new character"* |
| code | Copy [examples/postie.js](examples/postie.js) |

With [Node](https://nodejs.org) 20 or newer, and nothing else to install:

```
node play.mjs examples/one-letter.park examples/postie.js     makes one-letter.html, open it and press play
node play.mjs --meet examples/postie.js                       your character next to Doge, with every face
node play.mjs examples/to-the-moon.park                       rockets, fire, hell, heaven and the Moon: every big move in one
node play.mjs show/episodes/mars.park                         with real voices (downloads the open voice library once, 1 MB)
node play.mjs show/episodes/mars.park --mumble                no download, the old paper mumble
node check.mjs examples/one-letter.park examples/postie.js    says what would not play or does not fit the style
```

## What is where

- **[docs/IDEAS.md](docs/IDEAS.md)** the board: what is done, what we started and you could finish, and ideas nobody has taken
- **[docs/CONTEXT.md](docs/CONTEXT.md)** the whole story: how it came about, every decision and why, how the parts fit
- **clip.mjs** cuts a short video for X out of an episode: `node clip.mjs my-page.html "a line somebody says"`. Needs ffmpeg and `npm install --no-save playwright-core`
- **[docs/THE-PARK.md](docs/THE-PARK.md)** the lore of the show: the town, what has happened so far, and what nobody has told yet
- **[docs/INSPIRATIONS.md](docs/INSPIRATIONS.md)** what we learned from South Park, Low Budget Stories and others, and where we differ
- **[docs/STYLE.md](docs/STYLE.md)** what keeps it one show: how it looks, who lives here, how to make somebody new
- [docs/EPISODES.md](docs/EPISODES.md) every word a script can use · [docs/STORIES.md](docs/STORIES.md) how our stories are built · [docs/SEASON.md](docs/SEASON.md) season one, scene ideas and all · [docs/LORE.md](docs/LORE.md) doge history, with sources
- [docs/PACKS.md](docs/PACKS.md) making characters, places and things
- [docs/LANGUAGES.md](docs/LANGUAGES.md) the plan for Spanish, Japanese and other languages
- `show/words/` episodes in other languages. **Speak one? This is the easiest way to help:** copy `mars.es.words`, write every line in your language, try it with
  `node play.mjs show/episodes/mars.park my.fr.words`, check it with `node check.mjs` and the same two files. To correct one that is there, `node review.mjs es` makes a page with
  English and Spanish side by side and the show next to it, no code needed
- `community/` what people made: `episodes/`, `packs/`, `storylines/`
- `www/` the website of the show, ready to put on any host
- `examples/` one of each · `show/` the engine, our packs, episodes and fill-in templates, and how lines are spoken (`voice/`)

Want to join in? [CONTRIBUTING.md](CONTRIBUTING.md).

## Whose is it

Code is under the MIT licence. Characters, scripts, drawings and words are CC0: use them, change them, sell them, nobody has to be asked. It does not cover the
speech library [Chotu-TTS](https://huggingface.co/KingNish/Chotu-TTS-v0.3), which is KingNish's. The website has a copy in `www/voice/`, with its Apache 2.0 licence.

Doge Park is a fan show. It is not connected to the Dogecoin developers, to anybody it jokes about, or to any other cartoon. Made in memory of Kabosu.
