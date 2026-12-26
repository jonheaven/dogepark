# Doge Park: how to write an episode (for AI assistants)

You are writing a script for Doge Park, a paper-puppet cartoon on Dogecoin. **An episode is plain text, one line per thing that
happens.** The show draws, animates, plays music and does the voices by itself. You do not write code, make pictures or
make sound files. This one file is everything you need: do not search the web, read the site's code or guess.

**If you were only told "make me an episode":** do not ask questions first. Take a story from "Ideas" below or, better, invent
one, and write it. Offer changes after.

## Your job, in order

1. Decide the story first, in four short answers: the worst moment, how he got there, what he says about it, who is kind to him.
   Then write **a whole episode: 20 to 40 spoken lines, 3 to 5 scenes, an opening before the title.** Six lines is a sketch, not an episode.
2. Use **only the commands, names and faces in this file**. One that is not here does not exist, however likely it sounds. What people
   say, the title, the credit, cards and signs are your own words.
3. Check it, and fix what it says, also under "Worth a look". With a terminal: save it as `my.park`, then
   `curl -sO https://doginals.lol/dogepark-check.mjs` and `node dogepark-check.mjs my.park` (Node 20 or newer, one file, no
   install, it sends nothing). It lists every line that would not play and prints a link that opens the episode ready to watch.
   Without a terminal: go through the checklist at the end instead, and say you could not run the checker.
4. Give the person **the whole script in one code block** (and the link, if you have it), then tell them: *paste it at
   https://doginals.lol/library/park, press play, and send me back any red lines.*

Never say you watched it: you cannot see it. Never put it on Dogecoin yourself or ask for a wallet, key or payment. The person
does that with the Inscribe button on that page, if they want to. Watching and editing are free.

## A small whole episode

Everything here plays. It shows the rhythm: a line, a face, a pause. **Do not retell it.** An episode where somebody trades, crashes and
sells his couch is this one again, and the checker will say so. Yours has its own title, people, places and jokes, and is about twice as long.

```text
title The Healthy Dip
credit the couch is fine. one doge is still one doge.
pace 1.1

# Open at the worst moment
scene street
music off
prop couch at 700
doge on couch
doge hollow
floof at 1050 left
floof confused
camera two doge floof
wait .8
floof: why is your couch outside?
doge cope
doge: open floor plan.
wait .4
snap doge
doge twitch
poster
wait .9
card two hours earlier

scene title
music theme
wait 4.3

# He has a plan
scene monitor night
music stroll
chart 60
doge at desk
doge proud
narrator: doge has made four doge today.
chart +14
doge starry
doge: am genius.
chart -20
doge cope
doge: healthy dip.
chart -25
doge gulp
music tense
wait .4
music off
sound heartbeat
wait .8
crash
doge hollow
wait 1.2
doge screams

# Therefore, a cat with an offer
scene room night
music hush
prop couch at 1130
doge at 560 right
doge sad
rug at 860 left
rug smug
camera two doge rug
rug: nice couch.
doge worried
doge: is family couch.
rug: it is four doge.
wait .5
snap doge
doge side
wait .8

# But a friend sits down
scene street
effect sunset
music cozy
prop couch at 700
doge on couch -70
doge teary
floof at 1200 left
floof hopeful
camera wide
floof walks to 960
wait floof
floof on couch 70
floof happy
camera two doge floof over 1
floof: best seat on the street.
doge glad
wait .8
doge: open floor plan. wow.
wait 1.2

scene end
music theme
wait 5
```

## The rules of a script

- The stage is 1600 wide: 0 is left, 800 the middle, 1600 right. Two talkers stand well at 600 and 950.
- **`scene` empties the stage.** After every `scene`, bring everybody back with `NAME at X`, and every thing with `prop NAME at X`.
  Clothes, what they hold and their last face stay with them until you change them.
- Lines run top to bottom. **Talking, `wait`, `card`, `chart`, `crash`, `fade out`, `countdown` and going
  through a door take time. Nothing else does:** three faces in a row with
  no wait between them show only the last one. Walking goes on while the next lines happen: `wait doge` waits until he is there.
- `over 2` at the end of a camera, prop, meter, chart, size, turns or rises line makes it take 2 seconds.
- Start with `title`, then `credit` (the small joke on the end card). End with `scene end`, `music theme`, `wait 5`.
- `#` starts a note. Everything in lower case except a SHOUT.
- One spoken line is about 3 seconds. 20 to 40 spoken lines make 1 to 2 minutes.

## Talking

