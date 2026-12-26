# The Doge Park style guide

Read this before you make a character, a place, a prop or a storyline. It is what keeps a hundred people's work feeling like one show.
How to write the lines is in the episode guide, how to write the code is in the pack guide. This page is about taste.

**The show in one line:** small, honest disasters in the lives of paper dogs, told calmly, with one kind moment in the middle.

If you only remember five things:

1. **Cut paper.** Flat colour, slightly crooked edges, a soft shadow. No gradients, no thin outlines, no photos.
2. **Everybody is the same doll.** New colours, one or two pieces of clothing, a voice. That is a character.
3. **Everybody wants something small** and is wrong about it in one particular way.
4. **The narrator and Doge stay calm.** The world around them does not.
5. **Kind once per episode**, and mean it.

## How it looks

| | Ours | Not ours |
| --- | --- | --- |
| Shapes | Rounded blobs and boxes, a little crooked, big enough to read on a phone | Perfect circles, fine detail, realistic drawing |
| Colour | Flat, warm and friendly. Three to five colours a thing | Gradients, neon on black, brown mud |
| Depth | Paper shadows: `cut(shape, colour, height)`. Higher things have longer shadows | Glows, bevels, 3D |
| Lines | Only for whiskers, mouths, strings and floors, colour `#33222b` | An outline round everything |
| Letters | Comic Sans through `words()` or `read()`, few and big | Another font, a paragraph on a wall |
| Movement | Puppets that hop, tilt and blink. Small loops from `v.t` or `p.t` | Smooth cartoon stretching, anything random |

**Colours that are already in the show:** paper white `#fffaf0`, ink `#33222b`, doge gold `#e2a552`, coin gold `#f6c52e`, sun `#ffd23f`, red `#d8433f`, orange `#ff8a4c`,
teal `#16827f`, leaf `#4aa36c`, sky `#a8def5`, blue `#4cb3e8`, steel `#5d667a`, wood `#8a5a3c`. Start from these. Bring a new one when it means something.

**Places** have a plain back wall, a floor that starts at height 640, and things at the sides so the middle stays free for two talkers. One joke on the
wall that nobody mentions (SOON, VERY WAIT, "best seat"). `night` is a word most places know: darken with `light(v)`, do not draw a second room.

**Things** do one job in the story. If nobody touches it, looks at it or falls over it, leave it out.

**Three kinds of paper.** Normal is the show. `paper old` is rough, faded and folded, and means one thing only: this happened long ago. `paper flat` is for somebody's phone, a
bad advert, or a dream that is too clean. If every scene is special, none is.

**Thoughts.** `toby thinks: say yes. just say yes.` We hear it, nobody else does. Use it when what he thinks and what he says do not match, that gap is the joke. Keep it under eight words, never
use it to explain the story, and leave Doge alone: nobody knows what he thinks.

## Making a new character

Answer these before any code. If you cannot, it is not a character yet, it is a costume.

1. **What does he want?** Something small: to be asked how his day was, to be early for once.
2. **How is he wrong?** One way, always the same way.
3. **How does he talk?** You must be able to tell who says a line with the name covered.
4. **Who is he a problem for?** Name somebody already in the park.
5. **What would make you love him?** The one soft thing.

Then dress the doll:

- **Shape:** a shibe (or a cat with `cat: 1`). Size `big` from .55 (a pup) to 1.15 (a big old dog). Do not draw a new body unless the joke needs it:
  so far only the Moon, Cheems and one human have their own.
- **Fur:** `skin`, a lighter `pale`, a darker `ear`. Next to Doge, Bork, Toby and Granny he must not be mixed up, also when he is tiny.
- **One thing you know him by,** two at most: a hat, a tie, a bun. You should be able to name him from his shadow.
- **Colour of his words:** `say` is light, since it is read on dark, and nobody else's.
- **Voice:** a pitch and a kind. Not near somebody he often talks to.
- **Name:** short, one word, easy to type. Not a real person, not a brand, not a coin.

New characters start as guests. They become part of the regular cast by being used: when other people start to put them in episodes, they belong.

## Who lives here

Use them freely, and keep them who they are.

| Who | Is | Is wrong because | Talks | Never |
| --- | --- | --- | --- | --- |
| **Doge** | Patience | He mostly is not. He just does not explain | "such small. wow." Two to four words | Never greedy, cruel or clever at somebody's cost |
| **Bork** | Hype | He is sure | LOUD, and he has a source | Never right about the price |
| **Floof** | Honesty | Too small to know what not to ask | Short plain questions | Never sarcastic |
| **Rug** | The sales pitch, a cat in a tie | He thinks everybody is a customer | Smooth, polite, a little too close | Never wins in the end |
| **Toby** | Us. One coin away from rich | He thinks the next one fixes everything | Tired, hopeful, explains too much | Never laughed at for being poor |
| **Gary** | The relative who did fine | He says it was skill. It was a sneeze, and only Toby knows | Kind on the surface, the lake house within a minute | Never a villain |
| **Granny** | Sharper than everybody | She is not, they are | Sweet, then one line that ends the talk | Never confused for a cheap laugh |
| **Cheems** | Means well | Everything lands beside it | m in his words: "hemlo" | Never mocked for how he talks |
| **Elong Mutt** | A human, always long | He announces first | Big plans, no dates | Never a quote from a real person |
| **Brrr** | A penguin computer people pray to | It is a computer | Cheerful, empty, only a voice | Never an answer |
| **Zorb** | Lives on Mars, broke | He sells what nobody needs | Neighbourly | Never a monster |
| **Moon** | Still waiting | Everybody says they are coming | Slow, tender | Nobody ever arrives |
| **Parrot** | Small and loud | Repeats the last bad idea | Somebody else's words | Never has a thought of his own |
| **Narrator** | Calm, never seen | | Facts, exact numbers | Never explains the joke or laughs |

Only Doge talks doge. If everybody says "such" and "very", nobody is Doge.

**Do not decide for everybody.** Nobody dies, marries, moves away or gets rich for good in one person's episode. The next one starts with
everybody where they were. A big change is talked about first, in the open.

## How it feels

- **Small and exact.** Four doge. Table nine. Eleven hours earlier.
- **Calm voice, bad day.** The worse it gets, the calmer the narrator.
- **Faces do the acting.** A new one every line or two, then hold it. Silence is a joke too.
- **The joke is on greed and on all of us.** Never on somebody who lost money, and never on somebody for who they are.
- **Music is slow lofi** and stops when something hurts. Sounds are soft: people watch in bed.
- **No price talk that means anything.** Nothing to buy, no forecast, no real coin besides doge.
- **Kabosu,** the real doge, is honoured and never joked about.
- Clean enough for a kid in the room.

## Whose ideas

Our own, or yours. South Park and Low Budget Stories taught us how stories are built. Their characters, lines, music and drawings stay theirs, and so do
those of every other show, film, game and brand. **If you work with an AI, tell it that too,** and do not ask it for "in the style of" somebody.

## Is it Doge Park? A last look

- [ ] It would look at home next to Doge in `park`. Put them side by side and see
- [ ] You can tell who it is when it is one centimetre high
- [ ] It works with the sound off
- [ ] Somebody who never bought a coin gets the joke
- [ ] Somebody is kind once
- [ ] The checker has nothing to say, or you know why you disagree
