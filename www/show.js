// doge.show: starts an episode when somebody taps it, and lets them change a small one. Nothing is counted, stored or sent.
const $ = (s, from = document) => from.querySelector(s), all = (s) => [...document.querySelectorAll(s)], clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const players = [];
/** A show in a frame. It tells where it is, and does what it is told. */
function frame(src, title, hear) {
  const f = Object.assign(document.createElement('iframe'), { src, title, allow: 'autoplay; fullscreen' }); addEventListener('message', (e) => { if (e.source === f.contentWindow && e.data) hear(e.data); });
  return { el: f, send: (type, more) => f.contentWindow?.postMessage({ type, ...more }, '*') };
}


// ── The theater: one player for the whole site. The show runs in a frame, and this puts buttons around it ──────
const SHOWS = JSON.parse($('#shows')?.textContent || '[]'), KEEP = 'doge.show', touch = matchMedia('(pointer: coarse)').matches; let kept = {}; try { kept = JSON.parse(localStorage.getItem(KEEP)) || {}; } catch { /* a private window */ }
const save = () => { try { localStorage.setItem(KEEP, JSON.stringify(kept)); } catch { /* fine without */ } };
const el = (tag, set = {}, ...kids) => { const e = Object.assign(document.createElement(tag), set); e.append(...kids); return e; }, name = (e, t) => { e.setAttribute('aria-label', t); e.title = t; return e; };
const theater = (() => {
  const pp = name(el('button', { className: 'pp' }), 'Pause'), back = name(el('button', { textContent: '−10' }), 'Back 10 seconds'), on = name(el('button', { textContent: '+10' }), 'Forward 10 seconds'), at = name(el('input', { type: 'range', min: 0, step: .1, value: 0 }), 'Where you are in the episode'), time = el('span', { className: 'time' }), subs = el('button', { textContent: 'Subtitles' }), next = el('button', { textContent: 'Next' }), full = el('button', { textContent: 'Full screen' }), shut = name(el('button', { textContent: '←' }), 'Back to the park'), title = el('b');
  const cover = name(el('button', { className: 'touch', tabIndex: -1 }), 'Play or pause'), toast = el('p', { className: 'toast' }), langs = el('div', { className: 'langs', hidden: true }), after = el('div', { className: 'after', hidden: true }), box = el('div', { className: 'theater', role: 'dialog', ariaLabel: 'Player' }, cover, toast, el('div', { className: 'head' }, shut, title), el('div', { className: 'ctl' }, at, el('div', { className: 'tools' }, pp, back, on, time, subs, next, full)), langs, after); box.setAttribute('inert', ''); document.body.append(box);
  let live = null, spare = null, is = {}, idle, count, saved = 0, came = null, wake = null, holding = false, row = 0, hinted = false;
  const after1 = (key) => SHOWS[(SHOWS.findIndex((s) => s.key === key) + 1) % SHOWS.length];
  const awake = () => { box.classList.remove('still'); clearTimeout(idle); if (is.mode === 'play' && !box.classList.contains('asleep')) idle = setTimeout(() => { if (langs.hidden && is.mode === 'play' && !holding) box.classList.add('still'); }, 2800); };
  const say = (text, ms = 0) => { toast.textContent = text; if (ms) setTimeout(() => { if (toast.textContent === text) toast.textContent = ''; }, ms); };
  /** An episode in a frame. Made early, its first lines are already rehearsed when somebody taps */
  function get(key) { if (spare?.key === key) return spare; spare?.el.remove(); const s = { key, up: false }; const f = frame(`play/${key}.html`, `Doge Park: ${SHOWS.find((q) => q.key === key).name}`, (d) => hear(s, d)); Object.assign(s, f); f.el.tabIndex = -1; f.el.onload = () => f.send('park-plain'); box.prepend(f.el); return spare = s; }
  function hear(s, d) {
    if (d.type === 'park-now' && !s.up) { s.up = true; s.send('park-plain'); if (s === live) begin(); }
    if (s !== live) return; if (d.type === 'park-tap') { cover.hidden = true; return say('Tap the picture once more, for the sound'); }
    if (d.type !== 'park-now' || !s.began) return; const was = is.mode; if (d.hold && !is.hold) say('Rehearsing the next lines…'); if (!d.hold && is.hold) say(''); is = d; if (d.mode === 'play' && d.now > s.from + .1) { if (cover.hidden) { cover.hidden = false; say(''); } }
    at.max = d.end; if (!holding) at.value = d.mode === 'over' ? d.end : d.now; time.textContent = `${clock(at.value)} / ${clock(d.end)}`; const going = d.mode === 'play' || d.hold; pp.classList.toggle('stopped', !going); name(pp, going ? 'Pause' : 'Play'); subs.hidden = (d.languages?.length || 0) < 2; if (was !== d.mode) { awake(); lamp(d.mode === 'play'); }
    if (d.mode === 'play' && Math.abs(d.now - saved) > 3) { saved = d.now; if (d.now > 8 && d.now < d.end - 12) kept[s.key] = { at: Math.floor(d.now), end: Math.floor(d.end), on: Date.now() }; else delete kept[s.key]; save(); }
    if (d.mode === 'play' && d.end - d.now < 25) get(after1(s.key).key); if (d.mode === 'over' && was !== 'over') over(s.key);
  }
  function begin() { const s = live; if (s.began) return; s.began = true; s.from = kept[s.key]?.at ?? 0; if (s.language ?? kept.language) s.send('park-language', { code: kept.language }); s.send('park-seek', { to: s.from }); }
  async function lamp(yes) { try { if (yes) wake ??= await navigator.wakeLock?.request('screen'); else { await wake?.release(); wake = null; } } catch { wake = null; } }
  function over(key) {
    delete kept[key]; save(); const n = after1(key); row++; let left = row % 4 ? 8 : 0; const go = el('button', { className: 'btn gold', textContent: left ? `Play next (${left})` : 'Much yes' }), stay = el('button', { textContent: 'Back to the park', onclick: close }), again = el('button', { textContent: 'Watch again', onclick: () => { hush(); live.from = 0; live.send('park-seek', { to: 0 }); } });
    go.onclick = () => { hush(); play(n.key); }; const pic = el('span', { className: 'pic' }, el('img', { src: `pictures/${n.key}.jpg`, alt: '' })); after.replaceChildren(el('p', { textContent: left ? 'Next episode' : 'Four in a row. Still watching? Doge fell asleep.' }), pic, el('b', { textContent: n.name }), el('p', { textContent: n.line }), el('p', { className: 'acts' }, go, again, stay)); after.hidden = false; go.focus();
    if (left) count = setInterval(() => { if (document.hidden) return; if (!--left) go.click(); else go.textContent = `Play next (${left})`; }, 1000);
  }
  function hush() { clearInterval(count); after.hidden = true; }
  function play(key) {
    hush(); langs.hidden = true; cover.hidden = false; say(''); live?.el.remove(); live = get(key); spare = null; live.el.classList.add('live'); is = {}; saved = 0; title.textContent = SHOWS.find((q) => q.key === key).name; time.textContent = ''; pp.classList.add('stopped');
    if (!box.classList.contains('open')) { came = document.activeElement; box.classList.add('open'); box.removeAttribute('inert'); for (const e of document.body.children) if (e !== box) e.setAttribute('inert', ''); document.documentElement.style.overflow = 'hidden'; try { history.pushState({ show: key }, ''); } catch { /* opened from a folder */ } if (touch) big(); shut.focus({ preventScroll: true }); }
    if (live.up) begin(); awake();
  }
  // A phone goes sideways by itself where the browser allows it. Where it does not, it is told once
  async function big() { try { await box.requestFullscreen({ navigationUI: 'hide' }); await screen.orientation.lock('landscape'); } catch { /* an iPhone, or a computer that cannot turn */ } setTimeout(() => { if (touch && !hinted && innerHeight > innerWidth) { hinted = true; say('Turn your phone sideways for the big picture', 4500); } }, 700); }
  function close() { if (!box.classList.contains('open')) return; hush(); lamp(false); live?.el.remove(); live = null; is = {}; box.classList.remove('open'); box.setAttribute('inert', ''); for (const e of document.body.children) if (e !== box) e.removeAttribute('inert'); document.documentElement.style.overflow = ''; if (document.fullscreenElement) document.exitFullscreen(); if (history.state?.show) history.back(); came?.focus?.({ preventScroll: true }); going(); }
  const toggle = () => { if (live?.began) live.send('park-toggle'); }, jump = (s) => { if (live?.began && is.end) { live.from = Math.max(0, Math.min(is.now + s, is.end - .5)); live.send('park-seek', { to: live.from }); awake(); } };
  cover.onclick = () => { if (touch && box.classList.contains('still')) return awake(); if (!langs.hidden) { langs.hidden = true; return; } toggle(); awake(); }; cover.ondblclick = () => full.click(); pp.onclick = toggle; back.onclick = () => jump(-10); on.onclick = () => jump(10); next.onclick = () => play(after1(live.key).key); shut.onclick = close; addEventListener('popstate', close); box.addEventListener('pointermove', awake); box.addEventListener('focusin', awake);
  at.oninput = () => { holding = true; time.textContent = `${clock(at.value)} / ${clock(is.end || 0)}`; awake(); }; at.onchange = () => { holding = false; live.from = Number(at.value); live.send('park-seek', { to: live.from }); };
  if (!box.requestFullscreen) full.hidden = true; full.onclick = () => (document.fullscreenElement ? document.exitFullscreen() : big()); document.addEventListener('fullscreenchange', () => { full.textContent = document.fullscreenElement ? 'Small' : 'Full screen'; });
  subs.onclick = () => { langs.replaceChildren(...is.languages.map((l) => { const b = el('button', { textContent: l.name[0].toUpperCase() + l.name.slice(1), onclick: () => { kept.language = l.code; save(); live.send('park-language', { code: l.code }); langs.hidden = true; } }); b.setAttribute('aria-pressed', l.code === is.language); return b; })); langs.hidden = !langs.hidden; };
  addEventListener('keydown', (e) => { if (!box.classList.contains('open') || e.ctrlKey || e.metaKey || e.altKey) return; const inField = e.target === at, onButton = e.target.tagName === 'BUTTON' && e.target !== cover; const act = { ' ': !onButton && toggle, k: toggle, ArrowLeft: !inField && (() => jump(-10)), ArrowRight: !inField && (() => jump(10)), f: () => full.click(), c: () => !subs.hidden && subs.click(), n: () => next.click(), Escape: () => (!langs.hidden ? (langs.hidden = true) : close()) }[e.key]; if (act) { e.preventDefault(); act(); awake(); } });
  return { play, get: (key) => { if (!live) get(key); }, stop: () => { if (is.mode === 'play') toggle(); }, close };
})();
players.push(theater);

