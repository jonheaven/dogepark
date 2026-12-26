# Doge Park in more languages

A plan, written 2026-12-26. Nothing in it is trained, rented or bought. **Spanish goes first,** because its voice exists already. Japanese is the first
one we would have to train, and most of this page is about that.

## Spanish, tried 2026-12-26

- The voice is Chotu-TTS-ES v0.1 by Keiner-dev (huggingface.co/Keiner-dev/Chotu-TTS-ES, Apache 2.0), made from KingNish's. One woman, one man.
- **It runs in our own player.** One small sum was missing (ReduceL2). It has the same sound list, and talks about twice as fast as real time on
  a PC from 2011.
- **About half of the file is the same as the English voice** that is on chain already: 439 KB the same, 453 KB different. A Spanish add-on that
  borrows the rest could be near half a megabyte. Not built, only measured.
- Spanish is read by a page of rules, no dictionary. English words and names need a spelling of their own: "doge" is read "dohe" now.
- **All of Mars is spoken in Spanish now,** 24 lines with two voices for six characters (`voice/build.mjs` makes `mars-es-voice.html`). The owner liked the
  test. **Nobody who speaks Spanish has heard it yet,** and that decides.

## In short

- **Subtitles come first, for everybody, and they work.** All six episodes have Spanish, one small text each in `words/`. Drafts: a Spanish speaker should
  read them, above all the jokes (Gary's sneeze is "a thousand" in English and "ochocientos" in Spanish, because of achú).
- **How a draft gets checked:** `node review.mjs es` makes one page to send to a speaker. They correct it beside the show and send back a small text file,
  and `node review.mjs --take FILE` puts it in. The words on the page itself are Spanish, another language needs them translated in `review.html`. Voices follow one language at
  a time, made from that same text. No voice has to exist before a language can join.
- **Voices need a new voice model per language,** about 1 MB each. Ours, Chotu-TTS by KingNish, only learned English.
- **The show needs no dictionary on chain.** Our episodes already carry the sounds of every line. A dictionary is used while making an episode,
  and only a "type anything in Japanese" page would need one on chain.
- **Training may cost nothing** on a free graphics card, or up to about $30 on a rented one. That is a guess until the trial run in step 4.
- **The engine is ready for it** and not on chain yet. A language can be added after an episode is on chain: `#es=<inscription id>` behind its address.

## What we know

| | |
| --- | --- |
| How Chotu-TTS learned | From speech made by a bigger free voice, Kokoro (Apache 2.0). The steps are public: github.com/KingNish24/chotu-tts |
| Does it work in other languages? | Somebody made a Spanish one: 20,000 sentences, 24.5 hours of made speech, 2 voices, 9,000 training steps, 0.99 MB. There are Vietnamese and Bangla ones too |
| How good is the Spanish one? | A computer listener got 1.1% of the letters wrong. Its maker says it sounds a bit robotic at times, and nobody has done a listening test |
| Do Japanese sounds fit? | Yes. Every sound Kokoro's Japanese reader writes has a place in Chotu's list already. Only a plain hyphen has none |
| Japanese voices to learn from | Four women (alpha, gongitsune, nezumi, tebukuro) and one man (kumo). Kokoro itself grades them C- to C+; its best English voice has an A |

Kokoro also speaks Spanish, Portuguese, French, Italian, Hindi and Mandarin, so the same steps can be tried for those. French has one voice only.
A language it does not speak needs another free voice to learn from.

## The steps

Each step can end the plan, and the cheap ones come first.

### 1. Teach the engine about languages: done 2026-12-26

- A translation is its own small file: the lines in the same order, with who says them, and the signs. The drawing and the acting are not copied.
- The show picks the viewer's language. A tag on the poster, on pause and at the end changes it, and so does the key L.
- Japanese and Chinese have no spaces: a space in the file is where a line may break and is not shown. Arabic runs from right to left. Both were tried
  in Chrome. Reading time and the mumble count their signs too, for scripts written in those languages.
- Our letters are Comic Sans, which has no Japanese, so each device picks its own. Not looked at on a real phone yet.

### 2. One episode in Japanese, by a person

- The shortest one, Mars (3.6 KB). Jokes are rewritten, not translated word for word.
- A Japanese speaker has to say it is funny. An AI may write the first draft, but may not have the last word.

### 3. Listen to the teacher first

- Ten lines of that episode in all five Kokoro voices. This decides a lot, because our voice will not sound better than its teacher.
- Watch the short lines. Kokoro says itself that it is weak on very short ones, and the park is full of those.
- **Stop here** if a Japanese speaker winces. Then we look for another teacher, or stay with subtitles.

### 4. A trial run, about an hour of a graphics card

- 200 sentences and a few hundred steps with KingNish's own notebook. The sound will be poor and that is fine.
- What we want is the time per step, which turns the costs below from a guess into a number.

### 5. The real run

- About 20,000 sentences with free texts (Tatoeba needs a credit), 4 to 6 seconds each, plus a few thousand very short ones like the show has.
- Two voices first, alpha and kumo. The others only if those two are good, since each one adds work and little size.
- Start from the English model, not from nothing. Teach how long sounds last, then how they sound.
- Leave the last part, which turns numbers into sound, as it is. The Spanish maker found that training it again made things worse.
- Made to be stopped and continued, because free cards are taken away after some hours.

### 6. Is it good?

- A computer listener writes down 100 sentences it has never seen. We hope for the Spanish level, a few letters wrong in a hundred.
- Then people: three Japanese speakers, ten lines from the show, blind, next to Kokoro. **People decide.**

### 7. Into the show

- Pack only what differs from the English one, about half a megabyte going by the Spanish voice, or the whole 1 MB if that does not work out.
- A cast in Japanese: two or three voices, mixed and set higher or lower, as we do in English. One man is thin for this many male shibes.
- The timing tool measures the new lines, so mouths and pauses follow the Japanese voice and not the English one.
- One file per language on chain, loaded by every episode in that language.

## What it costs

| | Guess |
| --- | --- |
| Free card (Kaggle, about 30 hours a week) | $0. Needs an account with a checked phone number |
| Rented card (RunPod, about $0.34 to $0.89 an hour for an RTX 4090) | 10 to 30 hours, with failed tries: $3 to $27 |
| To compare: a small Japanese voice somebody else trained from nothing | About $20 in total, says its maker |
| Putting a 1 MB voice on chain, once per language | About 14 DOGE at the cheap speed, like the English one |
| A Japanese episode on chain | Small, a few KB for the words and sounds |
| A translator and three listeners | Friends, or whatever is fair |

The next languages should cost less work, not less card time: the tools are there, and only the teacher's voices, the texts and the people change.

## What can go wrong

- **It speaks Japanese but sounds foreign.** Which part of a word is high changes its meaning, and the plain reader does not write that down.
  Another reader does, but Kokoro would have to understand its marks. Step 3 shows how bad it is.
- **Kanji read wrong.** The same sign has several readings. For the show a person checks every line once, and then it is right for good.
- **Too few male voices.** See step 7.
- **A new training kit.** Chotu-TTS is young and its files change. Write down the exact version we use.

## Credits to carry

Chotu-TTS and Kokoro are Apache 2.0. Four of the five Japanese voices learned from recordings listed as CC BY: name those speakers in the file. The
dictionaries used for reading keep their own licences too. It stays KingNish's model, taught Japanese, and it says so.

## Help wanted

Speak Japanese, or another language, and like the park? The most useful thing is step 2: take one episode and make it funny in your language.
