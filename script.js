/* ============ YOUR PROJECTS: edit, add or remove here ============
   draw: immune, ohe, lens, voice, book, synapse, carbon or pin */
const PROJECTS = [
  { draw: 'voice', name: 'Voice RAG', short: 'Ask a question out loud in an Indic language and get an answer it can back up.',
    title: 'Voice RAG for Indic languages',
    text: ['Speak or type a question and it answers only when it can trace every claim to a retrieved passage. When it can’t, it says so.', 'Retrieval takes 62 ms at the median. Guardrails check both the question and the answer, and it falls back across several LLM providers. Built with Team After Hours at HackerHouse Goa 2026.'],
    made: 'FastAPI, React, FAISS, multilingual-e5-small', repo: 'https://github.com/aashna-boop/RAG-Goa-AfterHours', demo: 'https://rag-goa-after-hours.vercel.app' },
  { draw: 'immune', name: 'IMMUNE', short: 'Spots anomalies without forgetting what it learned before.',
    text: ['A mixture-of-experts autoencoder that keeps learning. Elastic weight consolidation and experience replay stop it forgetting old patterns as it picks up new ones.', 'It beats its baselines on AUROC, AUPRC and F1, and its copyright is registered with the Government of India.'], made: 'Python, PyTorch' },
  { draw: 'ohe', name: 'OHE Schematic Editor', short: 'Turns railway wiring PDFs into drawings you can edit.',
    text: ['Reads PDFs of overhead railway equipment, classifies the symbols with a 33-rule system and rebuilds them as editable schematics in the browser.', 'Built during my internship at CRIS.'], made: 'FastAPI, React, TypeScript, PostgreSQL' },
  { draw: 'lens', name: 'HiddenLens', short: 'Finds the assumptions nobody wrote down.',
    text: ['Software requirements are full of things people assume and never say. HiddenLens surfaces them using BERT attention entropy and chain-of-thought prompting.'], made: 'BERT, LLMs, NLP' },
  { draw: 'book', name: 'KathaSutra', short: 'Tells a story, paints it, then reads it to you.',
    text: ['An end-to-end AI storyteller that writes the text, makes the pictures and narrates the result.'], made: 'GPT, Stable Diffusion, Whisper, Streamlit' },
  { draw: 'synapse', name: 'SYNAPSE', short: 'Brain signals and hand signs, talking to a computer.',
    text: ['A brain-computer interface that combines EEG with hand-sign recognition. Built with team “DP on DAG” at the CSI 9.0 hackathon.'], made: 'EEG, MediaPipe' },
  { draw: 'carbon', name: 'CarboCalc', short: 'A hackathon carbon calculator that became my first paper.',
    text: ['Estimates your carbon footprint. It started at the Vulture Cloud Innovate Hackathon and grew into my first published paper.'], made: 'Python' },
];
const GITHUB_USERNAME = 'aashna-boop'; // anything you pin on GitHub joins the clothesline by itself