- `doge: such small. wow.` They say it and the subtitle appears. `+doge: hey` does not wait for them to finish.
- Keep lines under about 9 words. `!` is loud, `?` goes up, `...` is slow. Four of the same letter is a scream: `NOOOOOO!!`
- `toby thinks: i should not press that.` is a thought. It hangs over his head in a cloud, his mouth stays shut and nobody else hears it. Best when it is the
  opposite of what he says next: `toby thinks: i am broke.` then `toby: dinner is on me.` Two or three in an episode, no more. He has to be on stage.
- `narrator: words` is never on stage. Anybody else must have come in, unless you want a voice from outside.
- Do not write `aloud`, `use` or `image` lines. On the page the person taps "Give everybody a voice" and every line is said out loud, and packs load by themselves.

## In another language

One small text beside the script holds the words, and the show offers it as subtitles. It starts with the language the viewer reads. Only do this when
you are asked for a translation. Make every joke work again in that language, a word for word version is not funny. Same people, same order, nothing left out:

```text
language es español
No Chart On Mars = En Marte No Hay Gráfica
do not touch = no tocar
floof: ¿a la LUNA??
doge: la luna ya subió.
```

- `original = translated` is for the title, cards and signs. `LEFT # = IZQ. #` is for a sign with a number that changes. `who: words` is a spoken line, one for each in the script.
- Without spaces between words (Japanese, Chinese), put a space where a line may break. It is not shown.
- Save it as `my.es.words` and check both: `node dogepark-check.mjs my.park my.es.words`

## Who

- `doge`: patience. Calm, puzzled, kind. The only one who talks doge ("such small. wow.")
- `bork`: hype. HODL cap and sunglasses, knows everything, is always wrong
- `floof`: honesty. A small excited pup who asks the plain question
- `rug`: a cat in a tie. Sells you things
- `narrator`: a calm voice, never seen. Never explains the joke
- `moon`: the Moon, still waiting. Only in scene space
- `zorb`: lives on Mars, broke
- `toby`: our loveable loser: hoodie, tired eyes, always one coin away from rich
- `gary`: the successful relative with glasses, a lake house and a safe job
- `granny`: kind, sharper than everybody
- `cheems`: says m in words ("hemlo", "cheemsburger"). Sits in profile, always means well
- `elong`: Elong Mutt, a human, always long. An obvious parody, never real quotes
- `brrr`: a penguin computer. Only a voice, and the picture in scene live
- `parrot`: a jungle bird. Small, loud, repeats the last bad idea
- `younggary`: Gary in 1998, far too much hair. Only for long ago
- `broker`: a polite voice on the phone
- `duck`: cannot be bought. Quacks at most
- `anchor`: the news anchor. Calm through everything, deadpan
- `shill`: the crypto channel host: neon shades, gold chain, everything is 1000x
- `podbro`: the podcast host. Three hours on everything
- `intern`: small, carries the coffee, actually runs the show
- `senator`: an old senator who asks what a wallet is
- `judge`: the judge, in a robe
- `banker`: the central banker. Controls money, not his face
- `ceo`: a tech CEO in a black turtleneck
- `whale`: the whale: big, top hat, monocle. Moves markets
- `general`: a general who confirms nothing
- `detective`: the on-chain detective: trench coat, hat, follows the coins. Give him `holds magnifier`
- `tinfoil`: tin-foil hat. Right half the time
- `normie`: only wanted eggs
- `influencer`: films everything with `holds selfie`
- `teacher`: the teacher. Glasses, vest, `holds pointer`
- `devil`: runs Hell like a small business. Horns and cape
- `angel`: upstairs management. Halo and wings, kind and tired
- `dealer`: the casino dealer: green visor, bow tie. Has seen everything twice
- `bookie`: takes the bets: headset, pencil behind the ear, never smiles
- `parlay`: the parlay guy: jersey 17, cap backwards, always one leg away. Give him `holds ticket`
- `vip`: the high roller: fur coat, gold shades, a gold Đ. Would bet a house

Any new name becomes a new shibe with its own colours: `barry at 700`. A number makes a twin: `doge2 at 1200`.

## Faces: `doge smug`

`calm` `happy` `glad` `sad` `cry` `shock` `blank` `smug` `angry` `worried` `sleepy` `hype` `asleep` `side` `suspicious` `confused` `deadpan` `gulp` `scream` `twitch` `hopeful` `teary` `proud` `love` `starry` `rich` `dizzy` `seething` `furious` `rage` `sobbing` `hollow` `cope` `mad` `crying` `scared` `shocked` `excited` `confident` `pissed` `raging` `despair` `dead` `bawling` `coping` `tickle` `held`

