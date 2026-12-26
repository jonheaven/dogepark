/** One line about everything an AI cannot see. guide.mjs stops the build when something in the show has no line here, or the other way around. */
export const PLACES = {
  title: 'the opening with the logo. It shows the `title`. Wait 4.2 to 4.5 here, nobody needs to be in it',
  end: 'the closing card with the `credit` joke. Always the last scene, `wait 5`',
  room: "Doge's living room: rug, window, calendar, SOON poster. Empty floor, so add a couch or desk",
  monitor: 'somebody at a computer, his face and a big chart together. Put him there with `at desk`',
  screen: 'only the chart, full size',
  street: 'houses, road, Shibe St', park: 'the dog park: gate, stone bench at the left, pond at the right', space: 'stars, the edge of Earth. `moon at 640` makes the Moon a character',
  split: 'two places side by side: `scene split park room`. Characters at 400 and 1200',
  mars: 'red desert, low gravity', marsbase: 'inside the base, with a small chart on the wall',
  store: 'night shop with shelves and a cold drinks door', burger: 'Much Burger, our own burger place. Add `prop counter`', office: 'desks, a chart that says SYNERGY', bathroom: 'sinks, a stall that is out of order',
  brain: 'inside a head. `scene brain bus` shows the bus through the eyes', bus: 'inside a moving bus',
  basement: 'a cold, dark basement flat: bed, icy radiator', dinner: 'a long christmas dinner table, fireplace, tree. Characters sit behind the table by themselves', snowpark: 'the dog park in snow',
  cabin: 'inside a spaceship, rubber ducks floating', live: 'a livestream of the penguin computer Brrr, no puppets needed',
  bedroom: 'his room: bed, clock, a poster that says SOON. The chart lives on the phone', kitchen: 'fridge, counter, one bowl. Where apologies happen',
  backyard: 'fence, grass, the back of the house', laundromat: 'washers that never finish', rooftop: 'the city from above, good for a bad idea',
  beach: 'sand, water, one umbrella', jungle: 'trees, vines, a river, bad signal', airport: 'VERY WAIT. The board never says on time',
  vet: 'SUCH SHOT. A table and a red cross', school: 'MUCH LEARN. Desks in rows', highway: 'a long road. The lines keep moving', mall: 'three shops and a sign that says still open',
  ceiling: 'the house cut open: a vent on top, the dinner room under it. In the vent: `toby size .8` and `toby rises 387 over .01`. At the table: `size .6` and `rises -48`', office98: 'a brown office in 1998, for `paper old`: a desk with a phone, a fat computer',
};
export const THINGS = {
  desk: 'desk with a laptop. `doge at desk` sits behind it, so put the desk at 560', couch: '`doge on couch` sits on it. `doge on couch -70` leaves room for one more', sign: 'wooden sign', tv: 'hangs high. Shows any place', car: 'race car on the road (scene street). Somebody can ride it',
  rocket: 'SUCH SHIP. Has a door and a window seat', base: 'the Mars base from outside. Has a door', rover: 'Mars car. Somebody can ride it', flag: 'yellow Ð flag', rock: 'small red rock', grass: 'the last grass on Mars, under glass', vent: 'sells air',
  burgersign: 'the tall Much Burger sign by the road', clutter: 'mess on the floor, more of it means a worse life', wheel: 'hamster wheel, for scene brain', counter: 'shop counter with a till. For somebody behind it: `doge stays behind` and `doge rises 40 over .01`', fare: 'bus ticket machine', bucket: 'mop bucket', pizza: 'one slice in a box',
  bigphone: 'a giant phone with a price chart', pupfun: 'the PUP FUN website: a new coin every second', kiosk: 'a machine to bet on anything', bench: 'stone bench, like a couch: `doge on bench`', snowdoge: 'a snowman, but a doge', snowheap: 'a heap of snow', hole: 'cracks in the ground where something fell', plate: 'a plate with one bread roll, for dinner', onedoge: 'one shining dogecoin', ball: 'tennis ball', cheemsburger: 'a burger for Cheems', mistletoe: 'hangs from the ceiling',
  wizardcat: 'a bad drawing of a cat in a wizard hat', emptyplan: 'a document with only a title', coinform: 'the last step of launching a coin', padlock: 'a giant padlock', pigeon: 'a pigeon who does not know what a coin is',
  suitcase: 'a travel bag', flowers: 'a bunch of flowers, for an apology', bowl: 'a dog bowl', crate: 'a dog crate. Somebody can sit in it',
  cart: 'a shopping cart. Somebody can ride it', bike: 'a bicycle. Somebody can ride it', boat: 'a small boat. Somebody can ride it',
  plane: 'a small plane. Somebody can ride it', citrus: 'one green citrus on the ground, a quiet nod', umbrella: 'an umbrella', ring: 'a ring',
  betbox: 'the big betting machine, easy to read up close', betcard: 'the same bet as a message on a phone, over the picture', pepperhill: 'potatoes under more and more pepper, for dinner', pepperfall: 'pepper in the air, until it is `gone`', mill: 'a pepper mill in a paw, at any height: `prop mill at 1092 -512`', brolly: 'a tiny pink umbrella in a paw, at any height', borkpaw: 'Bork holds a nose shut', raincloud: 'one cloud that rains on one dog', skyhole: 'a hole in the ceiling, for dinner', wallclock: 'a clock on the wall, for dinner at 1130', rubble: 'pieces of ceiling on the table, for dinner', garybook: 'the book Gary wrote', cloth: 'a cloth with something under it',
};
/** Settings a thing understands: `prop kiosk says ...` */
export const SETTINGS = {
  sign: 'says TEXT', tv: 'shows PLACE', rocket: 'fire 0-1 · y -1700 over 2.4 (lifts off)', base: 'says TEXT', grass: 'says TEXT', vent: 'says TEXT', burgersign: 'says TEXT', clutter: 'much 0-9 over 2', counter: 'says $4.20', fare: 'says TEXT · paid 1',
  bigphone: 'says $4,100 · up 1 over 1 (green candle out of the top) · down 1 over 1 (red one through the bottom) · low 1 (screen turns red) · msg LINE|LINE · from LANDLORD', kiosk: 'says QUESTION?|ANSWER|small line', plate: 'potatoes 1', cheemsburger: 'half 1',
  emptyplan: 'says TITLE', coinform: 'says NAME|small line · asks QUESTION?', padlock: 'says LINE|LINE · opens 1 over 1',
  betbox: 'says LINE|LINE|LINE · yes 71 · a LEFT · b RIGHT (names for the two sides) · clock 10 · shows NAP?? (only that, big) · off 1', betcard: 'says LINE|LINE · won +$11', pepperhill: 'much 0-1 over 2 · spoon 1', pepperfall: 'from 480 · to 600 · much 60 · wide 40', skyhole: 'snow 1', rubble: 'snow 1', wallclock: 'says 8:59',
};
export const PEOPLE = {
  doge: 'patience. Calm, puzzled, kind. The only one who talks doge ("such small. wow.")', bork: 'hype. HODL cap and sunglasses, knows everything, is always wrong', floof: 'honesty. A small excited pup who asks the plain question', rug: 'a cat in a tie. Sells you things', narrator: 'a calm voice, never seen. Never explains the joke', moon: 'the Moon, still waiting. Only in scene space',
  zorb: 'lives on Mars, broke',
  toby: 'our loveable loser: hoodie, tired eyes, always one coin away from rich', gary: 'the successful relative with glasses, a lake house and a safe job', granny: 'kind, sharper than everybody', cheems: 'says m in words ("hemlo", "cheemsburger"). Sits in profile, always means well', elong: 'Elong Mutt, a human, always long. An obvious parody, never real quotes', brrr: 'a penguin computer. Only a voice, and the picture in scene live',
  parrot: 'a jungle bird. Small, loud, repeats the last bad idea',
  younggary: 'Gary in 1998, far too much hair. Only for long ago', broker: 'a polite voice on the phone', duck: 'cannot be bought. Quacks at most',
};