/* ============ helpers ============ */
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, touch = matchMedia('(hover: none)').matches;
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
let toastTimer;
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('on'), 4200); }
// the same drawing can appear twice, so each copy gets its own mask id
let copies = 0;
function draw(name) { const n = ++copies; return DRAWINGS[name].replace(/(id="|url\(#)m-/g, '$1m' + n + '-'); }

/* ============ torn edges ============ */
function tear(el) {
  const sides = el.dataset.torn.split(' '), has = (s) => sides.includes(s);
  const cut = (inset) => {
    const pts = []; let d = 6;
    const step = () => (d = Math.max(1, Math.min(13, d + (Math.random() - .5) * 8)));
    const base = [...Array(70)].map(step);
    return { pts, base, inset };
  };
  const make = (rough, extra) => {
    const p = [], N = rough.top.length - 1, j = () => extra ? extra + Math.random() * 3 : 0;
    for (let i = 0; i <= N; i++) p.push(`${i / N * 100}% ${has('top') ? (rough.top[i] + j()).toFixed(1) + 'px' : '0'}`);
    for (let i = 0; i <= N; i++) p.push(`${has('right') ? `calc(100% - ${(rough.right[i] + j()).toFixed(1)}px)` : '100%'} ${i / N * 100}%`);
    for (let i = N; i >= 0; i--) p.push(`${i / N * 100}% ${has('bottom') ? `calc(100% - ${(rough.bottom[i] + j()).toFixed(1)}px)` : '100%'}`);
    return `polygon(${p.join(',')})`;
  };
  const rough = { top: cut().base, right: cut().base, bottom: cut().base };
  el.style.setProperty('--cutA', make(rough, 0));
  el.style.setProperty('--cutB', make(rough, 3));
}

/* ============ drawings ============ */
$('#desk').innerHTML = DRAWINGS.desk;
if (innerWidth <= 820) $('.desk').setAttribute('viewBox', '306 0 746 470');
$$('[data-draw]').forEach((el) => { el.innerHTML = draw(el.dataset.draw); });
$('#border').innerHTML = DRAWINGS.strip.repeat(10);

if (touch) $('.hero-text > p').textContent = 'I build software, write papers about making AI honest, and sing. This is my desk. Tap something to see what’s behind it.';

/* labels over desk objects */
const tip = $('#tip'), page = $('.page');
$$('.obj').forEach((o) => {
  const show = () => { const a = $('.hit', o).getBoundingClientRect(), b = page.getBoundingClientRect(); tip.textContent = o.dataset.tip; tip.style.left = Math.max(80, Math.min(b.width - 90, a.left - b.left + a.width / 2)) + 'px'; tip.style.top = Math.max(40, a.top - b.top + 12) + 'px'; tip.classList.add('on'); };
  const hide = () => tip.classList.remove('on');
  o.addEventListener('pointerenter', show); o.addEventListener('pointerleave', hide); o.addEventListener('focus', show); o.addEventListener('blur', hide);
});

/* ============ front cover ============ */
// cut-out letters: [letter, paper, ink, tilt, nudge]
$('#cutName').innerHTML = [['A', '#eaa93c', '#5b1830', -7, 0], ['a', '#f5ede0', '#7d2242', 5, 6], ['s', '#dc9fb3', '#451324', -4, -5], ['h', '#8fae93', '#2f1a22', 6, 3], ['n', '#fbe9c4', '#cf4a3c', -6, -2], ['a', '#4a4774', '#fbe9c4', 8, 5]]
  .map(([l, bg, ink, r, y], i) => `<b aria-hidden="true" style="background:${bg};color:${ink};--r:${r}deg;--y:${y}px;--i:${i}">${l}</b>`).join('');
const cover = $('#cover'); let seen = false, openTimer;
try { seen = sessionStorage.getItem('opened'); } catch (e) {}
function openBook() { clearTimeout(openTimer); if (cover.classList.contains('open')) return; cover.classList.add('open'); try { sessionStorage.setItem('opened', '1'); } catch (e) {} setTimeout(() => { if (cover.classList.contains('open')) cover.classList.add('gone'); }, calm ? 0 : 1200); }
function closeBook() { showLights(false); scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); cover.classList.remove('gone'); void cover.offsetWidth; cover.classList.remove('open'); $('#openBook').focus({ preventScroll: true }); }
if (seen || location.hash) cover.classList.add('open', 'gone');
else { openTimer = setTimeout(openBook, 12000); addEventListener('scroll', () => { if (scrollY > 60) openBook(); }, { passive: true }); }
$('#closeBook').onclick = closeBook;
// the cover leans towards the mouse
if (!touch && !calm) cover.addEventListener('pointermove', (e) => { const r = cover.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; cover.style.setProperty('--ty', (x * -5).toFixed(2) + 'deg'); cover.style.setProperty('--tx', ((.5 - y) * 3).toFixed(2) + 'deg'); cover.style.setProperty('--lx', x * 100 + '%'); cover.style.setProperty('--ly', y * 100 + '%'); });
// peel stickers and move them
let dragged = false;
$$('.stick', cover).forEach((el, i) => {
  el.style.setProperty('--n', i); let from = null;
  el.addEventListener('pointerdown', (e) => { clearTimeout(openTimer); from = { x: e.clientX, y: e.clientY, l: el.offsetLeft, t: el.offsetTop }; dragged = false; el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', (e) => { if (!from) return; const dx = e.clientX - from.x, dy = e.clientY - from.y; if (Math.hypot(dx, dy) > 5) dragged = true; if (dragged) { el.style.left = Math.max(-20, Math.min(cover.clientWidth - 40, from.l + dx)) + 'px'; el.style.top = Math.max(-20, Math.min(cover.clientHeight - 40, from.t + dy)) + 'px'; } });
  ['pointerup', 'pointercancel'].forEach((n) => el.addEventListener(n, () => { from = null; }));
});
cover.addEventListener('click', (e) => { if (e.target.closest('.stick')) return; openBook(); });

/* what I'm up to, typed out under the name */
const STATUS = ['debugging something, probably', 'on my second coffee', 'humming at my laptop', 'adding just one more feature', 'arguing with an abstract'];
if (!calm) { let n = 0, at = STATUS[0].length, back = true; const el = $('#status');
  setTimeout(function type() { at += back ? -1 : 1; el.textContent = STATUS[n].slice(0, at); let wait = back ? 28 : 62; if (back && at <= 0) { back = false; n = (n + 1) % STATUS.length; wait = 260; } else if (!back && at >= STATUS[n].length) { back = true; wait = 2600; } setTimeout(type, wait); }, 4500); }

/* ============ show lights ============ */
// eight bulbs, eight notes: Sa Re Ga Ma Pa Dha Ni Sa
const BULBS = [[738, 60], [790, 82], [842, 82], [892, 64], [950, 70], [1004, 90], [1060, 90], [1118, 70]], SCALE = [0, 2, 4, 5, 7, 9, 11, 12];
const lights = $('[data-obj=lights]'), glows = $('#glows'), dark = $('#dark');
BULBS.forEach((_, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'glow'; b.hidden = true; b.style.cssText = `--i:${i};--c:${i % 3 === 1 ? '#ff9fc0' : '#ffc34d'}`; b.setAttribute('aria-label', ['Sa', 'Re', 'Ga', 'Ma', 'Pa', 'Dha', 'Ni', 'high Sa'][i]); b.onpointerenter = () => ring(i); b.onclick = () => ring(i, true); glows.append(b); });
function placeGlows() { const svg = $('.desk'), m = svg.getScreenCTM(), box = svg.getBoundingClientRect(); [...glows.children].forEach((g, i) => { const [x, y] = BULBS[i], px = m.a * x + m.e, py = m.d * (y + 30) + m.f; g.hidden = px > box.right - 6; g.style.left = px + scrollX + 'px'; g.style.top = py + scrollY + 'px'; }); }
let lastRing = 0;
function ring(i, force) {
  if (!document.body.classList.contains('showtime')) return; const now = performance.now(); if (!force && now - lastRing < 90) return; lastRing = now;
  const g = glows.children[i]; g.classList.add('ring'); setTimeout(() => g.classList.remove('ring'), 130);
  wake(); const t = audio.currentTime, f = 523.25 * 2 ** (SCALE[i] / 12);
  [[1, .11, 1.5], [2.76, .03, .5]].forEach(([m, v, len]) => { const o = audio.createOscillator(), a = audio.createGain(); o.frequency.value = f * m; a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(v, t + .008); a.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(a).connect(out); o.start(t); o.stop(t + len); });
}
let lightTimers = [];
function showLights(on) {
  const was = document.body.classList.contains('showtime'); if (on === was) return;
  document.body.classList.toggle('showtime', on); $('#desk').classList.toggle('colour', on); lightTimers.forEach(clearTimeout); lightTimers = []; tip.classList.remove('on');
  if (!on) { [...glows.children].forEach((g) => { g.classList.remove('lit'); g.hidden = true; }); return; }
  placeGlows(); [...glows.children].forEach((g, i) => lightTimers.push(setTimeout(() => { g.classList.add('lit'); if (!g.hidden) ring(i, true); }, 350 + i * 170)));
  lightTimers.push(setTimeout(() => toast('it’s showtime! play the bulbs, move the spotlight'), 1900));
}
lights.addEventListener('click', () => { wake(); showLights(true); });
lights.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); wake(); showLights(true); } });
$('#lightsOff').onclick = () => { showLights(false); lights.focus({ preventScroll: true }); tip.classList.remove('on'); };
addEventListener('keydown', (e) => { if (e.key === 'Escape') showLights(false); });
['pointermove', 'pointerdown'].forEach((n) => addEventListener(n, (e) => { dark.style.setProperty('--sx', e.clientX + 'px'); dark.style.setProperty('--sy', e.clientY + 'px'); }, { passive: true }));
addEventListener('resize', () => { if (document.body.classList.contains('showtime')) placeGlows(); });