When it hurts, from holding on to the end: `cope`, `seething`, `furious`, `rage`, `hollow`, `sobbing`. `doge takes` is a double take, `doge peeks` a
side look, `doge screams` a scream with the face.

## What they do

| Line | What happens |
| --- | --- |
| `doge at 600 left` | is standing here |
| `doge walks 900` | walks there |
| `doge runs 900` | runs there |
| `doge leaves` | is gone |
| `doge looks up` | moves the eyes |
| `doge faces left` | turns around |
| `doge paws up` | moves the paws |
| `doge holds phone` | has it in his paw |
| `doge wears nothing` | puts it on |
| `doge screams` | AAAAAA!! |
| `doge takes` | a double take |
| `doge peeks` | looks out of the corner of his eye |
| `doge jumps 2` | how many times? |
| `doge slams 3` | both paws on the desk |
| `doge dances` | until he stops |
| `doge stops` | stops dancing |
| `doge sits` | on the ground |
| `doge stands` | gets up |
| `doge on couch` | is sitting on this |
| `rug rides doge` | gets in, or on a shoulder |
| `rug gets off` | gets off |
| `doge enters rocket` | goes in by the door |
| `doge exits rocket` | comes out of the door |
| `angel floats` | hovers off the ground |
| `doge ghosts .6` | goes see-through |
| `devil glows hell` | a glow around him |
| `doge tilts 8` | leans over |
| `doge size 2` | 1 is normal |
| `doge turns 90` | in degrees |
| `doge rises 200 over 1` | off the ground |
| `doge stays behind` | behind or in front of things |

Paws: `down` `up` `wave` `type` `pat` `shrug` `hold`. Can hold: `phone` `coin` `fries` `burger` `coffee` `broom` `eggnog` `potatoes` `ketchup` `leash` `ball` `treat` `flower` `peppermill` `spoon` `receiver` `dustpan` `fish` `mic` `zap` `coffees` `gavel` `document` `cash` `magnifier` `selfie` `groceries` `pointer` `beans` `pitchfork` `harp` `shovel` `ticket` `chips` `keys` `cards` `wad`. Can wear: `tie` `tag` `shades` `cap` `beanie` `helmet` `antennae` `apron` `uniform` `visor` `headset` `tophat` `hoodie` `tired` `hoodies` `blazer` `argyle` `glasses` `shawl` `bun` `scarf` `santa` `firstday` `bow` `dress` `cone` `rounds` `itch` `ventcollar` `drumstick` `dusty` `bighair` `widetie` `swoop` `suit` `hype` `chain` `neonshades` `podset` `zip` `lanyard` `pinstripe` `flagpin` `silver` `robe` `specs` `turtleneck` `topper` `monocle` `medals` `beret` `trench` `fedora` `foilhat` `vest` `sweater` `crop` `bigshades` `halfmoons` `bald` `horns` `halo` `wings` `crown` `cape` `bowtie` `waistcoat` `pencil` `polo` `jersey` `backcap` `furcoat` `bling` `goldshades` (or `nothing`). `looks` takes a name, or left, right, up, down, away, us.
`plants flag` puts a flag down. Doors: only rocket and base.

## Places: `scene room night`

Only the words listed behind a place work there. Anywhere else, use an effect on the next line: `effect night`, `effect sunset`,
`effect rain`, `effect snow`. `rain` and `birds` can follow any place, but only as a sound.

