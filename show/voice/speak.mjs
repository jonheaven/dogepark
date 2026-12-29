// Made by export.mjs from doginals.lol src/lib/library-kit/park-voice.ts. Turns words into the sounds the voices read.
// src/lib/library-kit/english.ts
var british = (s) => s.replace(/ɜɹ/g, "ɜː").replace(/əɹ/g, "ə").replace(/ɑɹ/g, "ɑː").replace(/ɔɹ/g, "ɔː").replace(/ɑ(?!ː)/g, "ɒ").replace(/O/g, "Q").replace(/æ/g, "a").replace(/i/g, "iː").replace(/u/g, "uː").replace(/ᵻ/g, "ɪ");
var OURS = {
  at: "ˈæt",
  // the list's plain "æt" has no stress and comes out mumbled
  doge: "dˈOʒ",
  dogecoin: "dˈOʒkˌYn",
  doginal: "dˈOʒənəl",
  doginals: "dˈOʒənəlz",
  dogenals: "dˈOʒənəlz",
  shibe: "ʃˈib",
  shibes: "ʃˈibz",
  shiba: "ʃˈibə",
  inu: "ˈinu",
  kabosu: "kəbˈOsu",
  balltze: "bˈɔltsə",
  solonely: "sˌOlˈOnli",
  toby: "tˈObi",
  tobes: "tˈObz",
  pepe: "pˈɛpA",
  hemlo: "hˈɛmlO",
  omkay: "ˌOmkˈA",
  bumger: "bˈʌmɡəɹ",
  momey: "mˈʌmi",
  samved: "sˈAmvd",
  bomght: "bˈɔmt",
  camt: "kˈæmt",
  cheems: "ʧˈimz",
  floof: "flˈuf",
  hodl: "hˈɑdᵊl",
  hodling: "hˈɑdlɪŋ",
  hodler: "hˈɑdləɹ",
  wen: "wˈɛn",
  gm: "ʤˌiˈɛm",
  gn: "ʤˌiˈɛn",
  ngmi: "ˌɛnʤˌiˌɛmˈI",
  wagmi: "wˈæɡmi",
  fomo: "fˈOmO",
  fud: "fˈʌd",
  degen: "dˈiʤən",
  nft: "ˌɛnˌɛftˈi",
  nfts: "ˌɛnˌɛftˈiz",
  ai: "ˌAˈI",
  ok: "ˌOkˈA",
  lol: "lˈOl",
  satoshi: "sətˈOʃi",
  elong: "ˈilˌɔŋ",
  macd: "məkdˈi",
  tl: "tˌiˈɛl",
  dr: "dˈɑktəɹ",
  mr: "mˈɪstəɹ",
  mrs: "mˈɪsəz",
  vs: "vˈɜɹsəz",
  hmm: "hˈʌm",
  shh: "ʃˈʌ",
  ugh: "ˈʌɡ",
  aww: "ˈɔ",
  woof: "wˈʊf",
  arf: "ˈɑɹf",
  lambo: "lˈæmbO",
  lambos: "lˈæmbOz",
  ay: "ˈA",
  // Found by scripts/chotu-words/audit.mjs and a sweep of crypto and doge slang
  ceo: "sˌiˌiˈO",
  haha: "hɑhˈɑ",
  devs: "dˈɛvz",
  mempool: "mˈɛmpˌul",
  koinu: "kˈYnu",
  koinus: "kˈYnuz",
  gmi: "ʤˌiˌɛmˈI",
  ser: "sˈɜɹ",
  onchain: "ˈɑnʧˌAn",
  utxo: "jˌutˌiˌɛksˈO",
  utxos: "jˌutˌiˌɛksˈOz",
  txid: "tˌiˌɛksˌIdˈi",
  dyor: "dˌuˌjʊɹˈOn ɹəsˈɜɹʧ",
  iykyk: "ˌɪf jˌu nˈO jˌu nˈO",
  imo: "ˌIˌɛmˈO",
  idk: "ˌIˌdiˈA",
  smol: "smˈɔl",
  defi: "dˈifI",
  dao: "dˈW",
  dapp: "dˈiˌæp",
  dapps: "dˈiˌæps",
  ord: "ˈɔɹd",
  rugpull: "ɹˈʌɡpˌʊl",
  rugged: "ɹˈʌɡd"
};
var VOWELS = "AIOQWYaiuæɑɒɔəɛɜɪʊʌᵻᵊ";
var isVowel = (c) => !!c && VOWELS.includes(c);
var firstSound = (s) => [...s].find((c) => !"ˈˌ“”".includes(c));
var stress = (s) => {
  if (/[ˈˌ]/.test(s)) return s;
  const at = [...s].findIndex((c) => isVowel(c) && c !== "ᵊ");
  return at < 0 ? s : `${s.slice(0, at)}ˈ${s.slice(at)}`;
};
var lighter = (s) => s.replace(/ˌ/g, "").replace(/ˈ/g, "ˌ");
var withS = (s, gb) => s + (/[ptkfθ]$/.test(s) ? "s" : /[szʃʒʧʤ]$/.test(s) ? gb ? "ɪz" : "ᵻz" : "z");
var withEd = (s, gb) => /[td]$/.test(s) ? s + (gb ? "ɪd" : "ᵻd") : s + (/[pkfθʃsʧ]$/.test(s) ? "t" : "d");
var LETTERS = "A bi si di i ɛf ʤi Aʧ I ʤA kA ɛl ɛm ɛn O pi kju ɑɹ ɛs ti ju vi dˈʌbᵊlju ɛks wI zi".split(" ");
function spelled(word3, gb) {
  const parts2 = [...word3].map((c) => {
    const l = c === "z" && gb ? "zɛd" : LETTERS[c.charCodeAt(0) - 97];
    return lighter(stress(gb ? british(l) : l));
  });
  return parts2.map((p, i) => i === parts2.length - 1 ? p.replace("ˌ", "ˈ") : p).join("");
}
var RULES = /* @__PURE__ */ [
  ["^kn|^gn", "n"],
  ["^wr", "ɹ"],
  ["^x", "z"],
  ["tch|ch", "ʧ"],
  ["sch", "sk"],
  ["sh", "ʃ"],
  ["th", "θ"],
  ["ph", "f"],
  ["wh", "w"],
  ["ck", "k"],
  ["qu", "kw"],
  ["dge", "ʤ"],
  ["tion|sion", "ʃən"],
  ["ous$", "əs"],
  ["ing$", "ɪŋ"],
  ["ng(?![aeiouy])", "ŋ"],
  ["nk", "ŋk"],
  ["igh", "I"],
  ["eau|oa", "O"],
  ["ee|ea|ie|ei", "i"],
  ["oo", "u"],
  ["ou", "W"],
  ["ow$", "O"],
  ["ow", "W"],
  ["oi|oy", "Y"],
  ["ai|ay|ey(?!$)", "A"],
  ["ey$", "i"],
  ["au|aw", "ɔ"],
  ["ew|ue$|ui", "u"],
  ["le$", "ᵊl"],
  ["er$|or$|ar$", "əɹ"],
  ["er|ir|ur", "ɜɹ"],
  ["ar", "ɑɹ"],
  ["or|ore$", "ɔɹ"],
  ["a(?=[bcdfgklmnpstvz]e$)", "A"],
  ["i(?=[bcdfgklmnprstvz]e$)", "I"],
  ["o(?=[bcdfgklmnprstvz]e$)", "O"],
  ["u(?=[bcdfgklmnprstvz]e$)", "u"],
  ["e(?=[bcdfgklmnprstvz]e$)", "i"],
  ["bb", "b"],
  ["cc", "k"],
  ["dd", "d"],
  ["ff", "f"],
  ["gg", "ɡ"],
  ["ll", "l"],
  ["mm", "m"],
  ["nn", "n"],
  ["pp", "p"],
  ["rr", "ɹ"],
  ["ss", "s"],
  ["tt", "t"],
  ["zz", "z"],
  ["c(?=[eiy])", "s"],
  ["g(?=e$)", "ʤ"],
  ["a$", "ə"],
  ["o$", "O"],
  ["i$|y$", "i"],
  ["u$", "u"],
  ["(?<!^.?)e$", ""],
  ["e$", "i"],
  ["^y", "j"],
  ["o(?=[^aeiouy][aeiou])", "O"],
  ["u(?=[^aeiouy][aeiou])", "u"],
  ["a", "æ"],
  ["e", "ɛ"],
  ["i|y", "ɪ"],
  ["o", "ɑ"],
  ["u", "ʌ"],
  ["b", "b"],
  ["c|k|q", "k"],
  ["d", "d"],
  ["f", "f"],
  ["g", "ɡ"],
  ["h", "h"],
  ["j", "ʤ"],
  ["l", "l"],
  ["m", "m"],
  ["n", "n"],
  ["p", "p"],
  ["r", "ɹ"],
  ["s", "s"],
  ["t", "t"],
  ["v", "v"],
  ["w", "w"],
  ["x", "ks"],
  ["z", "z"]
].map(([from, to]) => [new RegExp(from, "y"), to]);
function guess(word3, gb) {
  let out = "";
  for (let i = 0; i < word3.length; ) {
    let step = 1;
    for (const [re, to] of RULES) {
      re.lastIndex = i;
      const m = re.exec(word3);
      if (!m) continue;
      out += to;
      step = m[0].length;
      break;
    }
    i += step;
  }
  return stress(gb ? british(out) : out);
}
var ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ");
var TENS = " ten twenty thirty forty fifty sixty seventy eighty ninety".split(" ");
function numberWords(n) {
  if (n < 20) return ONES[n];
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? ` ${ONES[n % 10]}` : "");
  for (const [size, name] of [[1e12, "trillion"], [1e9, "billion"], [1e6, "million"], [1e3, "thousand"], [100, "hundred"]]) if (n >= size) return `${numberWords(Math.floor(n / size))} ${name}${n % size ? ` ${numberWords(n % size)}` : ""}`;
  return "";
}
function spokenNumber(w) {
  const m = /^([$ÐD]?)(\d[\d,]*)(?:\.(\d+))?(k|m|b|%|x|st|nd|rd|th|s)?$/i.exec(w);
  if (!m || m[1] === "D") return null;
  const n = Number(m[2].replace(/,/g, ""));
  const end = (m[4] ?? "").toLowerCase();
  if (n >= 1e15) return [...m[2].replace(/,/g, "")].map((d) => ONES[Number(d)]).join(" ");
  const year = !m[1] && !m[3] && !end && !m[2].includes(",") && n >= 1100 && n < 2100 && (n >= 2010 || Math.floor(n / 100) % 10 !== 0);
  let words = year ? `${numberWords(Math.floor(n / 100))} ${n % 100 ? n % 100 < 10 ? `oh ${ONES[n % 100]}` : numberWords(n % 100) : "hundred"}` : numberWords(n);
  if (m[1] === "$" && m[3]?.length === 2 && !end) {
    const cents = Number(m[3]);
    const few = cents ? `${numberWords(cents)} cent${cents === 1 ? "" : "s"}` : "";
    return n ? `${numberWords(n)} dollar${n === 1 ? "" : "s"}${few ? ` and ${few}` : ""}` : few || "zero dollars";
  }
  if (m[3]) words += ` point ${[...m[3]].map((d) => ONES[Number(d)]).join(" ")}`;
  if (/st|nd|rd|th/.test(end)) {
    const odd = { one: "first", two: "second", three: "third", five: "fifth", eight: "eighth", nine: "ninth", twelve: "twelfth" };
    words = words.replace(/\w+$/, (l) => odd[l] ?? (l.endsWith("y") ? `${l.slice(0, -1)}ieth` : `${l}th`));
  } else words += { k: " thousand", m: " million", b: " billion", "%": " percent", x: " ex", s: "s" }[end] ?? "";
  return words + (m[1] === "$" ? n === 1 && !m[3] && !end ? " dollar" : " dollars" : m[1] ? " doge" : "");
}
function word(w, d, capitals = false) {
  const gb = d.lang === "gb";
  const known = (x) => Object.hasOwn(OURS, x) ? gb ? british(OURS[x]) : OURS[x] : d.words.get(x);
  const look = (x, deep = 0) => {
    const direct = known(x);
    if (direct) return direct;
    const own = /^(.+)'s?$/.exec(x) && (known(x.replace(/'s?$/, "")) ?? (deep < 2 ? look(x.replace(/'s?$/, ""), deep + 1) : void 0));
    if (own) return withS(own, gb);
    for (const find of deep < 2 ? [known, (q) => q.length > 2 ? look(q, deep + 1) : void 0] : [known]) for (const [end, puts] of [["s", [""]], ["es", [""]], ["ies", ["y"]], ["ed", ["", "e"]], ["ied", ["y"]], ["ing", ["", "e"]], ["in'", ["", "e"]], ["er", ["", "e"]], ["ers", ["", "e"]], ["est", ["", "e"]], ["y", ["", "e"]], ["ly", [""]], ["ness", [""]], ["less", [""]], ["ish", ["", "e"]]]) {
      if (!x.endsWith(end) || x.length < end.length + 2) continue;
      const cut = x.slice(0, -end.length);
      const order = /^(ed|ing|in'|er|ers|est)$/.test(end) && /(^|[^aeiou])[aeiouy][bcdfgklmnpstvz]$/.test(cut) ? [...puts].reverse() : puts;
      const stem = [...order.map((p) => cut + p), .../([bdfgklmnprtvz])\1$/.test(cut) && /^(ed|ing|in'|er|ers|est|y|ish)$/.test(end) ? [cut.slice(0, -1)] : []].map(find).find(Boolean);
      if (!stem) continue;
      if (/s$/.test(end) && !/^(ers|ness|less)$/.test(end)) return withS(stem, gb);
      if (/ed$/.test(end)) return withEd(stem, gb);
      const open = gb && /(ə|ɔː|ɑː|ɜː)$/.test(stem) && /^r|r$|re$/.test(cut + (puts[1] ?? "")) ? `${stem}ɹ` : stem;
      return open + (gb ? british : (q) => q)({ ing: "ɪŋ", "in'": "ɪn", er: "əɹ", ers: "əɹz", est: "ᵻst", y: "i", ly: "li", ness: "nəs", less: "ləs", ish: "ɪʃ" }[end]);
    }
    return void 0;
  };
  const got = look(w);
  if (got) return { s: got };
  if (/(.)\1\1/.test(w)) {
    for (const keep of ["$1$1", "$1"]) {
      const short = look(w.replace(/(.)\1{2,}/g, keep));
      if (short) return { s: short };
    }
    return word(w.replace(/(.)\1{2,}/g, "$1$1"), d, capitals);
  }
  if (!/[aeiouy]/.test(w) || capitals && w.length < 4) return { s: spelled(w.replace(/[^a-z]/g, ""), gb) };
  for (let i = w.length - 3; i > 2; i--) {
    const a = look(w.slice(0, i));
    const b = a && look(w.slice(i));
    if (a && b) return { s: a + lighter(b) };
  }
  return { s: guess(w.replace(/'/g, ""), gb), guessed: true };
}
var isSounds = (t) => /[ˈˌəɪʊʌɑɔɛæɹʃʒʤʧŋðθɡɐ]/.test(t);
var coreOf = (token) => token.normalize("NFC").replace(/[’‘`]/g, "'").replace(/^[^\p{L}\p{N}$Ð]+|[^\p{L}\p{N}%]+$/gu, (cut) => cut === "'" && /in'$/i.test(token) ? cut : "");
var MONTHS = "january february march april may june july august september october november december".split(" ");
var ordinal = (n) => spokenNumber(`${n}th`) ?? String(n);
var SHORT = {
  idk: "I D K",
  imo: "I M O",
  imho: "I M H O",
  irl: "I R L",
  ikr: "I K R",
  lmao: "L mao",
  jk: "just kidding",
  nvm: "never mind",
  omw: "on my way",
  lmfao: "L M F ay O",
  lfg: "L F G",
  dyor: "D Y O R",
  pfp: "P F P",
  ath: "ay T H",
  atl: "ay T L",
  gg: "G G",
  ez: "easy",
  pls: "please",
  plz: "please",
  thx: "thanks",
  ty: "thank you",
  u: "you",
  ur: "your",
  rn: "right now",
  bc: "because",
  cuz: "cause",
  ppl: "people",
  b4: "before",
  gr8: "great",
  fr: "for real",
  ngl: "N G L",
  mcap: "market cap",
  w: "win",
  l: "L",
  "e.g": "for example",
  eg: "for example",
  "i.e": "that is",
  "w/": "with",
  "w/o": "without",
  "b/c": "because",
  "=": "equals",
  "==": "equals",
  "!=": "is not",
  "≠": "is not",
  "->": "to",
  "→": "to",
  "<-": "from",
  "<3": "love",
  "&": "and",
  "+": "plus",
  "@": "at",
  "~": "about",
  "≈": "about",
  "/": "or",
  "×": "times",
  "÷": "divided by"
};
var clockHour = (h) => numberWords(Number(h) % 24 === 0 && Number(h) !== 0 ? 0 : Number(h));
var half = (m) => m === "00" ? "" : m[0] === "0" ? ` oh ${ONES[Number(m[1])]}` : ` ${numberWords(Number(m))}`;
var letters = (w) => [...w.toUpperCase()].map((c) => c === "A" ? "ay" : c).join(" ");
var meridiem = (x) => /^a/i.test(x) ? "ay em" : "pee em";
var FRACTIONS = { "1/2": "one half", "1/3": "one third", "2/3": "two thirds", "1/4": "a quarter", "3/4": "three quarters", "24/7": "twenty four seven", "50/50": "fifty fifty" };
function spokenToken(token, core, before = "", after = "") {
  const bare = token.replace(/[.,!?;:…"')\]”]+$/, "").toLowerCase();
  const prev = coreOf(before);
  if (Object.hasOwn(SHORT, bare)) return SHORT[bare];
  if (Object.hasOwn(SHORT, core.toLowerCase()) && /^[a-z]+$/i.test(core) && core.length > 1) return SHORT[core.toLowerCase()];
  let m;
  if (m = /^(\d{1,2}):(\d{2})(?::\d{2})?\s*([ap])?\.?m?\.?$/i.exec(core)) return `${clockHour(m[1])}${half(m[2]) || (m[3] || /^[ap]\.?m\.?$/i.test(coreOf(after)) ? "" : " o'clock")}${m[3] ? ` ${meridiem(m[3])}` : ""}`;
  if (m = /^(\d{1,2})([ap])\.?m\.?$/i.exec(core)) return `${numberWords(Number(m[1]))} ${meridiem(m[2])}`;
  if ((m = /^([ap])\.?m\.?$/i.exec(core)) && /^\d{1,2}(:\d{2})?$/.test(prev)) return meridiem(m[1]);
  if ((m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(core)) && Number(m[2]) >= 1 && Number(m[2]) <= 12) return `${MONTHS[Number(m[2]) - 1]} ${ordinal(Number(m[3]))} ${spokenNumber(m[1]) ?? m[1]}`;
  if (m = /^(\d[\d,.]*)[-–](\d[\d,.]*)$/.exec(core)) return `${spokenNumber(m[1]) ?? m[1]} to ${spokenNumber(m[2]) ?? m[2]}`;
  if (m = /^(\d+)\/(\d+)$/.exec(core)) return FRACTIONS[core] ?? `${spokenNumber(m[1])} ${["5", "10", "100"].includes(m[2]) ? "out of" : "over"} ${spokenNumber(m[2])}`;
  if (/^[\p{L}\p{N}]+[=+][\p{L}\p{N}]+$/u.test(core)) return core.replace(/=/g, " equals ").replace(/\+/g, " plus ").replace(/\d[\d,.]*/g, (d) => spokenNumber(d) ?? d);
  if (m = /^([-−~≈])(\d[\d,.]*%?)$/.exec(token.replace(/[.,!?;:]+$/, ""))) return `${m[1] === "~" || m[1] === "≈" ? "about" : "minus"} ${spokenNumber(m[2]) ?? m[2]}`;
  if (m = /^(\d[\d,.]*)\+$/.exec(token.replace(/[.,!?;:]+$/, ""))) return `${spokenNumber(m[1]) ?? m[1]} plus`;
  if (m = /^(\d[\d,.]*)(Ð|doge)$/i.exec(core)) return `${spokenNumber(m[1]) ?? m[1]} doge`;
  if (m = /^([A-F])([+-])$/.exec(token.replace(/[.,!?;:]+$/, ""))) return `${letters(m[1])} ${m[2] === "+" ? "plus" : "minus"}`;
  if (m = /^([a-z])(\d{1,3})$/i.exec(core)) return `${letters(m[1])} ${spokenNumber(m[2])}`;
  if (/^([a-z]\.)+[a-z]\.?$/i.test(bare)) return letters(bare.replace(/\./g, ""));
  return null;
}
function soundsOf(text, d, respell = {}) {
  const guessed = [];
  const tokens = text.trim().split(/\s+/).map((raw, n, all) => {
    const token = raw.normalize("NFC").replace(/[’‘`]/g, "'");
    const end = /(\.{2,}|…|[.,!?;:]+)["')\]*”]*$/.exec(token)?.[1] ?? "";
    const stop = /^(e\.g|i\.e|etc|vs|mr|mrs|dr|a\.m|p\.m)\.$/i.test(token) ? "" : /^(\.{2,}|…)$/.test(end) ? "..." : end.includes("?") ? "?" : end.includes("!") ? "!" : end.slice(0, 1);
    let core = coreOf(token);
    const swap = respell[core.toLowerCase()];
    if (swap && isSounds(swap)) return { words: [swap], stop };
    if (swap) core = swap;
    else core = spokenToken(token, core, all[n - 1], all[n + 1]) ?? core;
    core = spokenNumber(core) ?? core.replace(/^\$(?=\p{L})/u, "").replace(/Ð(?=\p{L})/gu, "D").replace(/Ð/g, "doge");
    const words = core.normalize("NFD").replace(/\p{M}/gu, "").replace(/&/g, " and ").split(/[^A-Za-z']+/).filter((w) => /[a-z]/i.test(w));
    return { plain: words, words: words.map((w) => {
      const r = word(w.toLowerCase(), d, /^[A-Z]+$/.test(w) && !/^[^a-z]*$/.test(text));
      if (r.guessed && !swap && !guessed.includes(core)) guessed.push(core);
      return d.accent ? d.accent(w.toLowerCase(), r.s) : r.s;
    }), stop };
  });
  const flat = tokens.flatMap((t) => t.words.map((s, i) => ({ t, i, w: t.plain?.[i]?.toLowerCase() ?? "", s })));
  flat.forEach((x, n) => {
    const next = flat[n + 1];
    const vowel2 = next ? isVowel(firstSound(next.s)) : false;
    const rest = x.t.stop === "" || x.i < x.t.words.length - 1;
    const weak = { a: "ɐ", an: "ɐn", the: vowel2 ? "ði" : "ðə", i: "ˌI", ...next && rest ? { to: vowel2 ? "tʊ" : "tə" } : {} };
    if (Object.hasOwn(weak, x.w) && !(x.w in respell) && (x.w !== "a" || rest)) x.t.words[x.i] = weak[x.w];
    if (x.t.stop && x.i === x.t.words.length - 1 && !x.s.includes("ˈ")) x.t.words[x.i] = x.t.words[x.i].replace(/ˌ(?!.*ˌ)/, "ˈ");
    if (x.w === "live" && /^(to|we|you|they|i|can|will|still|who)$/.test(flat[n - 1]?.w ?? "")) x.t.words[x.i] = "lˈɪv";
    if (x.w === "used" && next?.w === "to") x.t.words[x.i] = d.lang === "gb" ? "jˈuːst" : "jˈust";
  });
  const said = tokens.map((t) => (t.words.filter(Boolean).join("_") || (t.stop ? "" : ",")) + t.stop).join(" ");
  return { said, guessed };
}

// src/lib/library-kit/park-writer.ts
var say = (text) => text.split(" | ").map((part) => {
  const [word3, hint] = part.split(" = ");
  return { word: word3, hint };
});
var SPOTS = say("300 = left | 800 = middle | 1300 = right");
var COMMANDS = {
  scene: { hint: "a new place, everybody leaves the stage", then: ["scenes", "flags", "flags"], example: "scene room night" },
  camera: { hint: "where we look", then: [say("wide = the whole place | close = one face | medium = one shibe | two = two of them | follow = stays with one"), "someone", "someone"], example: "camera close doge over 2" },
  wait: { hint: "nothing happens for a moment", then: [say(".5 = a beat | 1 = a pause | 2 = awkward")], example: "wait 1" },
  prop: { hint: "put a thing on stage", then: ["props", say("at = put it here | to = slide it there | on = give it to somebody | flies = throw it | opens = door open | closes = door shut | turns = tip it over | size = 1 is normal | says = words on a sign | shows = a place on a tv | gone = take it away"), "spot"], example: "prop couch at 1100" },
  aloud: { hint: "a real voice says the next line", then: [say("adam lewis fenrir michael = men | heart bella nicole = women | then 1.2 = higher")], example: "aloud adam hˈI.\ndoge: hi." },
  sound: { hint: "a noise", then: ["sounds"], example: "sound boing" },
  music: { hint: "a tune that keeps going", then: ["tunes"], example: "music theme" },
  card: { hint: "words on a full screen", example: "card one couch later" },
  level: { hint: "a sign that stays in the corner", example: "level Level 1: The Dip | couches: 1" },
  chart: { hint: "move the price", then: [say("60 = start at 60 | -20 = red candle | +20 = green candle")], example: "chart -20 over 1" },
  crash: { hint: "a giant red candle through the screen", example: "crash" },
  candle: { hint: "the green one that never stops", then: [say("1500")], example: "candle 1500 over 1.6" },
  effect: { hint: "weather and magic", then: ["effects", say("at = only here | off = stop it"), SPOTS], example: "effect rain" },
  snap: { hint: "sudden zoom on a face", then: ["someone"], example: "snap doge" },
  shake: { hint: "the whole picture shakes", then: [say("1 = a bit | 2 = a lot")], example: "shake 2" },
  meter: { hint: "a bar in the corner", example: "meter sanity 80" },
  meme: { hint: "big words, doge style", example: "meme SO WOW at 900 300" },
  fade: { hint: "to black, or back", then: [say("out = to black | in = back")], example: "fade out over 1" },
  paper: { hint: "how much like cut paper it looks", then: [say("old = long ago | flat = no paper | normal = back")], example: "paper old" },
  title: { hint: "the name of the episode", example: "title The Dip" },
  credit: { hint: "the small joke at the end", example: "credit no couches were harmed" },
  language: { hint: "what everybody speaks, when it is not English", example: "language es" },
  poster: { hint: "use this moment as the picture before play", example: "poster" },
  pace: { hint: "how fast it all goes", then: [say("1 = quick | 1.2 = normal | 1.5 = slow")], example: "pace 1.2" },
  crowd: { hint: "how the crowd looks", then: ["moods"], example: "crowd blank", rare: true },
  sides: { hint: "names for the halves of scene split", example: "sides THE PLAN | THE TUESDAY", rare: true },
  use: { hint: "load a pack from the chain", example: "use 0000000000000000000000000000000000000000000000000000000000000000i0", rare: true },
  image: { hint: "a picture from the chain", example: "image dog 0000000000000000000000000000000000000000000000000000000000000000i0 300", rare: true },
  tune: { hint: "write your own music", example: "tune mine 120 | lead c4 e4", rare: true },
  ride: { hint: "rides along on a thing, wherever it goes", then: ["someone", "thing", say("0 = middle | -40 = a bit left"), say("0 = on top | 20 = a bit higher"), say("-15 = leans back | 15 = leans forward")], example: "ride doge couch" },
  dismount: { hint: "gets off whatever it rides", then: ["someone"], example: "dismount doge" },
  glide: { hint: "anybody or anything slides there, smooth", then: ["someone", "spot", say("-900 = high up | 0 = on the ground")], example: "glide couch 1300 -600 over 2" },
  arc: { hint: "flies there in a curve", then: ["someone", "spot", say("-1200 = off the top | 0 = on the ground"), say("300 = how high the curve goes")], example: "arc doge 1400 -300 over 2" },
  spin: { hint: "turns round, in degrees", then: ["someone", say("360 = once round | 20 = tips over a bit")], example: "spin doge 720 over 1" },
  scale: { hint: "bigger or smaller, over time", then: ["someone", say("3.5 = a giant | .4 = tiny | 1 = normal")], example: "scale doge 3.5 over 1" },
  float: { hint: "hovers, like a ghost or an angel", then: ["someone", say("1 = hovers | .3 = a little | off = lands")], example: "float angel" },
  ghost: { hint: "see-through", then: ["someone", say(".6 = a ghost | 1 = almost gone | off = solid")], example: "ghost doge .6" },
  aura: { hint: "a glow around somebody", then: ["someone", say("gold | holy | hell | neon | green | blue | off")], example: "aura devil hell" },
  emit: { hint: "paper bits coming out of something", then: [say("fire | flame | smoke | embers | coins | bills | sparks | confetti | hearts | tears | off"), say("at = out of a thing or somebody | off = stop"), "someone"], example: "emit fire at couch" },
  fx: { hint: "a whole world over any place", then: [say("hell | heaven | space | earthquake | glitch | dream"), say("off = stop it")], example: "fx hell" },
  zoom: { hint: "the camera goes close on somebody, smooth", then: ["someone"], example: "zoom doge over .4" },
  pip: { hint: "a small live picture of another place", then: ["scenes", say("LIVE FROM THE MOON")], example: "pip lunar LIVE FROM THE MOON" },
  sting: { hint: "a hard cut you can hear", then: [say("heaven = white and a choir | hell = red and thunder | scratch = record scratch | white | red")], example: "sting hell" }
};
var VERBS = {
  at: { hint: "is standing here", then: ["spot", say("left = looking left | right = looking right")], example: "doge at 600 left" },
  walks: { hint: "walks there", then: ["spot"], example: "doge walks 900" },
  runs: { hint: "runs there", then: ["spot"], example: "doge runs 900" },
  leaves: { hint: "is gone", example: "doge leaves" },
  looks: { hint: "moves the eyes", then: ["someone", []], example: "doge looks up" },
  faces: { hint: "turns around", then: ["someone"], example: "doge faces left" },
  paws: { hint: "moves the paws", then: ["poses"], example: "doge paws up" },
  holds: { hint: "has it in his paw", then: ["items"], example: "doge holds phone" },
  wears: { hint: "puts it on", then: ["wear", "wear", "wear"], example: "doge wears nothing" },
  screams: { hint: "AAAAAA!!", example: "doge screams" },
  takes: { hint: "a double take", example: "doge takes" },
  peeks: { hint: "looks out of the corner of his eye", example: "doge peeks" },
  jumps: { hint: "how many times?", then: [say("1 | 2 | 3")], example: "doge jumps 2" },
  slams: { hint: "both paws on the desk", then: [say("3")], example: "doge slams 3" },
  dances: { hint: "until he stops", example: "doge dances" },
  stops: { hint: "stops dancing", example: "doge stops" },
  sits: { hint: "on the ground", example: "doge sits" },
  stands: { hint: "gets up", example: "doge stands" },
  on: { hint: "is sitting on this", then: ["thing", say("-70 = a bit left | 70 = a bit right")], example: "doge on couch" },
  rides: { hint: "gets in, or on a shoulder", then: ["someone"], example: "rug rides doge" },
  gets: { hint: "gets off", then: [say("off")], example: "rug gets off" },
  enters: { hint: "goes in by the door", then: ["thing"], example: "doge enters couch" },
  exits: { hint: "comes out of the door", then: ["thing"], example: "doge exits couch" },
  floats: { hint: "hovers off the ground", then: [say("1 | .3 | off")], example: "angel floats" },
  ghosts: { hint: "goes see-through", then: [say(".6 | off")], example: "doge ghosts .6" },
  glows: { hint: "a glow around him", then: [say("gold | holy | hell | neon | green | blue | off")], example: "devil glows hell" },
  tilts: { hint: "leans over", then: [say("8 | -8")], example: "doge tilts 8" },
  size: { hint: "1 is normal", then: [say(".5 = tiny | 1 = normal | 2 = giant")], example: "doge size 2" },
  turns: { hint: "in degrees", then: [say("90 = on his side | 180 = upside down | 0 = back up")], example: "doge turns 90" },
  rises: { hint: "off the ground", then: [say("200 = up | 0 = down")], example: "doge rises 200 over 1" },
  stays: { hint: "behind or in front of things", then: [say("behind | front")], example: "doge stays behind" }
};
function apart(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      const swap = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + swap);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  return d[a.length][b.length];
}

// src/lib/library-kit/spanish.ts
var LIGHT = new Set("el la los las de del a al y e o u que en con por para sin un se me te le les lo nos su sus mi mis tu tus si pero como".split(" "));
var PLAIN = { á: "a", é: "e", í: "i", ó: "o", ú: "u" };
var vowel = (c = "") => c !== "" && "aeiouáéíóú".includes(c);
var soft = (c = "") => c !== "" && "eiéí".includes(c);
function parts(w) {
  const out = [];
  for (let i = 0; i < w.length; i += 1) {
    const c = w[i];
    const n = w[i + 1];
    const two = c + (n ?? "");
    const pair = { ch: "ʧ", ll: "ʝ", rr: "r", qu: "k", sh: "ʃ" }[two] ?? (two === "gu" && soft(w[i + 2]) ? "G" : void 0);
    if (pair) {
      out.push({ s: pair });
      i += 1;
      continue;
    }
    if (c === "h") continue;
    if (c === "c") out.push({ s: soft(n) ? "s" : "k" });
    else if (c === "g") out.push({ s: soft(n) ? "x" : "G" });
    else if (c === "y") out.push(vowel(n) ? { s: "ʝ" } : { s: "i", vowel: true });
    else if (c === "x") out.push({ s: "k" }, { s: "s" });
    else if (c === "ü") out.push({ s: "u", vowel: true });
    else if (vowel(c)) out.push({ s: PLAIN[c] ?? c, vowel: true, mark: c in PLAIN });
    else if (c === "r") out.push({ s: i === 0 || "nls".includes(w[i - 1]) ? "r" : "ɾ" });
    else out.push({ s: { b: "B", v: "B", d: "D", j: "x", z: "s", ñ: "ɲ" }[c] ?? c });
  }
  return out;
}
var PAIRS = { ai: "I", au: "W", ei: "A", oi: "oɪ", eu: "eʊ", ou: "O" };
function word2(w) {
  const all = parts(w);
  const weak = (p) => !!p?.vowel && "iu".includes(p.s) && !p.mark;
  all.forEach((p, i) => {
    if (!weak(p)) return;
    if (all[i + 1]?.vowel) p.glide = true;
    else if (all[i - 1]?.vowel && !all[i - 1].glide) p.taken = true;
  });
  const cores = all.filter((p) => p.vowel && !p.glide && !p.taken);
  const marked = cores.findIndex((p) => p.mark);
  const lean = LIGHT.has(w) ? void 0 : cores[marked >= 0 ? marked : Math.max(0, cores.length - (/[aeiouns]$/.test(w) ? 2 : 1))];
  let out = "";
  all.forEach((p, i) => {
    if (p.taken) return;
    const next = all[i + 1];
    out += (p === lean ? "ˈ" : "") + (p.glide ? p.s === "i" ? "j" : "w" : next?.taken ? PAIRS[p.s + next.s] ?? p.s + next.s : p.s);
  });
  return out;
}
function spanish(text, respell = {}) {
  const guessed = [];
  let before = "";
  const said = text.trim().split(/\s+/).map((raw) => {
    const [, open = "", core = "", close = ""] = /^([^\p{L}\p{N}]*)(.*?)([^\p{L}\p{N}]*)$/u.exec(raw.toLowerCase().normalize("NFC"));
    if (open.includes("...")) before = "";
    const own = respell[core] ?? core;
    if (/[^a-záéíóúüñ]/.test(own)) guessed.push(core);
    const s = word2(own.replace(/[^a-záéíóúüñ]/g, ""));
    let out = "";
    for (let i = 0; i < s.length; i += 1) {
      const c = s[i];
      const hard = before === "" || "nmŋ".includes(before) || c === "D" && before === "l";
      let x = { B: hard ? "b" : "β", D: hard ? "d" : "ð", G: hard ? "ɡ" : "ɣ" }[c] ?? c;
      if (c === "n") {
        const next = s.slice(i + 1).replace("ˈ", "")[0];
        if (next && "kGx".includes(next)) x = "ŋ";
        else if (next && "Bp".includes(next)) x = "m";
      }
      out += x;
      if (c !== "ˈ") before = x;
    }
    const stop = close.replace(/[^.,;:!?…]/g, "").replace(/…/g, "...");
    if (stop) before = "";
    return (open.includes("...") ? "..." : "") + out + stop;
  });
  return { said: said.join(" "), guessed };
}

// src/lib/library-kit/park-voice.ts
var VOICES = ["adam", "lewis", "fenrir", "michael", "heart", "bella", "nicole"];
var SPANISH_VOICES = ["alex", "dora"];
var isSpanish = (voice) => SPANISH_VOICES.includes(voice.split("+")[0]);
var langOf = (voice) => voice.startsWith("lewis") ? "gb" : "us";
function readSounds(lang, text) {
  const words = /* @__PURE__ */ new Map();
  let last = "";
  for (const line of text.split("\n")) {
    const gap = line.indexOf(" ");
    last = last.slice(0, line.charCodeAt(0) - 97) + line.slice(1, gap);
    words.set(last, line.slice(gap + 1));
  }
  return { lang, words };
}
var loading = /* @__PURE__ */ new Map();
function loadSounds(lang) {
  let got = loading.get(lang);
  if (!got) {
    got = (async () => {
      const res = await fetch(`/library/sounds-${lang}.bin`);
      if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`);
      return readSounds(lang, await new Response(res.body.pipeThrough(new DecompressionStream("deflate-raw"))).text());
    })();
    loading.set(lang, got);
    got.catch(() => loading.delete(lang));
  }
  return got;
}
var NAME = [...VOICES, ...SPANISH_VOICES].join("|");
var ALOUD = new RegExp(`^(\\s*)aloud(?:\\s+((?:${NAME})(?:\\+(?:${NAME}))*)(?=\\s|$))?(?:\\s+(\\d*\\.?\\d+)(?=\\s|$))?(\\s+robot(?=\\s|$))?\\s*(.*?)\\s*$`, "i");
var TALK = /^\s*\+?[\w/]+(?: +thinks)?:\s*(.+)$/i;
function readAloud(line) {
  const m = ALOUD.exec(line);
  if (!m) return null;
  const parts2 = m[5] ? m[5].split(/\s+/) : [];
  const pairs = parts2.map((p) => /^(\S+?)=(\S+)$/.exec(p));
  const own = !pairs.every(Boolean) && parts2.some((p, i) => !pairs[i] && isSounds(p));
  const stray = own ? void 0 : parts2.find((_, i) => !pairs[i]);
  const pitch = m[3] ? Math.max(0.5, Math.min(2, Number(m[3]))) : 1;
  return { voice: m[2]?.toLowerCase() ?? "adam", pitch, ...m[4] ? { robot: true } : {}, own, ...stray ? { stray } : {}, respell: own ? {} : Object.fromEntries(pairs.flatMap((p) => p ? [[p[1].toLowerCase(), p[2]]] : [])) };
}
var head = (s) => ["aloud", s.voice, ...s.pitch !== 1 ? [String(s.pitch)] : [], ...s.robot ? ["robot"] : []].join(" ");
function writeAloud(speaker, respell = {}) {
  return [head(speaker), ...Object.entries(respell).map(([a, b]) => `${a}=${b}`)].join(" ");
}
var soundsIn = (line) => ALOUD.exec(line)?.[5] ?? "";
var CAST = {
  narrator: { voice: "adam", pitch: 1 },
  doge: { voice: "michael", pitch: 1.1 },
  toby: { voice: "fenrir", pitch: 1.2 },
  gary: { voice: "michael", pitch: 0.87 },
  granny: { voice: "bella+nicole", pitch: 0.9 },
  cheems: { voice: "lewis+michael", pitch: 1.06 },
  bork: { voice: "fenrir+adam", pitch: 0.9 },
  elong: { voice: "adam+michael", pitch: 0.97 },
  rug: { voice: "lewis", pitch: 1.02 },
  brrr: { voice: "adam", pitch: 0.86, robot: true },
  floof: { voice: "bella", pitch: 1.35 },
  moon: { voice: "nicole", pitch: 0.85 },
  zorb: { voice: "lewis", pitch: 1.32 },
  younggary: { voice: "michael", pitch: 0.98 },
  broker: { voice: "heart", pitch: 1.02 },
  // The news, power, town and beyond packs
  anchor: { voice: "michael", pitch: 0.95 },
  shill: { voice: "fenrir", pitch: 1.12 },
  podbro: { voice: "adam+fenrir", pitch: 1.02 },
  intern: { voice: "bella", pitch: 1.2 },
  senator: { voice: "lewis+adam", pitch: 0.86 },
  judge: { voice: "adam", pitch: 0.88 },
  banker: { voice: "lewis", pitch: 0.94 },
  ceo: { voice: "michael", pitch: 1.05 },
  whale: { voice: "adam+michael", pitch: 0.8 },
  general: { voice: "fenrir", pitch: 0.85 },
  detective: { voice: "michael+lewis", pitch: 0.9 },
  tinfoil: { voice: "fenrir+heart", pitch: 1.15 },
  normie: { voice: "heart", pitch: 1 },
  influencer: { voice: "nicole", pitch: 1.25 },
  teacher: { voice: "lewis", pitch: 0.98 },
  devil: { voice: "adam", pitch: 0.78 },
  angel: { voice: "heart+bella", pitch: 1.1 },
  // The casino pack
  dealer: { voice: "lewis", pitch: 1.04 },
  bookie: { voice: "fenrir", pitch: 0.82 },
  parlay: { voice: "michael+fenrir", pitch: 1.16 },
  vip: { voice: "adam+lewis", pitch: 0.84 },
  // Somebody Typed This: small, polite and four seconds old
  barry: { voice: "adam+heart", pitch: 1.24 }
};
var EXTRAS = [{ voice: "heart", pitch: 1.08 }, { voice: "fenrir", pitch: 1 }, { voice: "nicole", pitch: 1.1 }, { voice: "lewis", pitch: 0.92 }, { voice: "bella", pitch: 1.05 }, { voice: "michael", pitch: 1.02 }, { voice: "heart+bella", pitch: 1.2 }, { voice: "adam+lewis", pitch: 1.12 }];
var CAST_ES = {
  narrator: { voice: "alex", pitch: 0.97 },
  doge: { voice: "alex", pitch: 1.06 },
  toby: { voice: "alex", pitch: 1.16 },
  gary: { voice: "alex", pitch: 0.88 },
  bork: { voice: "alex", pitch: 1.22 },
  rug: { voice: "alex", pitch: 0.84 },
  floof: { voice: "dora", pitch: 1.12 },
  moon: { voice: "dora", pitch: 0.92 },
  zorb: { voice: "alex+dora", pitch: 1.3 }
};
var EXTRAS_ES = [{ voice: "dora", pitch: 1 }, { voice: "alex", pitch: 1 }, { voice: "alex+dora", pitch: 1.1 }, { voice: "dora", pitch: 1.2 }];
function speakerFor(who, lang = "en") {
  const named = who.toLowerCase();
  const [cast, extras] = lang === "es" ? [CAST_ES, EXTRAS_ES] : [CAST, EXTRAS];
  const name = !Object.hasOwn(cast, named) && Object.hasOwn(cast, named.replace(/\d+$/, "")) ? named.replace(/\d+$/, "") : named;
  if (Object.hasOwn(cast, name)) return cast[name];
  let h = 7;
  for (const c of name) h = h * 31 + c.charCodeAt(0) >>> 0;
  return extras[h % extras.length];
}
var isScream = (words) => words.split(/\s+/).some((w) => /(.)\1{3,}/i.test(w) && /[a-z]/i.test(w));
function castVoices(text) {
  const out = [];
  const lang = /^\s*language\s+(\w+)/m.exec(text)?.[1]?.toLowerCase();
  let ready = false;
  for (const line of text.split("\n")) {
    const m = /^\s*\+?([\w/]+)(?: +thinks)?:\s*(.+)$/i.exec(line);
    if (m && !ready && !isScream(m[2])) out.push(writeAloud(speakerFor(m[1], lang)));
    out.push(line);
    if (line.replace(/^\s*#.*/, "").trim()) ready = !!readAloud(line);
  }
  return out.join("\n");
}
function talkUnder(lines, row) {
  let i = row + 1;
  while (i < lines.length && !lines[i].replace(/^\s*#.*/, "").trim()) i += 1;
  return TALK.test(lines[i] ?? "") ? i : -1;
}
var voicesIn = (text) => [...new Set(text.split("\n").flatMap((l) => readAloud(l)?.voice ?? []))];
function fits(line, made) {
  const plain = (s) => s.replace(/[ˈˌː.,!?;:_]/g, "").replace(/[əᵊɐʌɑɒɔOQaæ]/g, "a").replace(/[iɪᵻɛ]/g, "i").split(" ");
  const mine = plain(soundsIn(line));
  const theirs = plain(made);
  return mine.length === theirs.length && mine.every((w, i) => apart(w, theirs[i]) <= Math.max(1, Math.ceil(Math.max(w.length, theirs[i].length) * 0.4)));
}
function fillSounds(text, dicts) {
  const lines = text.split("\n");
  const out = { text: "", guessed: [], stale: [], problems: [] };
  const made = lines.map((line, i) => {
    const a = readAloud(line);
    if (!a) return line;
    const under = talkUnder(lines, i);
    if (under < 0) {
      out.problems.push({ row: i + 1, why: "aloud goes right above a line where somebody talks." });
      return "";
    }
    if (a.stray) {
      out.problems.push({ row: i + 1, why: `“${a.stray}” does not belong here. The words to say go on the line below. After the voice comes only word=how it sounds, like hodl=hoddle.` });
      return "";
    }
    if (a.own) {
      const same = isSpanish(a.voice) ? void 0 : dicts[langOf(a.voice)];
      if (same && !fits(line, soundsOf(TALK.exec(lines[under])[1], same).said)) out.stale.push(under + 1);
      return line;
    }
    const d = dicts[langOf(a.voice)];
    const es = isSpanish(a.voice);
    if (!d && !es) return "";
    const words = TALK.exec(lines[under])[1];
    const { said, guessed } = es ? spanish(words, a.respell) : soundsOf(words, d, a.respell);
    out.guessed.push(...guessed.map((w) => ({ row: under + 1, word: w })));
    const late = /^\s*(\.{2,}|…)/.test(TALK.exec(lines[under])[1]) && !said.startsWith(".");
    return `${head(a)} ${late ? "..." : ""}${said}`;
  });
  out.text = made.join("\n");
  return out;
}
export {
  CAST,
  CAST_ES,
  SPANISH_VOICES,
  VOICES,
  castVoices,
  coreOf,
  fillSounds,
  langOf,
  loadSounds,
  numberWords,
  readAloud,
  readSounds,
  soundsIn,
  soundsOf,
  speakerFor,
  talkUnder,
  voicesIn,
  writeAloud
};