/* ============ clothesline ============ */
const pegs = $('#pegs');
function hang(p) {
  const li = document.createElement('li'), i = pegs.children.length;
  li.innerHTML = `<button type="button" class="peg torn" data-torn="bottom" style="--r:${[-2, 1.6, -1.1, 2.2][i % 4]}deg"><i></i><i></i>${draw(p.draw)}<strong>${esc(p.name)}</strong><span class="sm">${esc(p.short)}</span></button>`;
  li.firstChild.addEventListener('click', () => openProject(p));
  pegs.append(li); tear(li.firstChild); watch(li.firstChild);
}
function openProject(p) {
  $('#sheetBody').innerHTML = `<div class="colour">${draw(p.draw)}</div><h2 id="sheetName">${esc(p.title || p.name)}</h2>${p.text.map((t) => `<p>${esc(t)}</p>`).join('')}<p class="madewith">made with ${esc(p.made)}</p>` +
    (p.repo || p.demo ? `<div class="links">${p.demo ? `<a class="inkbtn" href="${esc(p.demo)}" target="_blank" rel="noopener">Try the demo</a>` : ''}${p.repo ? `<a class="inkbtn" href="${esc(p.repo)}" target="_blank" rel="noopener">Read the code</a>` : ''}</div>` : '');
  $('#sheet').showModal();
}
const nudge = (d) => $('#line').scrollBy({ left: d * 640, behavior: calm ? 'auto' : 'smooth' });
$('#prev').onclick = () => nudge(-1); $('#next').onclick = () => nudge(1);