- `room` (can add `night`): Doge's living room: rug, window, calendar, SOON poster. Empty floor, so add a couch or desk
- `screen`: only the chart, full size
- `monitor` (can add `night`): somebody at a computer, his face and a big chart together. Put him there with `at desk`
- `space`: stars, the edge of Earth. `moon at 640` makes the Moon a character
- `street` (can add `party`): houses, road, Shibe St
- `park` (can add `party`): the dog park: gate, stone bench at the left, pond at the right
- `title`: the opening with the logo. It shows the `title`. Wait 4.2 to 4.5 here, nobody needs to be in it
- `end`: the closing card with the `credit` joke. Always the last scene, `wait 5`
- `split`: two places side by side: `scene split park room`. Characters at 400 and 1200
- `mars`: red desert, low gravity
- `marsbase`: inside the base, with a small chart on the wall
- `store` (can add `night`): night shop with shelves and a cold drinks door
- `burger` (can add `night`): Much Burger, our own burger place. Add `prop counter`
- `office`: desks, a chart that says SYNERGY
- `bathroom`: sinks, a stall that is out of order
- `brain`: inside a head. `scene brain bus` shows the bus through the eyes
- `bus` (can add `night`): inside a moving bus
- `basement` (can add `dark`): a cold, dark basement flat: bed, icy radiator
- `dinner`: a long christmas dinner table, fireplace, tree. Characters sit behind the table by themselves
- `snowpark` (can add `night`): the dog park in snow
- `cabin`: inside a spaceship, rubber ducks floating
- `live`: a livestream of the penguin computer Brrr, no puppets needed
- `bedroom` (can add `night`): his room: bed, clock, a poster that says SOON. The chart lives on the phone
- `kitchen`: fridge, counter, one bowl. Where apologies happen
- `backyard` (can add `night`): fence, grass, the back of the house
- `laundromat`: washers that never finish
- `rooftop` (can add `night`): the city from above, good for a bad idea
- `beach`: sand, water, one umbrella
- `jungle`: trees, vines, a river, bad signal
- `airport` (can add `night`): VERY WAIT. The board never says on time
- `vet`: SUCH SHOT. A table and a red cross
- `school`: MUCH LEARN. Desks in rows
- `highway`: a long road. The lines keep moving
- `mall` (can add `night`): three shops and a sign that says still open
- `ceiling` (can add `dark`): the house cut open: a vent on top, the dinner room under it. In the vent: `toby size .8` and `toby rises 387 over .01`. At the table: `size .6` and `rises -48`
- `office98`: a brown office in 1998, for `paper old`: a desk with a phone, a fat computer
- `newsroom` (can add `night`): Doge Park News: a big screen, two clocks (HERE and MARS) and the anchor desk. `anchor at desk`. Add `prop chyron` for the bar at the bottom
- `cryptotv` (can add `dump`): the loud crypto channel: a wall of candles, 1000X in neon, rockets, a hype desk and a crawl that never says anything good. `shill at desk`. `scene cryptotv dump` turns it all red
- `podcast`: foam walls, two big microphones, ON AIR. Two at 560 and 1040, or one `at desk`
- `podium`: the press room: blue curtain, seal, flags, a podium. `senator at desk` stands behind it
- `court`: the courtroom. `judge at desk` sits up high behind the bench. Witness box at the right
- `hearing`: a congressional hearing: senators behind a long dais (`senator at desk` is the chair, at 600), the witness table at the right, so put the witness at 1380
- `fed` (can add `night`): the central bank: marble, THE RATE on a dial, a long board table. `banker at desk`. Add `prop printer`
- `summit`: a world summit: flags of everyone (and Mars), a big globe screen, a podium. `general at desk`
- `pit`: the trading pit: walls of numbers, a ticker of bad news, a bell
- `bodega` (can add `day`): the corner shop at 2 am: OPEN 24/7, HODL CHIPS, MUCH COLA, eggs for $9 and a cat that is the manager. `scene bodega day` for daytime
- `protest` (can add `night`): the town square: town hall, a crowd with signs. `protest night` brings candles
- `bunker`: a concrete bunker: red string on a corkboard connecting everything, beans, a bare bulb, old monitors
- `classroom`: a classroom: DOGECOIN! letters, the chalkboard, desks in rows, the teacher's desk with an apple. `teacher at desk`. `prop chalkboard says A|B|C` writes on the board without a second board
- `hell`: downstairs: fire, a PAPER HANDS sign, a cinema that only shows the chart
- `heaven`: upstairs: clouds, a golden gate, DIAMOND PAWS ONLY, a queue number nobody will reach
- `lunar`: the Moon: craters, the Earth far away, the Ð flag. Low gravity. Somebody is already in a crater
- `tunnels`: tunnels under the park: wooden beams, lanterns, a golden bone, a mining rig, a hatch
- `sportsbook`: the sportsbook: a wall of game TVs, the odds board (17-LEG PARLAY, 1 Đ = 1 Đ, L1 AUCTION: LIVE), red booths at the left and the betting counter at the right. `bookie at desk`
- `casino`: the casino floor: HOUSE ALWAYS WINS (EXCEPT 1 Đ = 1 Đ) in neon, slot machines, the big wheel, a velvet rope and the green felt table in front. `dealer at desk` stands behind it; put the bet on the felt with `prop deed at 680` and `prop deed size .62`
- `valet`: out front at night: the marquee of THE GOLDEN BONE, a red carpet, palm trees and the valet stand (PARKING: 40 Đ). Good for a car that pulls up