for (const a of all('a.watch')) { const go = (e) => { if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return; e.preventDefault(); theater.play(a.dataset.key); }; a.addEventListener('click', go); let soon; a.addEventListener('pointerenter', () => { soon = setTimeout(() => theater.get(a.dataset.key), 250); }); a.addEventListener('pointerleave', () => clearTimeout(soon)); }
// The big one is made ready while somebody reads its name, unless they are saving data
const net = navigator.connection, billed = $('.bill a.watch'); if (billed && !net?.saveData && !/2g/.test(net?.effectiveType || '')) addEventListener('load', () => setTimeout(() => theater.get(billed.dataset.key), 500));
const any = $('#any'); if (any) any.onclick = () => theater.play(SHOWS[1 + Math.floor(Math.random() * (SHOWS.length - 1))].key);
function going() {
  for (const li of all('.row li[data-key]')) { const k = kept[li.dataset.key], far = $('.far', li); far.hidden = !k; if (k) far.style.width = `${100 * k.at / k.end}%`; } for (const a of all('.bill a.watch')) $('span', a).textContent = kept[a.dataset.key] ? 'Keep watching' : 'Play';
  const box = $('#going'); if (!box) return; const list = SHOWS.filter((s) => kept[s.key]).sort((a, b) => kept[b.key].on - kept[a.key].on); box.hidden = !list.length; $('ul', box).replaceChildren(...list.map((s) => { const li = $(`#episodes li[data-key="${s.key}"]`).cloneNode(true); $('p', li).textContent = `${Math.max(1, Math.round((kept[s.key].end - kept[s.key].at) / 60))} min left`; $('a.watch', li).onclick = (e) => { e.preventDefault(); theater.play(s.key); }; return li; }));
}
going();
for (const r of all('.rail')) { const ul = $('ul', r), [back, on] = ['.back', '.on'].map((q) => $(q, r)); if (!back) continue; const look = () => { back.disabled = ul.scrollLeft < 8; on.disabled = ul.scrollLeft > ul.scrollWidth - ul.clientWidth - 8; }; back.onclick = () => ul.scrollBy({ left: -ul.clientWidth * .8, behavior: 'smooth' }); on.onclick = () => ul.scrollBy({ left: ul.clientWidth * .8, behavior: 'smooth' }); ul.addEventListener('scroll', look, { passive: true }); addEventListener('resize', look); look(); }