async function hangPinned() {
  const known = new Set(PROJECTS.filter((p) => p.repo).map((p) => p.repo.toLowerCase()));
  for (const url of ['https://pinned.berrysauce.dev/get/' + GITHUB_USERNAME, 'https://gh-pinned-repos.egoist.dev/?username=' + GITHUB_USERNAME]) {
    try {
      const stop = new AbortController(), t = setTimeout(() => stop.abort(), 6000);
      const res = await fetch(url, { signal: stop.signal }); clearTimeout(t);
      const list = res.ok ? await res.json() : null;
      if (!Array.isArray(list) || !list.length) continue;
      list.forEach((r) => {
        const name = r.name || r.repo, repo = `https://github.com/${r.author || r.owner || GITHUB_USERNAME}/${name}`;
        if (!name || known.has(repo.toLowerCase())) return;
        known.add(repo.toLowerCase());
        const about = r.description || 'Freshly pinned on my GitHub.';
        hang({ draw: 'pin', name: name.replace(/[-_]/g, ' '), short: about.length > 110 ? about.slice(0, 107) + '…' : about, text: [about], made: r.language || 'curiosity', repo });
      });
      return;
    } catch (e) { /* try the next source */ }
  }
}

/* on phones there is no hover, so drawings colour in as you reach them */
const seer = touch && 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { setTimeout(() => e.target.classList.add('colour'), 350); seer.unobserve(e.target); } }), { threshold: .55 }) : null;
function watch(el) { if (seer) seer.observe(el); }