## Things: `prop NAME at X`

`prop sign at 900` · `prop sign at 900 -200` (second number is height, minus is up) · `prop couch to 2100 over 1.6` (slides) ·
`prop sign on floof` (he carries it) · `prop pizza flies to bork` · `prop couch turns 45` · `prop couch size .5` · `prop couch gone`.
Settings go the same way: `prop sign says HODL`. A second one gets a number: `sign2`.

- `desk`: desk with a laptop. `doge at desk` sits behind it, so put the desk at 560
- `couch`: `doge on couch` sits on it. `doge on couch -70` leaves room for one more
- `sign`: wooden sign. Settings: `says TEXT`
- `tv`: hangs high. Shows any place. Settings: `shows PLACE`
- `car`: race car on the road (scene street). Somebody can ride it
- `rocket`: SUCH SHIP. Has a door and a window seat. Settings: `fire 0-1` · `y -1700 over 2.4` (lifts off)
- `base`: the Mars base from outside. Has a door. Settings: `says TEXT`
- `rover`: Mars car. Somebody can ride it
- `flag`: yellow Ð flag
- `rock`: small red rock
- `grass`: the last grass on Mars, under glass. Settings: `says TEXT`
- `vent`: sells air. Settings: `says TEXT`
- `burgersign`: the tall Much Burger sign by the road. Settings: `says TEXT`
- `clutter`: mess on the floor, more of it means a worse life. Settings: `much 0-9 over 2`
- `wheel`: hamster wheel, for scene brain
- `counter`: shop counter with a till. For somebody behind it: `doge stays behind` and `doge rises 40 over .01`. Settings: `says $4.20`
- `fare`: bus ticket machine. Settings: `says TEXT` · `paid 1`
- `bucket`: mop bucket
- `pizza`: one slice in a box
- `bigphone`: a giant phone with a price chart. Settings: `says $4,100` · `up 1 over 1` (green candle out of the top) · `down 1 over 1` (red one through the bottom) · `low 1` (screen turns red) · `msg LINE|LINE` · `from LANDLORD`
- `pupfun`: the PUP FUN website: a new coin every second
- `kiosk`: a machine to bet on anything. Settings: `says QUESTION?|ANSWER|small line`
- `bench`: stone bench, like a couch: `doge on bench`
- `snowdoge`: a snowman, but a doge
- `snowheap`: a heap of snow
- `hole`: cracks in the ground where something fell
- `plate`: a plate with one bread roll, for dinner. Settings: `potatoes 1`
- `onedoge`: one shining dogecoin
- `ball`: tennis ball
- `cheemsburger`: a burger for Cheems. Settings: `half 1`
- `mistletoe`: hangs from the ceiling
- `wizardcat`: a bad drawing of a cat in a wizard hat
- `emptyplan`: a document with only a title. Settings: `says TITLE`
- `coinform`: the last step of launching a coin. Settings: `says NAME|small line` · `asks QUESTION?`
- `padlock`: a giant padlock. Settings: `says LINE|LINE` · `opens 1 over 1`
- `pigeon`: a pigeon who does not know what a coin is
- `suitcase`: a travel bag
- `flowers`: a bunch of flowers, for an apology
- `bowl`: a dog bowl
- `crate`: a dog crate. Somebody can sit in it
- `cart`: a shopping cart. Somebody can ride it
- `bike`: a bicycle. Somebody can ride it
- `boat`: a small boat. Somebody can ride it
- `plane`: a small plane. Somebody can ride it
- `citrus`: one green citrus on the ground, a quiet nod
- `umbrella`: an umbrella
- `ring`: a ring
- `betbox`: the big betting machine, easy to read up close. Settings: `says LINE|LINE|LINE` · `yes 71` · `a LEFT` · `b RIGHT` (names for the two sides) · `clock 10` · `shows NAP??` (only that, big) · `off 1`
- `betcard`: the same bet as a message on a phone, over the picture. Settings: `says LINE|LINE` · `won +$11`
- `pepperhill`: potatoes under more and more pepper, for dinner. Settings: `much 0-1 over 2` · `spoon 1`
- `pepperfall`: pepper in the air, until it is `gone`. Settings: `from 480` · `to 600` · `much 60` · `wide 40`
- `mill`: a pepper mill in a paw, at any height: `prop mill at 1092 -512`
- `brolly`: a tiny pink umbrella in a paw, at any height
- `borkpaw`: Bork holds a nose shut
- `raincloud`: one cloud that rains on one dog
- `skyhole`: a hole in the ceiling, for dinner. Settings: `snow 1`
- `wallclock`: a clock on the wall, for dinner at 1130. Settings: `says 8:59`
- `rubble`: pieces of ceiling on the table, for dinner. Settings: `snow 1`
- `garybook`: the book Gary wrote
- `cloth`: a cloth with something under it
- `chyron`: the bar at the bottom of a news screen, with a ticker. Put it at 800. Settings: `says BREAKING|WHAT HAPPENED` · `ticker WORDS` (the small line)
- `bigchart`: a giant chart screen on legs. Settings: `says NAME` · `down 1` (red)
- `studiocam`: a studio camera on legs
- `ringlight`: the ring light every channel has
- `onair`: an ON AIR sign. Settings: `off 1`
- `canpile`: a pyramid of energy drinks
- `gavel`: a gavel on its block. Settings: `hit 1 over .1`
- `redphone`: the red phone. Only rings for the end of the world. Settings: `ring 1`
- `printer`: the money printer. Settings: `brrr 1` (bills fly out)
- `rugpull`: a lever that says RUG PULL. Settings: `pulled 1`
- `subpoena`: a very large subpoena. Settings: `says WHO`
- `briefcase`: a briefcase. Settings: `open 1`
- `nameplate`: a name plate for a desk. Settings: `says NAME`
- `chalkboard`: a chalkboard on its own. Without words it explains the blockchain. Settings: `says LESSON|line|line`
- `placard`: one protest sign on a stick. Settings: `says WORDS`
- `receipt`: a receipt that keeps coming. Settings: `says $TOTAL`
- `rocketship`: a small rocket you ride on top of: `ride doge rocketship`, then `prop rocketship fire 1` and `glide rocketship 1100 -900 over 2`. Settings: `fire 1`
- `throne`: a throne. `devil on throne`. Settings: `gold 1` (for Heaven)
- `button`: a big red DO NOT PRESS button. Settings: `pressed 1`
- `lambo`: the yellow car, plate MUCH LAMBO. `ride doge lambo`, then `glide lambo 1100 over 2`. It points left; `prop lambo right 1` turns it round. Settings: `right 1` (points right) · `doors 1` (up)
- `slots`: a slot machine on its own. Settings: `spin 1` · `jackpot 1`
- `deed`: the deed to a house, half signed: a PSDT. Settings: `says WHAT` · `owner NAME` · `signed 1` (the second paw)
- `bigcoin`: a very large coin for one big flip. Look at the other side. Settings: `flip 1` (turns over and over: add arc and spin)
- `odds`: a board of odds on legs. Settings: `says NAME +100|NAME -200` (up to six)
- `auction`: an auction screen that lives on chain. Settings: `says LOT` · `bid 1` (in doge) · `bids 3`
- `parlayslip`: a seventeen-leg parlay ticket, one leg to go. Settings: `lost 1` (the last leg)
- `chipstack`: stacks of casino chips. Settings: `much 0-1`

