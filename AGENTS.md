# For AI assistants working on Doge Park

Doge Park is a paper-puppet cartoon. An episode is plain text. New characters, places and things are small JavaScript packs. Somebody has asked you to
make one of these.

**First, always:** [docs/CONTEXT.md](docs/CONTEXT.md) is the whole story: what this is, what was decided and why, how it fits together. Then
[docs/IDEAS.md](docs/IDEAS.md): what is done, started and waiting. If the person's idea is already there, tell them, and offer to finish that one.

**Then what the job needs:**

| Job | Read | Make |
| --- | --- | --- |
| A story, an episode | [docs/THE-PARK.md](docs/THE-PARK.md), [docs/EPISODES.md](docs/EPISODES.md), [docs/STYLE.md](docs/STYLE.md), [docs/STORIES.md](docs/STORIES.md), [docs/INSPIRATIONS.md](docs/INSPIRATIONS.md) | `community/episodes/<name>.park` |
| A character, place, thing, outfit | [docs/STYLE.md](docs/STYLE.md), [docs/PACKS.md](docs/PACKS.md), [examples/postie.js](examples/postie.js) | `community/packs/<name>.js` |
| Finishing something we started | [docs/SEASON.md](docs/SEASON.md), then the rows above | the same |
| A storyline over several episodes | the first row, [docs/SEASON.md](docs/SEASON.md) and [docs/LORE.md](docs/LORE.md) | `community/storylines/<name>.md`, one short paragraph an episode |

## How to work

1. **Settle the idea in words first.** For a character, answer the five questions in STYLE.md. For a story, the worst moment, how he got there, what he says
   about it, who is kind to him. Show that to the person before you write a long script.
2. **Use the characters we have** before you invent one. A new episode needs one new face at most.
3. **Only use words that exist.** Places, faces, things and commands are listed in EPISODES.md. What is not there does not exist unless your own pack makes it.
4. **Check it,** and fix everything it says: `node check.mjs my.park my-pack.js` (Node 20 or newer, nothing to install).
5. **Make it watchable:** `node play.mjs my.park my-pack.js`, and for new characters `node play.mjs --meet my-pack.js`. If you can open a browser, open the page
   and look. If you cannot, say so, and ask the person to look. Never say you watched it when you did not.

## Never

- Copy characters, lines, music or drawings from another show, film, game, brand or artist, or draw "in the style of" somebody.
- Use a real person's name, face or words. No price forecasts, nothing to buy.
- Change `show/`. It is made from the show's own source and overwritten. If the show itself needs something, open an issue.
- Put anything on Dogecoin, or ask for a wallet, a key or a payment. The person does that, if they want to.