$$('[data-torn]').forEach(tear);
PROJECTS.forEach(hang); hangPinned();
$$('.job,.lined,.postcard').forEach(watch); if (seer) $$('.obj').forEach((o, i) => setTimeout(() => o.classList.add('colour'), 1200 + i * 350));

/* ============ notepad beside the jobs ============ */
const pad = $('#padText'), jobs = $$('.job');
function note(t) { if (pad.textContent === t) return; pad.textContent = t; const p = pad.parentElement; p.classList.remove('flip'); void p.offsetWidth; p.classList.add('flip'); }
note(jobs[0].dataset.note);

/* ============ scrolling: border drifts, notepad follows ============ */
let ticking = false;
function onScroll() {
  ticking = false;
  const b = $('#border'), set = b.scrollHeight / 10;
  if (!calm) b.style.transform = `translateY(${-((scrollY * .22) % set)}px)`;
  let best = jobs[0], gap = 1e9;
  jobs.forEach((j) => { const r = j.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - innerHeight * .45); if (d < gap) { gap = d; best = j; } });
  note(best.dataset.note);
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });

/* ============ menu and sheets ============ */
const menu = $('#menu'), menuBtn = $('#menuBtn');
function setMenu(o) { menu.classList.toggle('open', o); menu.inert = !o; menuBtn.setAttribute('aria-expanded', o); menuBtn.textContent = o ? 'close' : 'menu'; }
menuBtn.onclick = () => setMenu(!menu.classList.contains('open'));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });
document.addEventListener('pointerdown', (e) => { if (menu.classList.contains('open') && !e.target.closest('#menu,.tabs')) setMenu(false); });
$('#hurryBtn').onclick = () => { setMenu(false); $('#hurry').showModal(); };
$$('dialog').forEach((d) => d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-close]')) d.close(); }));