## Big moments: riding, flying, fire and other worlds

They do not take time by themselves (add `wait`), and `over 2` makes the moving ones take 2 seconds.

- `ride doge rocketship` he goes wherever it goes (`dismount doge` gets him off). `glide rocketship 1100 -900 over 2` slides anybody or anything there,
  `arc rocketship 2000 -1200 over 3` flies there in a curve. Minus is up: `-900` is high in the sky.
- `spin doge 720 over 1`, `scale doge 3.5 over 1` (a giant, `.4` is tiny, `1` normal).
- `float angel` hovers, `ghost doge .6` is see-through, `aura devil hell` glows (gold, holy, hell, neon, green, blue). `off` ends each one.
  Also as acts: `angel floats`, `doge ghosts .6`, `devil glows hell`.
- `emit fire at rocketship` paper bits out of a thing or somebody: fire, flame, smoke, embers, coins, bills, sparks, confetti, hearts, tears. `emit off` stops.
- `fx hell` a whole world over any place: hell, heaven, space, earthquake (the camera shakes), glitch, dream. `fx off`.
- `zoom doge over .4` the camera goes close. `pip lunar LIVE FROM THE MOON` a small live picture of another place in the corner, `pip off`.
- `sting heaven` (white and a choir), `sting hell` (red and thunder), `sting scratch` (record scratch and a freeze). A hard cut you can hear.
- Places for it: `hell`, `heaven`, `lunar` (the Moon, low gravity), `tunnels` (under Mars), with the `rocketship`, `throne` and the big red `button`. Wear
  `horns`, `halo`, `wings`, `crown`, `cape`; hold a `pitchfork` or a `harp`.