const copy = async (text, b) => { const was = b.textContent; try { await navigator.clipboard.writeText(text); } catch { const t = Object.assign(document.createElement('textarea'), { value: text }); document.body.append(t); t.select(); document.execCommand('copy'); t.remove(); } b.textContent = 'Copied'; setTimeout(() => { b.textContent = was; }, 1600); };
for (const b of all('.share')) b.onclick = () => copy(b.dataset.link, b); for (const b of all('.copy')) b.onclick = () => copy($('#' + b.dataset.from).textContent, b);

// The small episode anybody can change. Every line is a field, the one being played lights up
const list = $('#lines'); if (list) {
  const home = $('#how-text').textContent.trim(), stage = $('#stage'), oops = $('#oops'), run = $('#run'), places = all('[data-place]'); let show, ready = 0, told = [], n = 0, wait, wanted = null, playing = false;
  const rows = () => [...list.children], text = () => rows().map((r) => $('input', r).value).join('\n');
  function draw(script) { list.replaceChildren(...script.split('\n').map((line, i) => { const li = document.createElement('li'), f = Object.assign(document.createElement('input'), { value: line, spellcheck: false, autocomplete: 'off' }); f.setAttribute('aria-label', `Line ${i + 1}`); f.oninput = () => { li.classList.toggle('talk', /^\w+: /.test(f.value)); tell(i); }; f.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); play(i); } }; li.classList.toggle('talk', /^\w+: /.test(line)); li.append(f); return li; })); mark(); }
  function mark() { const now = $('input', rows().find((r) => /^scene /.test($('input', r).value)) || list)?.value.split(' ') || []; for (const b of places) b.setAttribute('aria-pressed', now.includes(b.dataset.place)); }
  function open() { if (show) return; show = frame(stage.dataset.show, 'The small episode you can change', hear); stage.replaceChildren(show.el); }
  function tell(row, go = null) { open(); mark(); clearTimeout(wait); wanted = go; wait = setTimeout(() => { if (ready) show.send('park-tell', { text: text(), row, n: ++n }); }, go === null ? 250 : 0); }
  const play = (row = 0) => { for (const p of players) p.stop(); tell(row, row); };
  function hear(d) {
    if (d.type === 'park-ready') { ready = 1; tell(0, wanted); }
    if (d.type === 'park-told' && d.n === n) { told = d.rows; rows().forEach((r) => r.classList.remove('bad')); for (const m of d.marks) rows()[m.row - 1]?.classList.add('bad'); oops.textContent = d.marks[0] ? `Line ${d.marks[0].row}: ${d.marks[0].why}` : ''; if (wanted !== null) { show.send('park-play', { from: wanted ? Math.max(0, (told[wanted] || 0) - .3) : 0 }); wanted = null; } }
    if (d.type === 'park-now') { playing = d.mode === 'play'; run.textContent = playing ? 'Pause' : 'Play it'; let here = -1; if (playing) told.forEach((t, i) => { if (t !== undefined && t !== null && t <= d.now + .05) here = i; }); rows().forEach((r, i) => { if (r.classList.toggle('now', i === here) && !list.contains(document.activeElement)) list.scrollTop = r.offsetTop - list.clientHeight / 2; }); }
  }
  run.onclick = () => (playing ? show.send('park-pause') : play());
  for (const b of places) b.onclick = () => { const r = rows().find((q) => /^scene /.test($('input', q).value)); if (!r) return; const f = $('input', r), w = f.value.split(' '), k = b.dataset.place; f.value = (w.includes(k) ? w.filter((q) => q !== k) : [...w, k]).join(' '); play(); };
  $('#undo').onclick = () => { draw(home); tell(0); };
  $('#writer').onclick = async (e) => { if (!self.CompressionStream) return; e.preventDefault(); const to = e.currentTarget.href, b = new Uint8Array(await new Response(new Blob([text()]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer()); location.href = `${to}#d=${btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')}`; };
  draw(home); new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); open(); } }, { rootMargin: '200px' }).observe(stage);
}