// The news, power, town and beyond packs (December 2026)
Object.assign(PLACES, {
  newsroom: 'Doge Park News: a big screen, two clocks (HERE and MARS) and the anchor desk. `anchor at desk`. Add `prop chyron` for the bar at the bottom',
  cryptotv: 'the loud crypto channel: a wall of candles, 1000X in neon, rockets, a hype desk and a crawl that never says anything good. `shill at desk`. `scene cryptotv dump` turns it all red',
  podcast: 'foam walls, two big microphones, ON AIR. Two at 560 and 1040, or one `at desk`',
  podium: 'the press room: blue curtain, seal, flags, a podium. `senator at desk` stands behind it',
  court: 'the courtroom. `judge at desk` sits up high behind the bench. Witness box at the right',
  hearing: 'a congressional hearing: senators behind a long dais (`senator at desk` is the chair, at 600), the witness table at the right, so put the witness at 1380',
  fed: 'the central bank: marble, THE RATE on a dial, a long board table. `banker at desk`. Add `prop printer`',
  summit: 'a world summit: flags of everyone (and Mars), a big globe screen, a podium. `general at desk`',
  pit: 'the trading pit: walls of numbers, a ticker of bad news, a bell',
  bodega: 'the corner shop at 2 am: OPEN 24/7, HODL CHIPS, MUCH COLA, eggs for $9 and a cat that is the manager. `scene bodega day` for daytime',
  protest: 'the town square: town hall, a crowd with signs. `protest night` brings candles',
  bunker: 'a concrete bunker: red string on a corkboard connecting everything, beans, a bare bulb, old monitors',
  classroom: 'a classroom: DOGECOIN! letters, the chalkboard, desks in rows, the teacher\'s desk with an apple. `teacher at desk`. `prop chalkboard says A|B|C` writes on the board without a second board',
  hell: 'downstairs: fire, a PAPER HANDS sign, a cinema that only shows the chart',
  heaven: 'upstairs: clouds, a golden gate, DIAMOND PAWS ONLY, a queue number nobody will reach',
  lunar: 'the Moon: craters, the Earth far away, the Ð flag. Low gravity. Somebody is already in a crater',
  tunnels: 'tunnels under the park: wooden beams, lanterns, a golden bone, a mining rig, a hatch',
});
Object.assign(THINGS, {
  chyron: 'the bar at the bottom of a news screen, with a ticker. Put it at 800',
  bigchart: 'a giant chart screen on legs', studiocam: 'a studio camera on legs', ringlight: 'the ring light every channel has', onair: 'an ON AIR sign', canpile: 'a pyramid of energy drinks',
  gavel: 'a gavel on its block', redphone: 'the red phone. Only rings for the end of the world', printer: 'the money printer', rugpull: 'a lever that says RUG PULL', subpoena: 'a very large subpoena', briefcase: 'a briefcase', nameplate: 'a name plate for a desk',
  chalkboard: 'a chalkboard on its own. Without words it explains the blockchain', placard: 'one protest sign on a stick', receipt: 'a receipt that keeps coming',
  rocketship: 'a small rocket you ride on top of: `ride doge rocketship`, then `prop rocketship fire 1` and `glide rocketship 1100 -900 over 2`', throne: 'a throne. `devil on throne`', button: 'a big red DO NOT PRESS button',
});
Object.assign(SETTINGS, {
  chyron: 'says BREAKING|WHAT HAPPENED · ticker WORDS (the small line)', bigchart: 'says NAME · down 1 (red)', onair: 'off 1', redphone: 'ring 1', printer: 'brrr 1 (bills fly out)', rugpull: 'pulled 1', subpoena: 'says WHO', briefcase: 'open 1', nameplate: 'says NAME', gavel: 'hit 1 over .1',
  chalkboard: 'says LESSON|line|line', placard: 'says WORDS', receipt: 'says $TOTAL', rocketship: 'fire 1', throne: 'gold 1 (for Heaven)', button: 'pressed 1',
});
Object.assign(PEOPLE, {
  anchor: 'the news anchor. Calm through everything, deadpan', shill: 'the crypto channel host: neon shades, gold chain, everything is 1000x', podbro: 'the podcast host. Three hours on everything', intern: 'small, carries the coffee, actually runs the show',
  senator: 'an old senator who asks what a wallet is', judge: 'the judge, in a robe', banker: 'the central banker. Controls money, not his face', ceo: 'a tech CEO in a black turtleneck', whale: 'the whale: big, top hat, monocle. Moves markets', general: 'a general who confirms nothing',
  detective: 'the on-chain detective: trench coat, hat, follows the coins. Give him `holds magnifier`', tinfoil: 'tin-foil hat. Right half the time', normie: 'only wanted eggs', influencer: 'films everything with `holds selfie`', teacher: 'the teacher. Glasses, vest, `holds pointer`',
  devil: 'runs Hell like a small business. Horns and cape', angel: 'upstairs management. Halo and wings, kind and tired',
});
// The casino pack (December 2026)
Object.assign(PLACES, {
  sportsbook: 'the sportsbook: a wall of game TVs, the odds board (17-LEG PARLAY, 1 Đ = 1 Đ, L1 AUCTION: LIVE), red booths at the left and the betting counter at the right. `bookie at desk`',
  casino: 'the casino floor: HOUSE ALWAYS WINS (EXCEPT 1 Đ = 1 Đ) in neon, slot machines, the big wheel, a velvet rope and the green felt table in front. `dealer at desk` stands behind it; put the bet on the felt with `prop deed at 680` and `prop deed size .62`',
  valet: 'out front at night: the marquee of THE GOLDEN BONE, a red carpet, palm trees and the valet stand (PARKING: 40 Đ). Good for a car that pulls up',
});
Object.assign(THINGS, {
  lambo: 'the yellow car, plate MUCH LAMBO. `ride doge lambo`, then `glide lambo 1100 over 2`. It points left; `prop lambo right 1` turns it round',
  slots: 'a slot machine on its own', deed: 'the deed to a house, half signed: a PSDT', bigcoin: 'a very large coin for one big flip. Look at the other side',
  odds: 'a board of odds on legs', auction: 'an auction screen that lives on chain', parlayslip: 'a seventeen-leg parlay ticket, one leg to go', chipstack: 'stacks of casino chips',
});
Object.assign(SETTINGS, {
  lambo: 'right 1 (points right) · doors 1 (up)', slots: 'spin 1 · jackpot 1', deed: 'says WHAT · owner NAME · signed 1 (the second paw)', bigcoin: 'flip 1 (turns over and over: add arc and spin)',
  odds: 'says NAME +100|NAME -200 (up to six)', auction: 'says LOT · bid 1 (in doge) · bids 3', parlayslip: 'lost 1 (the last leg)', chipstack: 'much 0-1',
});
Object.assign(PEOPLE, {
  dealer: 'the casino dealer: green visor, bow tie. Has seen everything twice', bookie: 'takes the bets: headset, pencil behind the ear, never smiles', parlay: 'the parlay guy: jersey 17, cap backwards, always one leg away. Give him `holds ticket`', vip: 'the high roller: fur coat, gold shades, a gold Đ. Would bet a house',
});