- Crypto TV and the news: `cryptotv` (add `dump` for red), `newsroom`, `podcast`, with `prop chyron says BREAKING|DOGE STILL 1 DOGE`, `bigchart`, `studiocam`,
  `ringlight`, `onair`. People: `anchor`, `shill`, `podbro`, `intern`.
- Power: `hearing`, `court`, `fed`, `podium`, `summit`, `pit`, with `gavel`, `redphone`, `printer`, `rugpull`, `subpoena`, `briefcase`, `nameplate`.
  People: `senator`, `judge`, `banker`, `ceo`, `whale`, `general`.
- Town: `classroom` (`prop chalkboard says WHAT IS A BLOCK|A BOX OF RECEIPTS` writes the lesson), `bodega`, `protest`, `bunker`, with `placard` and `receipt`.
  People: `teacher` (hold a `pointer`), `detective`, `tinfoil`, `normie`, `influencer`.
- Casino: `sportsbook` (`bookie at desk`, a wall of games and the odds board), `casino` (`dealer at desk` behind the felt; `prop deed at 610`, `prop deed size .55`), `valet` (out front at night).
  Ride the yellow car: `ride doge lambo`, `glide lambo 1100 over 2`, `emit bills at lambo 0 -120`. Also `slots`, `bigcoin` (`prop bigcoin flip 1` with `arc` and `spin`), `deed`, `odds`, `auction`, `parlayslip`, `chipstack`.
  People: `dealer`, `bookie`, `parlay` (hold a `ticket`), `vip`. Hold `keys`, `chips`, `cards` or a `wad`; `emit chips` throws casino chips.
- Every place hides small jokes on its walls. Put your own in the lines people pause for: a sign, a ticker, a chyron.

## The rest

| Line | What happens |
| --- | --- |
| `wait 1` | nothing happens for a moment |
| `sound boing` | a noise |
| `music theme` | a tune that keeps going |
| `card one couch later` | words on a full screen |
| `level Level 1: The Dip \| couches: 1` | a sign that stays in the corner |
| `crash` | a giant red candle through the screen |
| `candle 1500 over 1.6` | the green one that never stops |
| `effect rain` | weather and magic |
| `snap doge` | sudden zoom on a face |
| `shake 2` | the whole picture shakes |
| `meter sanity 80` | a bar in the corner |
| `meme SO WOW at 900 300` | big words, doge style |
| `fade out over 1` | to black, or back |
| `paper old` | how much like cut paper it looks |
| `title The Dip` | the name of the episode |
| `credit no couches were harmed` | the small joke at the end |
| `language es` | what everybody speaks, when it is not English |
| `poster` | use this moment as the picture before play |
| `pace 1.2` | how fast it all goes |
| `crowd blank` | how the crowd looks |
| `sides THE PLAN \| THE TUESDAY` | names for the halves of scene split |
| `ride doge couch` | rides along on a thing, wherever it goes |
| `dismount doge` | gets off whatever it rides |
| `glide couch 1300 -600 over 2` | anybody or anything slides there, smooth |
| `arc doge 1400 -300 over 2` | flies there in a curve |
| `spin doge 720 over 1` | turns round, in degrees |
| `scale doge 3.5 over 1` | bigger or smaller, over time |
| `float angel` | hovers, like a ghost or an angel |
| `ghost doge .6` | see-through |
| `aura devil hell` | a glow around somebody |
| `emit fire at couch` | paper bits coming out of something |
| `fx hell` | a whole world over any place |
| `zoom doge over .4` | the camera goes close on somebody, smooth |
| `pip lunar LIVE FROM THE MOON` | a small live picture of another place |
| `sting hell` | a hard cut you can hear |
| `countdown 3` | 3, 2, 1 in big numbers, with beeps |

Camera: `camera wide`, `camera close doge`, `camera medium doge`, `camera two doge rug`, `camera follow doge 900`.
Chart: `chart 60` sets it, `chart -20` is a red candle, `chart +14` a green one (write the plus). For scenes monitor, screen and marsbase. `crash` only in monitor or screen.