/* ============ the harmonium ============ */
// name, computer key, semitones above Sa, black key?
const NOTES = [['Sa','a',0],['re','w',1,1],['Re','s',2],['ga','e',3,1],['Ga','d',4],['Ma','f',5],['ma','t',6,1],['Pa','g',7],['dha','y',8,1],['Dha','h',9],['ni','u',10,1],['Ni','j',11],['Sȧ','k',12]];
const keysEl = $('#keys'), whites = NOTES.filter((n) => !n[3]).length, playing = new Map(); let audio, out, heard = [], whiteCount = 0;
NOTES.forEach(([name, key, , black], i) => {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'key' + (black ? ' black' : ''); b.dataset.i = i;
  b.setAttribute('aria-label', name === 'Sȧ' ? 'high Sa' : black ? (name === 'ma' ? 'sharp Ma' : 'flat ' + name) : name);
  b.innerHTML = (black ? '' : name) + `<small>${key}</small>`;
  if (black) b.style.left = whiteCount / whites * 100 + '%'; else whiteCount++;
  keysEl.append(b);
});
const keyEls = $$('.key');
function wake() {
  if (!audio) { audio = new (window.AudioContext || window.webkitAudioContext)(); out = audio.createDynamicsCompressor(); out.connect(audio.destination); }
  if (audio.state === 'suspended') audio.resume();
}
function press(i) {
  if (playing.has(i)) return; wake();
  const t = audio.currentTime, f = 261.63 * 2 ** (NOTES[i][2] / 12), vol = audio.createGain(), soft = audio.createBiquadFilter();
  soft.type = 'lowpass'; soft.frequency.value = Math.min(3200, f * 5.5); soft.Q.value = .6;
  vol.gain.setValueAtTime(0, t); vol.gain.linearRampToValueAtTime(.17, t + .05);
  // three slightly out-of-tune reeds, like the real thing
  const reeds = [[1, -4, 'sawtooth', .5], [1, 5, 'sawtooth', .45], [.5, 0, 'square', .22]].map(([m, cents, type, g]) => { const o = audio.createOscillator(), a = audio.createGain(); o.type = type; o.frequency.value = f * m; o.detune.value = cents; a.gain.value = g; o.connect(a).connect(soft); o.start(t); return o; });
  soft.connect(vol).connect(out);
  playing.set(i, { reeds, vol, t }); keyEls[i].classList.add('down'); $('#bellows').classList.add('air');
  heard.push(i); heard = heard.slice(-8); $('#heard').textContent = heard.slice(-6).map((n) => NOTES[n][0]).join(' ');
  if (heard.join() === '0,2,4,5,7,9,11,12') finale();
}
function release(i) {
  const n = playing.get(i); if (!n) return; playing.delete(i);
  const t = Math.max(audio.currentTime, n.t + .16); // even a quick tap is heard
  n.vol.gain.setTargetAtTime(0, t, .07); n.reeds.forEach((o) => o.stop(t + .5));
  keyEls[i].classList.remove('down'); if (!playing.size) $('#bellows').classList.remove('air');
}
function finale() {
  document.body.classList.add('all-colour');
  $('#harmNote').textContent = 'you played the whole saptak. look up: everything’s in colour now!';
  toast('a full saptak! the whole sketchbook is coloured in');
}
// mouse and touch: hold a key, or slide across them
const fingers = new Map();
const under = (e) => { const k = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('.key'); return k ? +k.dataset.i : null; };
const lift = (e) => { const i = fingers.get(e.pointerId); if (i != null && ![...fingers].some(([id, v]) => id !== e.pointerId && v === i)) release(i); fingers.delete(e.pointerId); };
keysEl.addEventListener('pointerdown', (e) => { if (e.button) return; const i = under(e); if (i == null) return; e.target.releasePointerCapture?.(e.pointerId); fingers.set(e.pointerId, i); press(i); });
addEventListener('pointermove', (e) => { if (!fingers.has(e.pointerId)) return; const i = under(e), old = fingers.get(e.pointerId); if (i === old) return; lift(e); fingers.set(e.pointerId, i); if (i != null) press(i); });
['pointerup', 'pointercancel'].forEach((n) => addEventListener(n, lift));
// computer keyboard, only while the harmonium is on screen
let near = false; new IntersectionObserver(([e]) => { near = e.isIntersecting; if (!near) [...playing.keys()].forEach(release); }, { threshold: .35 }).observe($('#harm'));
const keyIndex = (e) => { if ((e.key === ' ' || e.key === 'Enter') && e.target.classList?.contains('key')) return +e.target.dataset.i; return NOTES.findIndex((n) => n[1] === e.key.toLowerCase()); };
addEventListener('keydown', (e) => { if (!near || e.repeat || e.ctrlKey || e.metaKey || e.altKey || $('dialog[open]')) return; const i = keyIndex(e); if (i >= 0) { e.preventDefault(); press(i); } });
addEventListener('keyup', (e) => { const i = keyIndex(e); if (i >= 0) release(i); });
addEventListener('blur', () => [...playing.keys()].forEach(release));

/* ============ copy email ============ */
$('#copyBtn').onclick = async () => {
  try { await navigator.clipboard.writeText('aashnasuman19@gmail.com'); toast('copied! talk soon'); const p = $('#plane'); p.classList.remove('fly'); void p.offsetWidth; p.classList.add('fly'); }
  catch (e) { toast('Copying is blocked here. It’s aashnasuman19@gmail.com'); }
};
onScroll();
