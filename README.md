# Doge Park

A cartoon about small, honest disasters, made by everybody and kept on Dogecoin.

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
node check.mjs examples/one-letter.park examples/postie.js    says what would not play or does not fit the style
```

## What is where

- **[docs/STYLE.md](docs/STYLE.md)** what keeps it one show: how it looks, who lives here, how to make somebody new
- [docs/EPISODES.md](docs/EPISODES.md) every word a script can use · [docs/STORIES.md](docs/STORIES.md) how our stories are built · [docs/LORE.md](docs/LORE.md) doge history, with sources
- [docs/PACKS.md](docs/PACKS.md) making characters, places and things
- `community/` what people made: `episodes/`, `packs/`, `storylines/`
- `examples/` one of each · `show/` the engine, our packs, episodes and fill-in templates, and how lines are spoken (`voice/`)

Want to join in? [CONTRIBUTING.md](CONTRIBUTING.md).

## Whose is it

Code is under the MIT licence. Characters, scripts, drawings and words are CC0: use them, change them, sell them, nobody has to be asked. It does not cover the
speech library [Chotu-TTS](https://huggingface.co/KingNish/Chotu-TTS-v0.3), which is KingNish's and is not in here.

Doge Park is a fan show. It is not connected to the Dogecoin developers, to anybody it jokes about, or to any other cartoon. Made in memory of Kabosu.