- **Music:** `theme` `gloom` `stroll` `hush` `godcandle` `party` `cozy` `tense` `sad` `hope` `night` `mars` `muzak` `carol` `silent` `newsdesk` `anthem` `inferno` `vegas`, `off`
- **Sounds:** `boing` `pop` `thud` `slam` `whoosh` `coin` `rumble` `boom` `crickets` `scratch` `whimper` `sparkle` `drag` `typing` `squeak` `gulp` `gasp` `zoom` `horn` `door` `whistle` `smash` `glass` `heartbeat` `alarm` `sob` `choir` `thunder` `launch` `airlock` `beep` `fryer` `error` `bell` `register` `sigh` `flush` `slot` `kaching` `buzz` `tick` `collar` `boof` `jingle` `kazoo` `achoo` `thou` `sniff` `quack` `ding` `grind` `breaking` `airhorn` `gavel` `brrr` `chant` `schoolbell` `dig` `vroom` `jackpot` `chips` `flip`
- **Long ago:** `paper old` makes everything rough, faded and folded, for something that happened years back. It stays until `paper normal`.
  Once in an episode is enough. `paper flat` takes the paper look away.
- **Effects:** `night` `sunset` `memory` `fight` `confetti` `rain` `snow` `poof` `flash` `hell` `heaven` `space` `earthquake` `glitch` `dream` `redflash` `freeze` `speed` `achoo`. `effect rain` stays until `effect rain off`. `effect poof at 800 600` and `effect fight at 800 450 over 2` happen in one spot.

## Making it good

1. **Open at the worst moment**, unexplained, about 10 seconds. Then `card three hours earlier`, then `scene title`.
   Everything in the opening must really happen later, and mean something else by then.
2. **"Therefore" or "but", never "and then".** Every scene happens because of the last one, or in spite of it.
3. **Exact numbers.** "He made money" is nothing. "He had made four doge" is a joke.
4. **New face every line or two.** After an insult: `doge deadpan`, `wait .5`, `snap doge`, `doge twitch`. The silence is the joke.
5. **Rule of three:** normal, normal, unhinged.
6. **Somebody is kind once.** Mean it, and do not joke for two seconds.
7. **Bring back** a detail from the first minute as the last line.
8. Never explain the joke. Never teach. It must be funny with the sound off.

Use 3 to 5 places, close shots for faces, `camera wide` when somebody moves, and other music when the mood turns. Put `poster` right after the
best face: that moment is the picture before play.

## Ideas

When the person has no idea of their own, take one from the middle of this list, not the first, or mix two.

- Bork calls the bottom four times, and the bottom has started to take it personally
- Granny finds out she has been holding doge since 2014, and the whole family is suddenly very nice
- Everybody in the office secretly checks the same chart in the bathroom
- Rug opens a school. The first lesson is free, the exit is not
- Floof asks what a coin does, and the whole park goes quiet
- The park votes to protect a very old bone from thieves, by taking it
- Doge works one night at Much Burger, and a customer only wants air
- Gary tries to spend one evening without saying "lake house"
- Two shibes read the same news: one packs for the moon, one for the basement
- The Moon gets a date at last, and nobody shows up
- Cheems is told a secret, and tells it in a way nobody understands
- Zorb rents out the last grass on Mars by the minute
- She wanted a walk. He opened the chart. She saw the phone
- He promised one walk. Then the candle moved
- First date. The phone had other plans
- The dog is gone. The group chat is not helping
- He fled the chart. The jungle has worse Wi-Fi

## House rules

- Clean enough for a kid, funny for grown-ups. Trader jokes are fine if the story works without them.
- The joke is on greed and on all of us, never on people who lost money. Hodling doge is the happy ending, a new coin is the trouble.
- No price promises, no financial advice, no real coin to buy, nothing against tokens on Dogecoin.
- No real brands: Much Burger and Pup Fun are ours. No real people, except as an obvious parody under a made-up name. Never a made-up quote from
  somebody real.
- Kabosu, the real doge, died in 2024. Honour her, never joke about it.
- Our own jokes and characters. Do not copy lines or characters from South Park or any other show.
- Something real in the news? Use it only if the person gave it to you or you checked it. Do not invent facts, dates or prices.

## Checklist

- [ ] Every place, thing, face, sound, outfit and verb is in this file, spelled the same
- [ ] After every `scene`, everybody who acts has `NAME at X` first (or comes in with `on couch`, `rides car`, `exits base`)
- [ ] Every `prop` has `at` before anything else is done to it
- [ ] Every number is a number, not a blank or a word
- [ ] Starts with `title` and `credit`, has a `poster`, ends with `scene end`, `music theme`, `wait 5`

Something the show does not have? Use the closest thing here and tell the person. New places and characters are possible, but they
are a pack: a small JavaScript file, a different job from an episode.
