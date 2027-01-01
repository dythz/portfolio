/* DYTHZ portfolio: all interactions. Content comes from content.js (window.SITE). */
(() => {
'use strict';
/* editor preview: on the PC, the editor's frame shows the unsaved changes it keeps in localStorage */
const LOCALHOST = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname), EMBED = /[?&]embed/.test(location.search);
if (LOCALHOST && EMBED) { try { const L = JSON.parse(localStorage.getItem('dythz-live') || 'null'); if (L && L.site && typeof L.projetos === 'string') { window.SITE = L.site; window.PROJETOS = L.projetos; } } catch (e) { } }
if (LOCALHOST && !EMBED) addEventListener('storage', e => { if (e.key === 'dythz-saved') location.reload(); });
const S = window.SITE;
/* the site's era: 'newyear' or 'christmas' (SITE.era in content.js). Colors are in site.css, under [data-era] */
const NY = S.era === 'newyear';
document.documentElement.dataset.era = NY ? 'newyear' : 'christmas';
if (NY) { const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = '#10163A'; }
const GOLD = ['#F6DC96', '#E3B95B', '#C8922E', '#FFF6DC', '#AEBBFF'];
// one piece of falling confetti: a small paper that turns as it falls
const paper = (ctx, x, y, r, turn, spin, col, a) => { ctx.save(); ctx.translate(x, y); ctx.rotate(spin); ctx.scale(1, Math.cos(turn)); ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(-r, -r * 1.7, r * 2, r * 3.4); ctx.restore(); };
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const BOOT = { open: null }; // time the opening shutter split; null while the counter runs
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => 1 - Math.pow(1 - t, 3);
const eio = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
let uid = 0; const nid = p => p + (++uid);
const logo = (fill = 'currentColor', cls = '') => `<svg class="logo ${cls}" viewBox="0 0 4139 2055" aria-hidden="true"><use href="#lg" fill="${fill}"/></svg>`;
const tag = (t = 'Placeholder') => S.showPlaceholderTags ? `<span class="tbdtag">${esc(t)}</span>` : '';
if (!S.showPlaceholderTags) document.documentElement.classList.add('no-tags');
const IG = S.instagram;
const dropbox = u => {
  if (!u) return '';
  try { const x = new URL(u); if (/dropbox\.com$/.test(x.hostname)) { x.searchParams.delete('dl'); x.searchParams.set('raw', '1'); } return x.href; } catch (e) { return u; }
};
const ICON = {
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',
  snd: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>',
  mute: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M17 9l5 6M22 9l-5 6"/></svg>',
  fs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
  com: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 12a8 8 0 1 1-3-6.2L21 4l-1.2 4A8 8 0 0 1 20 12z"/></svg>',
  send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 3L3 10l7 3 3 7z"/></svg>',
  save: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3h12v18l-6-4-6 4z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>'
};
/* Projects come from meus-projetos.js (plain text the owner edits); content.js is the fallback
   and still lends each project its stand-in poster. */
let fromFile = [];
try { if (typeof window.PROJETOS === 'string' && window.parseProjetos) fromFile = window.parseProjetos(window.PROJETOS, S.projects); } catch (e) { fromFile = []; }
/* fixed texts from content.js (texts) go in before any effect splits them into letters */
if (S.texts) {
  $$('[data-t]').forEach(el => { const v = S.texts[el.dataset.t]; if (typeof v === 'string' && v.trim()) el.textContent = v; });
  $$('[data-tp]').forEach(el => { const v = S.texts[el.dataset.tp]; if (typeof v === 'string' && v.trim()) el.placeholder = v; });
}
/* on the owner's PC only: a button to the editor */
if (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) && !/[?&]embed/.test(location.search)) {
  const ed = document.createElement('a'); ed.href = 'editar.html'; ed.className = 'edbtn'; ed.textContent = '✎ Editar site'; document.body.append(ed);
}
/* only projects with a video show up; "show: no" hides one by hand */
const PROJECTS = (fromFile.length ? fromFile : S.projects).filter(p => p && p.title && p.video && !/^(no|n[aã]o|off|false)$/i.test(String(p.show || '').trim()));
S.projects = PROJECTS;
/* a write-up: paragraphs split by a blank line */
const paras = v => String(v || '').trim().split(/\n\s*\n/).filter(Boolean).map(x => `<p>${esc(x.trim()).replace(/\n/g, '<br>')}</p>`).join('');
const storyDL = s => { s = s || {}; const t = [s.text, s.brief, s.did, s.result].filter(Boolean).join('\n\n'); return t ? `<div class="story1">${paras(t)}</div>` : ''; };
const byId = id => PROJECTS.find(p => p.id === id);

/* ---------- helpers ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  const el = e.target; el._vis = e.isIntersecting;
  if (e.isIntersecting && el._show && !el._shown) { el._shown = true; el._show(); }
}), { rootMargin: '80px' });
const watch = (el, show) => { el._vis = false; if (show) el._show = show; io.observe(el); };
function loop(el, fn) {
  let last = performance.now();
  const f = t => { const dt = Math.min(.05, (t - last) / 1000); last = t; if (el._vis && !document.hidden) fn(t / 1000, dt); requestAnimationFrame(f); };
  requestAnimationFrame(f);
}
function tween(dur, fn, delay = 0) {
  if (RM) { fn(1); return Promise.resolve(); }
  const t0 = performance.now() + delay;
  return new Promise(res => {
    const f = t => { const p = clamp((t - t0) / dur, 0, 1); if (t >= t0) fn(p); if (p < 1) requestAnimationFrame(f); else res(); };
    requestAnimationFrame(f);
  });
}
const onResize = (el, fn) => { if (window.ResizeObserver) new ResizeObserver(fn).observe(el); else addEventListener('resize', fn); fn(); };
function canvasIn(host, cls) {
  const c = document.createElement('canvas'); if (cls) c.className = cls;
  c.setAttribute('aria-hidden', 'true'); host.prepend(c);
  const s = { c, ctx: c.getContext('2d'), w: 1, h: 1, dpr: Math.min(devicePixelRatio || 1, 1.5) };
  onResize(host, () => { s.w = c.clientWidth || host.clientWidth || 300; s.h = c.clientHeight || host.clientHeight || 300; c.width = Math.round(s.w * s.dpr); c.height = Math.round(s.h * s.dpr); if (s.ctx) s.ctx.setTransform(s.dpr, 0, 0, s.dpr, 0, 0); });
  return s;
}
function stagger(els, from, to, { dur = 800, step = 40, ez = 'cubic-bezier(.2,.8,.2,1)' } = {}) {
  els.forEach(e => { e.style.transition = 'none'; Object.assign(e.style, from); });
  void document.body.offsetWidth;
  els.forEach((e, i) => {
    e.style.transition = RM ? 'none' : `transform ${dur}ms ${ez} ${i * step}ms, opacity ${dur}ms ${ez} ${i * step}ms, filter ${dur}ms ${ez} ${i * step}ms`;
    Object.assign(e.style, to);
  });
}
const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2600); };
const words = (txt, cls = 'w') => esc(txt).split(' ').map(w => `<span class="${cls}">${w}</span>`).join(' ');

function poster(p, raw = false) {
  if (p.thumb && !raw) return `<div class="pst"><img src="${esc(p.thumb)}" alt="" loading="lazy"></div>`;
  const po = p.poster || { material: 'chrome', scene: 'bw' };
  return `<div class="pst sc-${esc(po.scene)}${raw ? ' raw' : ''}${p.title.length > 9 ? ' long' : ''}"><i class="fig"></i>${raw ? '' : `<b class="ttl m-${esc(po.material)}">${esc(p.title)}</b>`}</div>`;
}

/* ---------- Christmas: snowfall ---------- */
function snow(host, n = 80, white = false) {
  const s = canvasIn(host, 'snow'); if (!s.ctx) return;
  const fl = Array.from({ length: n }, () => ({ x: Math.random(), y: Math.random(), r: .6 + Math.random() * 2.2, v: .02 + Math.random() * .05, p: Math.random() * 6, c: Math.random() < .25 }));
  watch(host);
  loop(host, (t, dt) => {
    const { ctx, w, h } = s; ctx.clearRect(0, 0, w, h);
    for (const f of fl) {
      if (!RM) { f.y += f.v * dt * (f.r / 1.5); if (f.y > 1.02) { f.y = -.02; f.x = Math.random(); } }
      if (NY) { paper(ctx, f.x * w + Math.sin(t * .6 + f.p) * 16, f.y * h, .8 + f.r * .75, t * (1 + f.r * .5) + f.p, f.p + t * .3, GOLD[Math.floor(f.p * 9) % 5], .8); continue; }
      ctx.fillStyle = white ? `rgba(255,255,255,${.55 + f.r / 5})` : f.c ? `rgba(188,71,73,${.2 + f.r / 6})` : `rgba(106,153,78,${.22 + f.r / 6})`;
      ctx.beginPath(); ctx.arc(f.x * w + Math.sin(t * .6 + f.p) * 12, f.y * h, f.r, 0, 7); ctx.fill();
    }
  });
}

/* ---------- nav: tabs, scrollspy, search ---------- */
function nav() {
  const tabs = $('.tabs'), ind = $('.ind', tabs), links = $$('a', tabs);
  const place = () => { const on = $('a.on', tabs); ind.style.opacity = on ? 1 : 0; if (on) { ind.style.left = on.offsetLeft + 'px'; ind.style.width = on.offsetWidth + 'px'; } };
  const secs = links.map(a => $(a.getAttribute('href'))).filter(Boolean);
  const spy = () => {
    const y = innerHeight * .4; let cur = null;
    secs.forEach((s, i) => { const r = s.getBoundingClientRect(); if (r.top < y && r.bottom > y) cur = links[i]; });
    links.forEach(a => { a.classList.toggle('on', a === cur); if (a === cur) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); place();
  };
  addEventListener('scroll', spy, { passive: true }); onResize(tabs, place); spy();

  const box = $('.srch'), inp = $('input', box), ul = $('ul', box);
  const show = () => {
    const q = inp.value.trim().toLowerCase();
    filterGrid(q);
    if (!q) { ul.innerHTML = ''; return; }
    const hits = PROJECTS.filter(p => (p.title + ' ' + p.artist).toLowerCase().includes(q)).slice(0, 6);
    ul.innerHTML = hits.length ? hits.map(p => `<li><button type="button" data-id="${esc(p.id)}">${esc(p.title)}</button></li>`).join('') : '<li class="none">No video with that name</li>';
  };
  inp.addEventListener('input', show);
  inp.addEventListener('keydown', e => {
    if (e.key === 'Enter') { const b = $('button', ul); if (b) { e.preventDefault(); b.click(); } }
    if (e.key === 'Escape') { inp.value = ''; show(); inp.blur(); }
    if (e.key === 'ArrowDown') { const b = $('button', ul); if (b) { e.preventDefault(); b.focus(); } }
  });
  ul.addEventListener('click', e => { const b = e.target.closest('button[data-id]'); if (!b) return; openProject(b.dataset.id, inp); ul.innerHTML = ''; });
  box.addEventListener('focusout', () => setTimeout(() => { if (!box.contains(document.activeElement)) ul.innerHTML = ''; }, 120));
}

/* ---------- intro: layered 3D logo that flies into the nav ---------- */
/* ---------- giant type: every .ln inside .fit grows to fill the row ---------- */
function fitAll() {
  $$('.fit').forEach(el => {
    const W = el.clientWidth; if (!W) return;
    $$('.ln', el).forEach(l => { l.style.fontSize = '100px'; const w = l.scrollWidth || l.getBoundingClientRect().width; if (w) l.style.fontSize = Math.min(100 * W / w * .995, innerHeight * .42) + 'px'; });
  });
}
function fits() {
  fitAll();
  let to; addEventListener('resize', () => { clearTimeout(to); to = setTimeout(fitAll, 120); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitAll);
  addEventListener('load', fitAll);
}

/* ---------- cursor label + magnetic buttons ---------- */
function cursor() {
  if (!matchMedia('(hover:hover)').matches) return;
  const c = document.createElement('div'); c.className = 'cur'; c.setAttribute('aria-hidden', 'true'); document.body.append(c);
  let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
  addEventListener('pointermove', e => {
    x = e.clientX; y = e.clientY;
    const t = e.target.closest && e.target.closest('[data-cur]');
    if (t) { c.textContent = t.dataset.cur; c.classList.add('on'); } else c.classList.remove('on');
  }, { passive: true });
  const f = () => { cx += (x - cx) * .2; cy += (y - cy) * .2; c.style.left = cx + 'px'; c.style.top = cy + 'px'; requestAnimationFrame(f); };
  requestAnimationFrame(f);
  if (RM) return;
  $$('.cta,.ghost,.ig').forEach(b => {
    b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });
}

/* ---------- statement: 3D text reveal (words from depth) + staggered lead ---------- */
function statement() {
  const sec = $('#statement');
  const SL = S.hero.statementLines || [S.hero.statement];
  $('.t3d .H', sec).innerHTML = SL.map(l => `<span class="ln">${words(l)}</span>`).join('');
  $('.t3d .H', sec).setAttribute('aria-label', S.hero.statement);
  const tr = $('.mq .tr', sec), FX = S.effects;
  const one = FX.map((x, i) => `<span class="${i % 2 ? 'o' : ''}">${esc(x)}</span><b>✦</b>`).join('');
  tr.innerHTML = one + one;
  let ly = scrollY, sk = 0; const mq = $('.mq', sec); watch(mq);
  loop(mq, () => { const v = scrollY - ly; ly = scrollY; sk += (clamp(v * -.35, -14, 14) - sk) * .12; tr.style.setProperty('--sk', sk.toFixed(2) + 'deg'); });
  $('.st', sec).innerHTML = words(S.hero.lead);
  const ws = $$('.t3d .w', sec), ls = $$('.st .w', sec);
  ws.forEach(w => { w.style.opacity = 0; }); ls.forEach(w => { w.style.opacity = 0; });
  watch(sec, () => {
    stagger(ws, { transform: 'translateZ(-700px) translateY(40px)', opacity: 0, filter: 'blur(14px)' }, { transform: 'none', opacity: 1, filter: 'blur(0)' }, { dur: 1100, step: 120 });
    setTimeout(() => stagger(ls, { transform: 'translateY(.7em)', opacity: 0 }, { transform: 'none', opacity: 1 }, { dur: 700, step: 40 }), RM ? 0 : 500);
  });
}

/* ---------- ribbon: text flowing along a wave ---------- */
function ribbon() {
  const r = $('.ribbon'), id = nid('wave');
  const txt = esc(S.ribbon.toUpperCase());
  // tall viewBox so the wave peaks never cut the letters; long path + many repeats so there is no gap on the right
  r.innerHTML = `<svg viewBox="0 0 1000 260" preserveAspectRatio="xMidYMid slice" aria-label="${esc(S.ribbon)}"><defs><path id="${id}" d="M-500 150 C-300 80 -100 220 100 150 S500 80 700 150 S1100 220 1300 150 S1700 80 1900 150"/></defs><use href="#${id}" fill="none" stroke="${NY ? '#24306E33' : '#38664133'}" stroke-width="1"/><text dy="14"><textPath href="#${id}" class="tpx">${txt.repeat(8)}</textPath></text></svg>`;
  const tp = $('.tpx', r); let L = 0;
  watch(r);
  loop(r, t => { if (!L) { try { L = $('text', r).getComputedTextLength() / 8; } catch (e) { L = 900; } } if (!RM) tp.setAttribute('startOffset', -((t * 60) % (L || 900))); });
}

function intro() {
  const sec = $('#top'), pin = $('.pin', sec), brand = $('.nav .brand'), nav = $('.nav'), green = $('.green', pin), hint = $('.scrollhint', sec);
  pixels(green);
  snow(green, innerWidth < 600 ? 60 : 110, true);
  const hud = $('.hud', sec), tcEl = $('.tc', sec); $('.bl', hud).textContent = S.hero.lead || '';
  const work = $('#instagram');
  const t0 = performance.now();
  const lg = document.createElement('div'); lg.className = 'lg3d'; lg.setAttribute('aria-hidden', 'true');
  // white logo on green; a pine copy fades in on top as it flies into the light nav
  // back to front: opacity/blur during the opening flatten the 3D, and then layers paint in source order
  let layers = '';
  for (let i = 12; i >= 1; i--) layers += `<div class="lay ex" style="transform:translateZ(${-i * 2.4}px);color:${NY ? (i > 9 ? '#5E3F0C' : i > 4 ? '#A8741D' : '#F0C869') : i > 9 ? '#1E3524' : i > 4 ? '#386641' : '#A7C957'}">${logo()}</div>`;
  layers += `<div class="lay" style="color:#fff">${logo()}</div><div class="lay ink" style="color:var(--pine);opacity:0;transform:translateZ(.5px)">${logo()}</div>`;
  lg.innerHTML = layers; document.body.append(lg);
  const ink = $('.ink', lg), ex = $$('.ex', lg);
  let rx = 0, ry = 0, tx = 0, ty = 0;
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; tx = (e.clientY / innerHeight - .5) * -22; ty = (e.clientX / innerWidth - .5) * 32; }, { passive: true });
  const f = now => {
    const t = now / 1000, max = sec.offsetHeight - innerHeight, k = eio(clamp(scrollY / (max * .85 || 1), 0, 1));
    const done = k >= .999;
    lg.style.visibility = done ? 'hidden' : 'visible'; brand.classList.toggle('on', done);
    // the nav only slides in once the logo is on its way up, so the logo never sits under it
    const nk = clamp((k - .55) / .35, 0, 1);
    nav.style.setProperty('--nk', nk.toFixed(3)); nav.style.pointerEvents = nk > .5 ? '' : 'none';
    green.style.opacity = clamp(1 - k * 1.25, 0, 1);
    hint.style.opacity = clamp(1 - k * 4, 0, 1);
    // the carousel fades in as the card fades out; until then it can't cover the card's buttons
    if (work) { const wo = clamp((k - .4) / .35, 0, 1); work.style.opacity = wo < 1 ? wo.toFixed(3) : ''; work.style.pointerEvents = wo > .5 ? '' : 'none'; work.style.visibility = wo > 0 ? '' : 'hidden'; work._hid = wo <= 0; }
    const ho = clamp(1 - k * 2.2, 0, 1); hud.style.opacity = ho; hud.style.visibility = ho < .02 ? 'hidden' : '';
    if (!RM && ho > 0) { const fr = Math.floor((now - t0) / 1000 * 24); const p2 = n => String(n).padStart(2, '0'); tcEl.textContent = `${p2(Math.floor(fr / 86400))}:${p2(Math.floor(fr / 1440) % 60)}:${p2(Math.floor(fr / 24) % 60)}:${p2(fr % 24)}`; }
    const en = BOOT.open === null ? 0 : clamp((now - BOOT.open - 250) / 1000, 0, 1), ee = 1 - Math.pow(1 - en, 3);
    const sc = en < 1 ? lerp(.78, 1, ee) : 1;
    if (en < 1) { lg.style.opacity = ee.toFixed(3); lg.style.filter = `blur(${((1 - ee) * 16).toFixed(1)}px)`; }
    else if (lg.style.filter) { lg.style.opacity = ''; lg.style.filter = ''; }
    if (!done) {
      // centre on the green panel the visitor actually sees, in pixels (not on 50% of the window)
      const pr = pin.getBoundingClientRect(), br = brand.getBoundingClientRect();
      const w0 = lg.offsetWidth || 1, h0 = lg.offsetHeight || w0 / 2.014;
      const cx = pr.left + pr.width / 2, cy = pr.top + pr.height / 2;
      const dx = (br.left + br.width / 2) - cx, dy = (br.top + br.height / 2) - cy;
      hint.style.top = (cy - pr.top + h0 / 2 + 28) + 'px';
      if (!RM) { rx += (tx - rx) * .06; ry += (ty - ry) * .06; }
      const sway = RM ? 0 : Math.sin(t * .7) * 9;
      lg.style.transform = `translate(${cx - w0 / 2 + dx * k}px,${cy - h0 / 2 + dy * k}px) scale(${lerp(1, br.width / w0, k) * sc}) perspective(1100px) rotateX(${rx * (1 - k)}deg) rotateY(${(ry + sway) * (1 - k)}deg)`;
      ink.style.opacity = clamp((k - .3) / .45, 0, 1).toFixed(3);
      const eo = clamp(1 - k * 1.4, 0, 1).toFixed(3); ex.forEach(e => e.style.opacity = eo);
    }
    requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
}

/* ---------- rising ink: each letter fills with ink from the bottom; the ink sloshes away from the pointer, then rises back ---------- */
function textMorph(el, list, hold = 2.8) {
  const L = [$('.a', el), $('.b', el)];
  L.forEach(l => l.setAttribute('aria-hidden', 'true'));
  const build = (layer, text) => {
    layer.innerHTML = text.split(/(\*[^*]+\*)/).filter(Boolean).map(seg => {
      const g = seg[0] === '*'; const t = g ? seg.slice(1, -1) : seg;
      return t.split(/(\s+)/).map(w => !w ? '' : /^\s+$/.test(w) ? ' ' : `<span class="w${g ? ' g' : ''}">${[...w].map(ch => `<span class="c" data-c="${esc(ch)}">${esc(ch)}</span>`).join('')}</span>`).join('');
    }).join('');
    layer._c = $$('.c', layer).map(c => ({ el: c, f: 0, tf: 0, y: 0, at: 0, x: -1e4, cy: -1e4 }));
  };
  const measure = () => { const r = el.getBoundingClientRect(); L.forEach(ly => (ly._c || []).forEach(o => { const b = o.el.getBoundingClientRect(); o.x = b.left - r.left + b.width / 2; o.cy = b.top - r.top + b.height / 2; })); };
  const refresh = measure;
  let front = 0, i = 0, cd = hold, phase = 'hold', pt = null, now = 0, fo = 1;
  build(L[0], list[0]); build(L[1], list[1 % list.length]); L[1].style.opacity = 0;
  el.setAttribute('aria-label', list[0].replace(/\*/g, ''));
  requestAnimationFrame(refresh); onResize(el, refresh); if (document.fonts) document.fonts.ready.then(refresh);
  if (RM) { L[0]._c.forEach(o => o.el.style.setProperty('--f', '100%')); return; }
  const rise = (cs, delay, step) => cs.forEach((o, k) => { o.at = now + delay + k * step; o.tf = 100; });
  const drain = (cs, step) => cs.forEach((o, k) => { o.at = now + k * step; o.tf = 0; });
  rise(L[0]._c, .2, .035);
  el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); pt = [e.clientX - r.left, e.clientY - r.top]; }, { passive: true });
  el.addEventListener('pointerleave', () => { pt = null; });
  addEventListener('scroll', () => { pt = null; }, { passive: true });
  watch(el);
  loop(el, (t, dt) => {
    now += dt;
    const fr = L[front], bk = L[1 - front];
    if (list.length > 1) {
      if (phase === 'hold') {
        cd -= dt;
        if (cd <= 0) { phase = 'swap'; i = (i + 1) % list.length; drain(fr._c, .012); bk.style.opacity = 0; rise(bk._c, .3, .03); cd = .3 + bk._c.length * .03 + .9; fo = 1; el.setAttribute('aria-label', list[i].replace(/\*/g, '')); }
      } else {
        cd -= dt; fo = Math.max(0, fo - dt * 1.6); fr.style.opacity = fo.toFixed(3); bk.style.opacity = (1 - fo).toFixed(3); // cross-fade, so the two lines never stack
        if (cd <= 0) { front = 1 - front; const nb = L[1 - front]; build(nb, list[(i + 1) % list.length]); nb.style.opacity = 0; measure(); phase = 'hold'; cd = hold; }
      }
    }
    const R2 = Math.max(90, el.offsetHeight * .45);
    L.forEach((ly, li) => (ly._c || []).forEach((o, k) => {
      let tf = now >= o.at ? o.tf : (o.tf === 100 ? 0 : o.f), ty = 0;
      if (pt && li === front && phase === 'hold') {
        const d = Math.hypot(pt[0] - o.x, pt[1] - o.cy);
        if (d < R2) { const p = 1 - d / R2, e = p * p * (3 - 2 * p); tf = Math.min(tf, 100 - e * 62); ty = -e * .14; }
      }
      o.f += (tf - o.f) * Math.min(1, dt * (tf > o.f ? 4.2 : 9));
      o.y += (ty - o.y) * Math.min(1, dt * 10);
      const wob = o.f > 2 && o.f < 98 ? Math.sin(t * 3.1 + k * .9) * 9 : 0;
      o.el.style.setProperty('--f', o.f.toFixed(1) + '%'); o.el.style.setProperty('--a', wob.toFixed(1) + 'deg');
      o.el.style.transform = Math.abs(o.y) > .001 ? `translateY(${o.y.toFixed(3)}em)` : '';
    }));
  });
}

/* ---------- instagram: concave carousel (a gallery wall curving around you); spins on its own, drag or arrows ---------- */
function instagram() {
  const sec = $('#instagram'), pin = $('.pin', sec);
  const H1 = $('.tm', sec), ML = S.hero.morphLines && S.hero.morphLines.length ? S.hero.morphLines : [S.hero.statement];
  H1.setAttribute('aria-label', ML[0].replace(/\*/g, ''));
  textMorph(H1, ML);
  $('.handle', sec).textContent = '@' + IG.handle;
  $('.bio', sec).textContent = IG.bio;
  const igc = $('.igc', sec), ring = $('.ring', igc), dots = $('.dots', sec);
  const N = PROJECTS.length, reps = Math.max(1, Math.ceil(18 / N)), M = N * reps, step = 360 / M;
  const items = Array.from({ length: M }, (_, j) => PROJECTS[j % N]);
  // each card looks like an Instagram post: header, the frame, the action icons, the caption
  const ic = {
    like: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.2-9.3C1.6 7.9 3.6 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.4 3.4 4.2 6.7-1.7 4.7-9.2 9.3-9.2 9.3z"/></svg>',
    talk: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 12a8.5 8.5 0 1 1-3.4-6.8A8.5 8.5 0 0 1 20.5 12zM20.5 12l.9 8.4-4.6-2.2"/></svg>',
    send: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.5 3 3 10.2l7.2 3 3 7.3L21.5 3zM10.2 13.2 21.5 3"/></svg>',
    save: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 3.5h13v17l-6.5-5-6.5 5z"/></svg>'
  };
  ring.innerHTML = items.map((p, j) => `<a style="--i:${j}" href="#${esc(p.id)}" data-open="${esc(p.id)}" draggable="false" aria-label="${esc(p.title)}: open the project"${j >= N ? ' aria-hidden="true"' : ''}><div class="post igp"><div class="ph"><span class="av">${logo()}</span><span class="who"><b>${esc(IG.handle)}</b><small>${esc(p.artist || p.services)}</small></span><span class="mo" aria-hidden="true">•••</span></div><div class="im">${poster(p)}</div><div class="pa">${ic.like}${ic.talk}${ic.send}<i></i>${ic.save}</div><p class="pc"><b>${esc(IG.handle)}</b> ${esc(p.title)} · ${esc(p.services)}</p></div></a>`).join('');
  dots.innerHTML = PROJECTS.map(() => '<i></i>').join('');
  const cards = $$('a', ring), dl = $$('i', dots);
  let R = 600, off = 0, vel = 0, drag = false, lx = 0, dist = 0, target = null, rot = 0, front = -1, spd = 9, hov = false, idle = 0;
  igc.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hov = true; }); igc.addEventListener('pointerleave', () => hov = false);
  onResize(igc, () => { const w = ring.offsetWidth || 200; R = (w + 20) / (2 * Math.sin(Math.PI / M)); cards.forEach((c, i) => c.style.transform = `rotateY(${i * step}deg) translateZ(${-R}px)`); });
  igc.addEventListener('pointerdown', e => { idle = 0; drag = true; lx = e.clientX; dist = 0; vel = 0; target = null; });
  addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - lx; lx = e.clientX; dist += Math.abs(dx); const d = -dx * .12; off += d; vel = d / .016; }, { passive: true });
  const up = () => { drag = false; }; addEventListener('pointerup', up); addEventListener('pointercancel', up);
  igc.addEventListener('click', e => { if (dist > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
  igc.addEventListener('click', e => { const a = e.target.closest('a[data-open]'); if (!a || dist > 6) return; e.preventDefault(); openProject(a.dataset.open, a); });
  const snapTo = dir => { idle = 0; target = off + (Math.round(rot / step) * step + dir * step - rot); vel = 0; };
  $('.pv', sec).onclick = () => snapTo(1); $('.nx', sec).onclick = () => snapTo(-1);
  igc.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') { e.preventDefault(); snapTo(1); } if (e.key === 'ArrowRight') { e.preventDefault(); snapTo(-1); } });
  watch(sec);
  loop(sec, (t, dt) => {
    if (sec._hid) return; // still behind the opening card: the first post waits
    if (!drag) {
      if (target !== null) { off += (target - off) * .12; if (Math.abs(target - off) < .05) { off = target; target = null; } }
      else if (Math.abs(vel) > 2) { off += vel * dt; vel *= .94; }
      else if (!RM) { idle += dt; spd += ((hov ? 2 : idle < 1.5 ? 0 : 9) - spd) * Math.min(1, dt * 2); off -= spd * dt; }
    }
    rot = off;
    ring.style.transform = `translateZ(${R}px) rotateY(${rot}deg)`;
    cards.forEach((c, i) => {
      const a = ((i * step + rot) % 360 + 540) % 360 - 180, on = Math.abs(a) < 62;
      c.style.visibility = on ? 'visible' : 'hidden'; c.tabIndex = Math.abs(a) < step / 2 ? 0 : -1; c.classList.toggle('fr', Math.abs(a) < step / 2);
      c.style.opacity = (1 - Math.abs(a) / 140).toFixed(3);
    });
    const fi = ((Math.round(-rot / step) % N) + N) % N;
    if (fi !== front) { if (dl[front]) dl[front].classList.remove('on'); front = fi; dl[fi].classList.add('on'); }
  });
}

/* ---------- portfolio grid (newest first) ---------- */
function grid() {
  const g = $('#grid');
  g.innerHTML = PROJECTS.map((p, i) => `<button type="button" class="card" data-id="${esc(p.id)}" data-q="${esc((p.title + ' ' + p.artist).toLowerCase())}" aria-label="Open ${esc(p.title)}">${i ? '' : '<span class="pill yes new">New</span>'}${poster(p)}<span class="meta"><b>${esc(p.title)}</b><small>${esc([p.artist, p.services, p.year].filter(Boolean).join(', '))}</small></span></button>`).join('');
  const cards = $$('.card', g);
  cards.forEach((c, i) => { c.style.transitionDelay = (i % 3) * 90 + 'ms'; c.dataset.cur = 'Play'; c.onclick = () => openProject(c.dataset.id, c); });
  revealOnPass(cards, 'in', .92);
  $('#count').textContent = `${PROJECTS.length} projects, newest first`;
}
function filterGrid(q) {
  let n = 0;
  $$('#grid .card').forEach(c => { const on = !q || c.dataset.q.includes(q); c.hidden = !on; if (on) { n++; c.classList.add('in'); } });
  $('#count').textContent = q ? `${n} of ${PROJECTS.length} projects` : `${PROJECTS.length} projects, newest first`;
  $$('#idx li').forEach(li => { li.hidden = !!q && !li.firstElementChild.dataset.q.includes(q); });
  $('#empty').hidden = n > 0;
}

/* ---------- before / after ---------- */
const isVid = u => /dropbox\.com|\.(mp4|mov|webm|m4v)(\?|#|$)/i.test(u || '');
const media = (u, alt) => isVid(u)
  ? `<video src="${esc(dropbox(u))}" muted loop playsinline autoplay preload="metadata" aria-label="${esc(alt)}" style="width:100%;height:100%;object-fit:cover"></video>`
  : `<img src="${esc(u)}" alt="${esc(alt)}" loading="lazy" style="width:100%;height:100%;object-fit:cover">`;
function baHTML(p, cfg = {}) {
  const L = cfg.beforeImg ? media(cfg.beforeImg, `${p.title} without VFX`) : poster(p, true);
  const A = cfg.afterImg ? media(cfg.afterImg, `${p.title} with VFX`) : poster(p);
  // wipe: With VFX underneath, No VFX on top cut at --x; drag anywhere, or use the handle with the arrow keys
  return `<div class="ba" style="--x:100%"><div class="A">${A}</div><div class="L">${L}</div>${cfg.extra || ''}<div class="wl" aria-hidden="true"></div>`
    + `<div class="wh" role="slider" tabindex="0" aria-label="Wipe between No VFX and With VFX on ${esc(p.title)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 12h17M8 7.5 3.5 12 8 16.5M16 7.5l4.5 4.5-4.5 4.5"/></svg></div>`
    + `<button type="button" class="pill no">No VFX</button><button type="button" class="pill yes">With VFX</button></div>`;
}
function wireBA(ba) {
  const h = $('.wh', ba), no = $('.pill.no', ba), yes = $('.pill.yes', ba);
  let x = 100, anim = 0;
  const pins = $$('.pin', ba);
  // x is how much of the frame shows No VFX, from the left
  const set = v => {
    x = clamp(v, 0, 100); ba.style.setProperty('--x', x + '%');
    h.setAttribute('aria-valuenow', Math.round(x)); h.setAttribute('aria-valuetext', `Line at ${Math.round(x)}%: No VFX on the left, With VFX on the right`);
    no.style.opacity = clamp((x - 6) / 14, 0, 1); yes.style.opacity = clamp((94 - x) / 14, 0, 1);
    pins.forEach(pn => pn.classList.toggle('off', +pn.dataset.x < x + 1));
  };
  const glide = (to, dur = 650) => {
    const from = x, id = ++anim, t0 = performance.now();
    if (RM) return set(to);
    const f = t => { if (id !== anim) return; const p = clamp((t - t0) / dur, 0, 1); set(lerp(from, to, eio(p))); if (p < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  };
  const at = e => { const r = ba.getBoundingClientRect(); return (e.clientX - r.left) / r.width * 100; };
  // a press on the picture moves the line there; a sideways drag follows the finger; an upright swipe still scrolls the page
  let down = null;
  ba.addEventListener('pointerdown', e => {
    if (e.button || e.target.closest('.pill,.pin')) return;
    down = { id: e.pointerId, x0: e.clientX, y0: e.clientY, on: e.pointerType === 'mouse' || !!e.target.closest('.wh') };
    if (down.on) { anim++; ba.setPointerCapture(e.pointerId); ba.classList.add('drag'); set(at(e)); e.preventDefault(); }
  });
  ba.addEventListener('pointermove', e => {
    if (!down || e.pointerId !== down.id) return;
    if (!down.on) {
      const dx = Math.abs(e.clientX - down.x0), dy = Math.abs(e.clientY - down.y0);
      if (dy > 8 && dy > dx) { down = null; return; }
      if (dx > 8) { down.on = true; anim++; try { ba.setPointerCapture(e.pointerId); } catch (er) { } ba.classList.add('drag'); }
    }
    if (down.on) set(at(e));
  });
  const up = e => {
    if (!down || e.pointerId !== down.id) return;
    if (!down.on && e.type === 'pointerup') glide(at(e), 420); // a tap glides the line to that spot
    down = null; ba.classList.remove('drag');
  };
  ba.addEventListener('pointerup', up); ba.addEventListener('pointercancel', up);
  h.addEventListener('keydown', e => {
    const k = { ArrowLeft: -5, ArrowRight: 5, PageDown: -20, PageUp: 20 }[e.key];
    if (k) { e.preventDefault(); anim++; set(x + k); }
    else if (e.key === 'Home') { e.preventDefault(); glide(0); }
    else if (e.key === 'End') { e.preventDefault(); glide(100); }
  });
  ba._glide = glide;
  no.onclick = () => glide(100);
  yes.onclick = () => glide(0);
  // first time it comes into view, the line sweeps in from the right and stops in the middle
  set(RM ? 50 : 100);
  if (RM || !window.IntersectionObserver) return set(50);
  const o = new IntersectionObserver(es => { if (es.some(en => en.isIntersecting)) { o.disconnect(); setTimeout(() => { if (x === 100 && !down) glide(pins.length ? 0 : 50, pins.length ? 1900 : 1300); }, 150); } }, { threshold: .55 });
  o.observe(ba);
  // project blocks take the shape of their own pictures (4:3, 16:9...) instead of the fixed frame
  const im = $('.A img', ba); if (im && ba.closest('.baone')) { const fit = () => { if (im.naturalWidth) { const k = im.naturalWidth / im.naturalHeight; ba.style.aspectRatio = k; ba.style.maxWidth = `calc(80vh * ${k.toFixed(4)})`; ba.style.marginInline = 'auto'; } }; im.complete ? fit() : im.addEventListener('load', fit); }
}
function beforeAfter() {
  const host = $('#bas');
  const story = p => {
    const s = p.story || {};
    return `<div class="story"><h3>${esc(p.title)}</h3>${storyDL(s)}</div>`;
  };
  host.innerHTML = S.beforeAfter.map(cfg => { const p = byId(cfg.project); return p ? `<div class="bapair">${baHTML(p, cfg)}${story(p)}</div>` : ''; }).join('');
  $$('.ba', host).forEach(wireBA);
  if (!S.beforeAfter.some(c => c.beforeImg)) $('#ba-note').innerHTML = tag('Stand-in frames until the real stills arrive');
}

/* ---------- pricing: aurora (light) + rising ink + tiers ---------- */
function igLink(label, msg) { return `<a class="ig" href="${esc(IG.dm)}" target="_blank" rel="noopener" data-msg="${esc(msg)}">${ICON.ig}${esc(label)}</a>`; }
// clicking a DM button: copy the ready message right away, then show it with a button that opens the DM
function copyText(t) {
  let ok = false;
  try { const ta = document.createElement('textarea'); ta.value = t; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0'; document.body.appendChild(ta); ta.focus(); ta.select(); ta.setSelectionRange(0, t.length); ok = document.execCommand('copy'); ta.remove(); } catch (err) { }
  try { if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).catch(() => {}); } catch (err) { }
  return ok;
}
function dmSheet(msg, pick, href) {
  let d = $('#dmsheet');
  if (!d) {
    document.body.insertAdjacentHTML('beforeend', `<div id="dmsheet" class="dmsheet" role="dialog" aria-modal="true" aria-labelledby="dm-t" hidden><div class="dmcard"><button type="button" class="x" aria-label="Close">×</button><p class="pk"></p><h3 id="dm-t">Send me this on Instagram</h3><p class="msgtxt"></p><p class="st"></p><div class="row"><button type="button" class="cp">Copy message</button><a class="ig go" target="_blank" rel="noopener">${ICON.ig}Open my DM</a></div></div></div>`);
    d = $('#dmsheet');
    const close = () => { d.hidden = true; document.body.classList.remove('dm-open'); };
    d.addEventListener('click', e => { if (e.target === d || e.target.closest('.x')) close(); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && !d.hidden) close(); });
    $('.cp', d).addEventListener('click', () => { const ok = copyText(d.dataset.msg); $('.st', d).textContent = ok ? 'Copied! Now open my DM and paste it.' : 'Select the text above and copy it.'; d.classList.toggle('ok', ok); if (!ok) { const r = document.createRange(); r.selectNodeContents($('.msgtxt', d)); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); } });
    $('.go', d).addEventListener('click', () => copyText(d.dataset.msg));
  }
  d.dataset.msg = msg;
  $('.pk', d).textContent = pick ? `You picked ${pick}` : 'Your message';
  $('.msgtxt', d).textContent = msg;
  $('.go', d).href = href;
  const ok = copyText(msg);
  $('.st', d).textContent = ok ? 'Copied! Now open my DM and paste it.' : 'Tap "Copy message", then open my DM and paste it.';
  d.classList.toggle('ok', ok);
  d.hidden = false; document.body.classList.add('dm-open');
  $('.go', d).focus({ preventScroll: true });
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[data-msg]'); if (!a || a.closest('#dmsheet')) return;
  e.preventDefault();
  dmSheet(a.dataset.msg, a.dataset.pick || '', a.href);
});
function pricing() {
  const sec = $('#pricing'), P = S.pricing;
  if (!sec) return;
  const pos = [[-10, -20], [40, 10], [0, 40], [50, -30]], cols = NY ? ['#8E9BE899', '#F0CE83aa', '#24306E44', '#F3E6C8'] : ['#6A994E99', '#A7C957aa', '#38664166', '#e9dfc4'];
  $('.aurora').innerHTML = cols.map((c, i) => `<i style="left:${pos[i][0]}%;top:${pos[i][1]}%;background:radial-gradient(circle,${c} 0,transparent 65%)"></i>`).join('');
  // rising ink, word by word
  const ink = $('.ink', sec), LINE = 'Book your shot', fid = nid('f'), mid = nid('m'), size = 190, H = 200, y = 172;
  const t = fill => `<text x="0" y="${y}" font-size="${size}" textLength="1000" lengthAdjust="spacingAndGlyphs" fill="${fill}">${esc(LINE.toUpperCase())}</text>`;
  ink.innerHTML = `<svg viewBox="0 0 1000 ${H}" role="img" aria-label="${LINE}"><defs><filter id="${fid}" x="-20%" y="-50%" width="140%" height="200%"><feTurbulence type="fractalNoise" baseFrequency=".015 .06" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="40"/></filter></defs><mask id="${mid}"><rect class="lvl" x="-60" y="${y + 40}" width="1120" height="${H + 300}" fill="#fff" filter="url(#${fid})"/></mask>${t('#1e35241f')}<g mask="url(#${mid})">${t(NY ? '#24306E' : '#386641')}</g></svg>`;
  const lvl = $('.lvl', ink);
  if (RM) lvl.setAttribute('y', y - size - 70);
  watch(ink, () => tween(2200, p => lvl.setAttribute('y', lerp(y + 40, y - size - 70, eio(p)))));
  // tiers
  // payment terms first, big: half to start, half on delivery
  if (P.payment) $('.tiers', sec).insertAdjacentHTML('beforebegin', `<div class="pay" aria-label="Payment: ${P.payment.map(x => x.join(' ')).join(', ')}">${P.payment.map((x, i) => `<div class="half"><b>${esc(x[0])}</b><span>${esc(x[1])}</span></div>${i < P.payment.length - 1 ? '<i aria-hidden="true">→</i>' : ''}`).join('')}</div>`);
  $('.tiers', sec).innerHTML = P.packages.map(k => { const msg = `Hi Dythz! I want the ${k.name} package (${k.price}) for my music video.`; return `<article class="tier${k.highlight ? ' mid' : ''}"><h3>${esc(k.name)}${k.badge ? `<em class="badge">${esc(k.badge)}</em>` : ''}</h3><p class="inc">${esc(k.per || '')}</p><div class="price">${esc(k.price)}<small>${esc(P.currency)}</small></div>${igLink(`Book ${k.count} video${k.count > 1 ? 's' : ''}`, msg).replace('<a ', `<a data-pick="${esc(k.name)} · ${esc(k.price)}" `)}</article>`; }).join('');
  $('.rules', sec).innerHTML = P.rules.join(' · ');
  $('#price-note').innerHTML = P.note ? esc(P.note) : '';
}

/* ---------- what I do + tools + about: pinned scroll ----------
   Plays once per page load: the progress only moves forward, so scrolling back up
   leaves everything in its final place. Reloading the page (F5) plays it again. */
function about() {
  const sec = $('#about'), pin = $('.pin', sec), big = $('.bigfx', pin), small = $('.small', pin), me = $('#about-me .me');
  const T = (S.tools || []).filter(t => t && t.name), FX = S.effects, n = T.length;
  const rgba = (h, a) => { const v = parseInt(h.slice(1), 16); return `rgba(${v >> 16 & 255},${v >> 8 & 255},${v & 255},${a})`; };
  const tileBg = t => t.tile || 'transparent';
  const tileImg = t => `<img src="${esc(t.logo)}" alt="" class="${t.pad ? 'pad' : 'full'}" draggable="false">`;
  // page tint for each program: a soft wash plus one glow per brand color
  const spots = [[50, 40], [28, 62], [72, 62]];
  const tint = t => { const g = t.glow || [t.color]; return g.map((c, i) => `radial-gradient(ellipse 62% 54% at ${spots[i % 3][0]}% ${spots[i % 3][1]}%, ${rgba(c, .5)}, ${rgba(c, 0)} 70%)`).join(',') + `,linear-gradient(${rgba(g[0], .16)},${rgba(g[g.length - 1], .1)})`; };

  pin.insertAdjacentHTML('afterbegin', '<div class="abg" aria-hidden="true"></div><div class="abg" aria-hidden="true"></div>');
  pin.insertAdjacentHTML('beforeend', T.map(t => `<div class="tile2" role="img" aria-label="${esc(t.name)}"><i style="background:${tileBg(t)}">${tileImg(t)}</i><span>${esc(t.name)}</span></div>`).join(''));
  const A = S.about;
  $('.photo', me).innerHTML = A.photo ? `<img src="${esc(A.photo)}" alt="${esc(A.title)}" loading="lazy">` : `<span>${tag('Your photo') || 'Dythz'}</span>`;
  $('.txt', me).innerHTML = (A.kicker ? `<p class="kicker">${esc(A.kicker)}</p>` : '') + `<h2 class="H2" id="me-title">${esc(A.title)}</h2>` + (A.facts && A.facts.length ? `<ul class="facts">${A.facts.map(f => `<li>${esc(f)}</li>`).join('')}</ul>` : '') + (A.skills && A.skills.length ? `<ul class="skills">${A.skills.map(k => `<li>${esc(k)}</li>`).join('')}</ul>` : '') + A.text.map(p => p ? `<p>${esc(p)}</p>` : '').join('') + (A.workedWith && A.workedWith.length ? `<div class="worked"><b>Worked with</b><ul>${A.workedWith.map(w => `<li>${esc(w)}</li>`).join('')}</ul></div>` : '') + (n ? `<ul class="tlist">${T.map(t => `<li><i style="background:${tileBg(t)}">${tileImg(t)}</i><b>${esc(t.name)}</b>${t.short || t.why ? `<span>${esc(t.short || t.why)}</span>` : ''}</li>`).join('')}</ul>` : '') + (A.cta ? `<div class="mecta">${igLink(A.cta, "Hi Dythz! I'd like to talk about VFX for my music video.")}</div>` : '');

  // text that swaps with a blur: the old line blurs out upward, the new one blurs in from below
  const swapper = el => { let cur = null, val = null; return v => { if (v === val) return; val = v; if (cur) { const o = cur; o.classList.add('out'); setTimeout(() => o.remove(), 700); } if (!v) { cur = null; return; } const s2 = document.createElement('span'); s2.className = 'sw in'; s2.textContent = v; el.appendChild(s2); s2.offsetWidth; requestAnimationFrame(() => s2.classList.remove('in')); cur = s2; }; };
  pin.insertAdjacentHTML('beforeend', '<div class="desc" aria-hidden="true"></div>');
  const setBig = swapper(big), setSmall = swapper(small), setDesc = swapper($('.desc', pin));
  const num = i => String(i).padStart(2, '0');
  const bgs = $$('.abg', pin); let bgVal = null, bgI = 0;
  const setBg = v => { if (v === bgVal) return; bgVal = v; bgI = 1 - bgI; if (v) bgs[bgI].style.background = v; bgs[bgI].style.opacity = v ? 1 : 0; bgs[1 - bgI].style.opacity = 0; };

  const tiles = $$('.tile2:not(.extra)', pin);
  // extra copies of every logo; they only show up at the end, scattered around the headline (new spots on every page load)
  const rnd = Math.random;
  const scatter = (count, avoid, base, minD) => { const pts = base.slice(), out = []; let k = 0; while (out.length < count && k++ < 9000) { const x = .05 + rnd() * .9, y = .13 + rnd() * .83; if (avoid.some(a => x > a[0] && x < a[2] && y > a[1] && y < a[3])) continue; if (pts.some(q => Math.hypot((q[0] - x) * 1.5, q[1] - y) < minD)) continue; pts.push([x, y]); out.push([x, y]); } return out; };
  // where the six main logos rest at the end (x: share of width from center, y: share of height, tilt)
  const SCAT = [[-.37, .2, -8], [.36, .19, 7], [-.44, .42, 5], [.44, .43, -6], [-.17, .64, 8], [.17, .65, -5]];
  const PER = 2, PERM = 2;
  const spotsD = scatter(n * PER, [[.1, .16, .9, .55], [.78, .86, 1, 1], [0, 0, 1, .13]], SCAT.map(s => [.5 + s[0], s[1]]), .15);
  const spotsM = scatter(n * PERM, [[0, .16, 1, .44], [.04, .43, .96, .8], [.6, .9, 1, 1], [0, 0, 1, .12]], [], .11);
  const ex = Array.from({ length: n * PER }, (_, k) => ({ i: k % n, d: spotsD[k], m: spotsM[k] || null, ks: .52 + rnd() * .3, kr: -20 + rnd() * 40, ph: rnd() * 6 }));
  pin.insertAdjacentHTML('beforeend', ex.map(e => { const t = T[e.i]; return `<div class="tile2 extra" aria-hidden="true"><i style="background:${tileBg(t)}">${tileImg(t)}</i></div>`; }).join(''));
  const exEl = $$('.tile2.extra', pin);
  // one state per logo: the six main ones first, then the copies
  const icons = tiles.map((el, i) => ({ el, i, main: 1, ph: i * 1.7 })).concat(exEl.map((el, k) => ({ el, ...ex[k], main: 0 })));
  const order = icons.map((_, k) => k).sort(() => rnd() - .5);
  icons.forEach(c => { c.delay = order.indexOf(icons.indexOf(c)) * .05; c.x = 0; c.y = 0; c.s = .85; c.r = 0; c.o = 0; c.init = 0; c.go = 0; });
  let P = RM ? 1 : 0, t0 = 0;
  const T1 = .82;
  watch(sec);
  loop(sec, (time, dt) => {
    const H = pin.clientHeight, W = pin.clientWidth, r = sec.getBoundingClientRect();
    P = Math.max(P, clamp(-r.top / (sec.offsetHeight - H || 1), 0, 1));
    const mob = W < 600, tsz = mob ? 58 : 84, fin = P >= T1;
    pin.style.setProperty('--t', tsz + 'px');
    // which beat are we on
    let feat = -1;
    if (!fin && n) { feat = Math.min(n - 1, Math.floor(P / T1 * n)); const t = T[feat]; setSmall(`Tools I use · ${num(feat + 1)}/${num(n)}`); setBig(t.name); setDesc(t.why || ''); setBg(tint(t)); }
    else { setSmall('Tools I use'); setBig('The tools behind it'); setDesc('Every shot, from the first track to the final grade.'); setBg(''); }
    if (fin && !t0) t0 = time;
    const f = 1 - Math.exp(-dt * 9), cx = W / 2 - tsz / 2, cy = H * (mob ? .6 : .66) - tsz / 2;
    icons.forEach(c => {
      const el = c.el;
      // resting spot at the end
      let rx, ry, rs, rr;
      if (c.main) {
        if (mob) { const col = c.i % 3, row = Math.floor(c.i / 3), gx = Math.min(110, (W - 40) / 3); rx = W / 2 + (col - 1) * gx - tsz / 2; ry = H * .5 + row * (tsz + 34) - tsz / 2; rs = 1; rr = SCAT[c.i % 6][2] * .6; }
        else { const sc = SCAT[c.i % 6]; rx = clamp(W / 2 + sc[0] * W - tsz / 2, 12, W - tsz - 12); ry = clamp(H * sc[1] - tsz / 2, 96, H - tsz - 20); rs = 1; rr = sc[2]; }
      } else { const sp = mob ? c.m : c.d; if (!sp) { el.style.opacity = 0; return; } rx = sp[0] * W - tsz / 2; ry = sp[1] * H - tsz / 2; rs = c.ks * (mob ? .85 : 1); rr = c.kr; }
      if (!fin) {
        // presentation: only one logo on screen; the old one slides up and blurs out, the next comes up from below
        let tx = cx, ty = cy, ts = .86, to = 0;
        if (c.main && c.i === feat) { ts = mob ? 1.5 : 1.7; to = 1; }
        else if (c.main && c.i < feat) ty = cy - 80;
        else ty = cy + 80;
        if (!c.init) { Object.assign(c, { x: tx, y: ty, s: ts, o: to, init: 1 }); }
        c.x += (tx - c.x) * f; c.y += (ty - c.y) * f; c.s += (ts - c.s) * f; c.r += (0 - c.r) * f; c.o += (to - c.o) * f;
        el.style.filter = c.o < .99 ? `blur(${((1 - c.o) * 10).toFixed(1)}px)` : 'none';
        el.classList.toggle('on', c.main && c.i === feat);
        el.classList.remove('grey');
      } else {
        // the end: every logo slides up from below the screen into its spot, one after another
        const local = RM ? 9 : time - t0 - .35 - c.delay;
        el.classList.remove('on');
        if (local < 0) {
          c.y += (c.y - 60 - c.y) * f; c.o += (0 - c.o) * f * 1.5;
          el.style.filter = c.o > .01 ? `blur(${((1 - c.o) * 10).toFixed(1)}px)` : 'none';
        } else {
          if (!c.go) { c.go = 1; c.sy = H + 30 + rnd() * 140; }
          const q = RM ? 1 : 1 - Math.pow(1 - clamp(local / 1.1, 0, 1), 4), fl = RM ? 0 : Math.sin(time * 1 + c.ph) * (c.main ? 5 : 7) * q;
          c.x = rx; c.y = lerp(c.sy, ry, q) + fl; c.s = rs; c.r = lerp(rr * -.6, rr, q) + (RM || c.main ? 0 : Math.sin(time * .6 + c.ph) * 3); c.o = clamp(local / .3, 0, 1) * (c.main ? 1 : .9);
          el.style.filter = 'none';
          el.classList.toggle('grey', local > 1.3);
        }
      }
      el.style.transform = `translate(${c.x.toFixed(1)}px,${c.y.toFixed(1)}px) rotate(${c.r.toFixed(2)}deg) scale(${c.s.toFixed(3)})`;
      el.style.opacity = c.o.toFixed(3);
      el.style.setProperty('--gc', rgba(T[c.i].color, .55));
    });
  });
}

/* ---------- video player (viewfinder skin) ---------- */
const SCN = { warm: ['#5a3424', '#1d120d', '247,178,106'], bw: ['#6b6b6b', '#141414', '255,255,255'], street: ['#2f3b45', '#0d1216', '255,94,77'], night: ['#0c1430', '#05070f', '58,107,255'], day: ['#8fa3ad', '#3c4a43', '255,255,255'] };
const MAT = { wood: ['#c9925c', '#8a5a34', '#5e3a1f'], copper: ['#ffd8b0', '#c87941', '#6b2e12'], chrome: ['#ffffff', '#9aa1a8', '#3d4349'], blue: ['#d8ecff', '#4b8dff', '#0f3d9e'], stone: ['#e5e1d8', '#a8a49c', '#6d6a64'], glitch: ['#F2E8CF', '#A7C957', '#BC4749'] };
// stand-in clip drawn in code, used until the Dropbox video is set
function drawClip(ctx, w, h, t, p, vfx) {
  const po = p.poster || {}, s = SCN[po.scene] || SCN.bw, m = MAT[po.material] || MAT.chrome;
  const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, s[0]); g.addColorStop(1, s[1]); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  const lx = w * (.3 + .4 * Math.sin(t * .35)), rg = ctx.createRadialGradient(lx, h * .25, 0, lx, h * .25, h * .9);
  rg.addColorStop(0, `rgba(${s[2]},.35)`); rg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = rg; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 14; i++) { const px = (i * 97 + t * 14 * (1 + i % 3)) % (w + 60) - 30, py = h * (.55 + .35 * Math.sin(i * 1.7 + t * .2)); ctx.fillStyle = `rgba(255,255,255,${.04 + (i % 4) * .015})`; ctx.beginPath(); ctx.arc(px, py, 20 + (i % 5) * 9, 0, 7); ctx.fill(); }
  const cx = w * .5 + Math.sin(t * 1.3) * w * .03;
  ctx.fillStyle = 'rgba(0,0,0,.78)'; ctx.beginPath(); ctx.ellipse(cx, h * 1.05, w * .17, h * .42, 0, Math.PI, 0); ctx.fill();
  ctx.beginPath(); ctx.arc(cx + Math.sin(t * 1.3 + .4) * 4, h * .5, h * .11, 0, 7); ctx.fill();
  if (vfx && t > .8) {
    const k = ease(clamp((t - .8) / .9, 0, 1)), fs = Math.min(h * .27, w * .9 / Math.max(3, p.title.length * .5)) * (.75 + .25 * k);
    ctx.save(); ctx.globalAlpha = k; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `800 ${fs}px "Big Shoulders Display", Impact, sans-serif`;
    const ty = h * .42 - (1 - k) * 30, T = p.title.toUpperCase();
    for (let i = 10; i >= 1; i--) { ctx.fillStyle = `rgba(0,0,0,${.12 + i * .03})`; ctx.fillText(T, w / 2 + i * .7, ty + i); }
    const mg = ctx.createLinearGradient(0, ty - fs / 2, 0, ty + fs / 2); mg.addColorStop(0, m[0]); mg.addColorStop(.5, m[1]); mg.addColorStop(.55, m[2]); mg.addColorStop(1, m[0]);
    ctx.fillStyle = mg; ctx.fillText(T, w / 2, ty);
    const gx = ((t * .35) % 1.6 - .3) * w, sg = ctx.createLinearGradient(gx - 60, 0, gx + 60, 0); sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(.5, 'rgba(255,255,255,.55)'); sg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.globalCompositeOperation = 'source-atop'; ctx.fillStyle = sg; ctx.fillText(T, w / 2, ty); ctx.restore();
  }
  const vg = ctx.createRadialGradient(w / 2, h / 2, h * .3, w / 2, h / 2, h); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.55)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, w, h);
}
const fmt = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;

/* p.video is one Dropbox link, or several versions of the same clip keyed by quality:
   { '4K': link, '1080p': link, '720p': link }. Phones start on the lightest version >= 720p. */
const srcs = x => !x ? {} : typeof x === 'string' ? { '': x } : Object.fromEntries(Object.entries(x).filter(([, u]) => u));
const qh = q => { const m = /(\d+)\s*([pk])/i.exec(q || ''); if (!m) return 0; const n = +m[1]; return m[2].toLowerCase() === 'k' ? ({ 8: 4320, 4: 2160, 2: 1440 }[n] || n * 540) : n; };
const hname = h => h >= 2160 ? '4K' : h >= 1440 ? '1440p' : h >= 1080 ? '1080p' : h >= 720 ? '720p' : h ? h + 'p' : '';
/* the project video always plays in the site's own player. With several versions of a clip
   ({ '4K': link, '1080p': link, '720p': link }), Auto picks one for the screen and the connection,
   and steps down by itself when the video stalls. */
function player(host, p) { return sitePlayer(host, p); }
let hlsP = null;
const hlsLib = () => window.Hls ? Promise.resolve() : hlsP || (hlsP = new Promise(ok => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/hls.js@1/dist/hls.min.js'; s.onload = ok; s.onerror = () => { hlsP = null; ok(); }; document.head.appendChild(s); }));
function sitePlayer(host, p) {
  const SRC = srcs(p.video), QS = Object.keys(SRC).sort((a, b) => qh(b) - qh(a));
  // mux: the Mux playback id. Mux streams 1080p and below with automatic quality; the Dropbox file stays as the top quality
  const MUX = String(p.mux || '').trim().replace(/^https?:\/\/stream\.mux\.com\//, '').replace(/\.m3u8.*$/, '');
  /* Auto: the tallest version the screen can show, capped by what the connection reports */
  const autoPick = () => {
    if (!QS.length) return '';
    const scr = Math.min(screen.height || 1080, screen.width || 1920) * Math.min(devicePixelRatio || 1, 2);
    let cap = Math.max(480, matchMedia('(max-width:900px)').matches ? Math.min(scr, 1080) : scr);
    const c = navigator.connection;
    if (c) { if (c.saveData) cap = Math.min(cap, 720); const d = c.downlink || 0, et = c.effectiveType || ''; if (/2g/.test(et) || (d && d < 3)) cap = Math.min(cap, 480); else if (et === '3g' || (d && d < 8)) cap = Math.min(cap, 720); else if (d && d < 20) cap = Math.min(cap, 1080); }
    return QS.find(k => qh(k) && qh(k) <= cap) || QS[QS.length - 1];
  };
  let auto = true, q = autoPick();
  const real = QS.length > 0 || !!MUX, hasBefore = !!p.before || !real;
  host.innerHTML = `<div class="pl idle" tabindex="0" role="region" aria-label="${esc(p.title)} video player">
    ${real ? `<video class="af"${MUX ? '' : ` src="${esc(dropbox(SRC[q]))}"`} playsinline preload="metadata"${p.thumb ? ` poster="${esc(p.thumb)}"` : ''}></video>${p.before ? `<video class="bf" src="${esc(dropbox(p.before))}" playsinline muted preload="metadata"></video>` : ''}` : '<canvas aria-hidden="true"></canvas>'}
    
    ${real ? '' : `<span class="note">${tag('Stand-in clip until the Dropbox video is set')}</span>`}
    <button type="button" class="big" aria-label="Play">${ICON.play}</button>
    <div class="ctl"><button type="button" class="pp" aria-label="Play">${ICON.play}</button>
      <div class="trk" role="slider" tabindex="0" aria-label="Seek" aria-valuemin="0"><b></b></div>
      <span class="time">0:00</span>
      ${hasBefore ? '<button type="button" class="vfxt" aria-pressed="true" title="Show the shot without and with VFX">With VFX</button>' : ''}
      ${real ? `<div class="qual"><button type="button" class="q" aria-haspopup="menu" aria-expanded="false" aria-label="Video quality">Auto</button><div class="qm" role="menu" hidden></div></div>` : ''}
      <div class="volw"><button type="button" class="snd" aria-label="Mute">${ICON.snd}</button><input class="vol" type="range" min="0" max="1" step="0.02" value="1" aria-label="Volume"></div><button type="button" class="fs" aria-label="Full screen">${ICON.fs}</button></div>
    <div class="endscr"><button type="button" class="again">↺ Watch again</button><div class="prof"><div class="top2"><span class="bigav">${logo()}</span><div><b>${esc(IG.handle)}</b><small>${esc(IG.bio)}</small></div></div><p>Want this in your video?</p><div class="row"><a href="${esc(IG.dm)}" target="_blank" rel="noopener" data-msg="Hi! I saw ${esc(p.title)} on your site and I want VFX for my music video.">Send a DM</a><a href="${esc(IG.profile)}" target="_blank" rel="noopener">Follow</a></div></div></div>
  </div>`;
  const pl = $('.pl', host), trk = $('.trk', pl), bar = $('b', trk), time = $('.time', pl), pp = $('.pp', pl), vt = $('.vfxt', pl), end = $('.endscr', pl);
  const v = $('video.af', pl), bv = $('video.bf', pl), cv = $('canvas', pl), ctx = cv && cv.getContext('2d');
  /* the box takes the video's own shape (16:9, 4:3, vertical...), never taller than the screen allows */
  const fit = (w, h) => { if (!w || !h) return; host.style.aspectRatio = `${w} / ${h}`; host.style.width = `min(100%, calc(var(--plh, 72vh) * ${(w / h).toFixed(4)}))`; host.style.marginInline = 'auto'; };
  const qb = $('.q', pl), qm = $('.qm', pl);
  let qlabel = () => q || hname(v.videoHeight) || 'HD';
  let qbtn = () => { if (qb) qb.innerHTML = auto ? `Auto<small>${esc(qlabel())}</small>` : esc(qlabel()); };
  let qmenu = () => {
    const list = QS.length > 1 ? QS : [QS[0]];
    qm.innerHTML = `<button type="button" role="menuitemradio" aria-checked="${auto}" data-q="auto"><span>Auto<em>${esc(qlabel())}</em></span>${auto ? '<i aria-hidden="true">✓</i>' : ''}</button>` +
      list.map(k => { const on = !auto && k === q; return `<button type="button" role="menuitemradio" aria-checked="${on}" data-q="${esc(k)}"><span>${esc(k || qlabel())}</span>${on ? '<i aria-hidden="true">✓</i>' : ''}</button>`; }).join('');
  };
  // while the menu is open, a press anywhere outside it (title, text, backdrop) closes it, not only one on the player
  const qout = e => { if (!e.target.closest('.qual')) qopen(false); };
  const qopen = on => { if (!qm) return; qm.hidden = !on; qb.setAttribute('aria-expanded', on); document[on ? 'addEventListener' : 'removeEventListener']('pointerdown', qout, true); if (on) { qmenu(); const b = $('[aria-checked="true"]', qm); if (b) b.focus(); } };
  const swap = k => {
    if (k === q || !(k in SRC)) return;
    const t = v.currentTime, was = !v.paused; q = k;
    v.src = dropbox(SRC[k]);
    v.addEventListener('loadedmetadata', () => { try { v.currentTime = t; } catch (e) { } if (was) { const r = v.play(); if (r && r.catch) r.catch(() => {}); } }, { once: true });
    qbtn();
  };
  let setQ = k => {
    qopen(false);
    if (k === 'auto') { auto = true; stalls = []; swap(autoPick()); qbtn(); return; }
    auto = false; swap(k); qbtn();
  };
  /* in Auto, a stall longer than 2.5s, or 3 short ones within 30s, moves one version down */
  let stalls = [], stallT = 0;
  const down = () => { const i = QS.indexOf(q); if (auto && i > -1 && i < QS.length - 1) { stalls = []; swap(QS[i + 1]); } };
  if (v && !MUX) {
    v.addEventListener('waiting', () => {
      if (!auto || v.seeking || v.currentTime < .5) return;
      const now = performance.now(); stalls = stalls.filter(x => now - x < 30000); stalls.push(now);
      if (stalls.length >= 3) down(); else { clearTimeout(stallT); stallT = setTimeout(() => { if (v.readyState < 3 && !v.paused) down(); }, 2500); }
    });
    v.addEventListener('playing', () => clearTimeout(stallT));
  }
  /* Mux: hls.js picks the quality by itself (Auto) and switches mid-video; Safari plays the stream natively.
     The menu lists Mux's versions plus the Dropbox original on top. */
  let hls = null, onFile = false, pick = 'auto';
  if (v && MUX) {
    const url = `https://stream.mux.com/${MUX}.m3u8`, orig = QS.length ? SRC[QS[0]] : '';
    const curH = () => hls && hls.currentLevel >= 0 && hls.levels[hls.currentLevel] ? hls.levels[hls.currentLevel].height : v.videoHeight;
    const lv = () => { if (!hls) return []; const seen = {}; return hls.levels.map((l, i) => ({ i, h: l.height })).filter(x => x.h && !seen[x.h] && (seen[x.h] = 1)).sort((a, b) => b.h - a.h); };
    const origName = () => QS[0] && qh(QS[0]) ? QS[0] : '4K';
    qlabel = () => onFile ? origName() : (hname(curH()) || 'HD');
    qmenu = () => {
      const it = (k, label, extra) => { const on = pick === k; return `<button type="button" role="menuitemradio" aria-checked="${on}" data-q="${esc(k)}"><span>${label}${extra ? `<em>${esc(extra)}</em>` : ''}</span>${on ? '<i aria-hidden="true">✓</i>' : ''}</button>`; };
      qm.innerHTML = (orig ? it('orig', esc(origName())) : '') + it('auto', 'Auto', onFile ? '' : qlabel()) + lv().map(x => it('L' + x.i, esc(hname(x.h)))).join('');
    };
    const keep = (t, was) => v.addEventListener('loadedmetadata', () => { try { if (t) v.currentTime = t; } catch (e) { } if (was) { const r = v.play(); if (r && r.catch) r.catch(() => {}); } }, { once: true });
    const nat = !window.MediaSource && v.canPlayType('application/vnd.apple.mpegurl');
    const startHls = (t, was) => {
      onFile = false;
      if (nat) { keep(t, was); v.src = url; return; }
      hlsLib().then(() => {
        if (!alive) return;
        if (!window.Hls || !Hls.isSupported()) { if (orig) { onFile = true; keep(t, was); v.src = dropbox(orig); } return; }
        hls = new Hls({ capLevelToPlayerSize: true, startLevel: -1 });
        hls.on(Hls.Events.LEVEL_SWITCHED, qbtn);
        hls.on(Hls.Events.MANIFEST_PARSED, () => { if (pick[0] === 'L') hls.currentLevel = +pick.slice(1); qbtn(); });
        hls.on(Hls.Events.ERROR, (e, d) => { if (d.fatal && orig && !onFile) { hls.destroy(); hls = null; onFile = true; keep(v.currentTime, !v.paused); v.src = dropbox(orig); qbtn(); } });
        keep(t, was); hls.loadSource(url); hls.attachMedia(v);
      });
    };
    setQ = k => {
      qopen(false); if (k === pick) return;
      const t = v.currentTime, was = !v.paused; pick = k;
      if (k === 'orig') { if (hls) { hls.destroy(); hls = null; } onFile = true; keep(t, was); v.src = dropbox(orig); }
      else if (onFile) startHls(t, was);
      else if (hls) { hls.currentLevel = k === 'auto' ? -1 : +k.slice(1); }
      qbtn();
    };
    auto = true; qbtn = (() => { const b = qbtn; return () => { auto = pick === 'auto'; b(); }; })();
    startHls(0, false);
  }
  if (v) {
    v.addEventListener('loadedmetadata', () => { fit(v.videoWidth, v.videoHeight); qbtn(); });
    if (v.readyState >= 1) { fit(v.videoWidth, v.videoHeight); qbtn(); }
    qbtn();
    qb.onclick = e => { e.stopPropagation(); qopen(qm.hidden); };
    qm.addEventListener('click', e => { e.stopPropagation(); const b = e.target.closest('[data-q]'); if (b) setQ(b.dataset.q); });
    qm.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); qopen(false); qb.focus(); } });
    pl.addEventListener('click', e => { if (!e.target.closest('.qual')) qopen(false); });
  }
  let ft = 0, fplaying = false, vfx = true, idle = 0, ended = false, alive = true;
  const FD = 12;
  const dur = () => real ? (v.duration || 0) : FD;
  const cur = () => real ? v.currentTime : ft;
  const seek = t => { t = clamp(t, 0, dur() || 0); if (real) { v.currentTime = t; if (bv) bv.currentTime = t; } else ft = t; hideEnd(); };
  const isPlaying = () => real ? !v.paused : fplaying;
  const hideEnd = () => { if (!ended) return; ended = false; end.classList.remove('show', 'on'); };
  const showEnd = () => { ended = true; end.classList.add('on'); requestAnimationFrame(() => requestAnimationFrame(() => end.classList.add('show'))); paint(false); };
  const paint = on => { pl.classList.toggle('playing', on); pp.innerHTML = on ? ICON.pause : ICON.play; pp.setAttribute('aria-label', on ? 'Pause' : 'Play'); };
  const play = () => { if (ended) { seek(0); hideEnd(); } if (real) { const r = v.play(); if (r && r.catch) r.catch(() => {}); if (bv) bv.play().catch(() => {}); } else fplaying = true; paint(true); };
  const pause = () => { if (real) { v.pause(); if (bv) bv.pause(); } else fplaying = false; paint(false); };
  const toggle = () => isPlaying() ? pause() : play();
  if (real) { v.addEventListener('ended', () => { if (bv) bv.pause(); showEnd(); }); v.addEventListener('pause', () => paint(false)); v.addEventListener('play', () => paint(true)); }
  $('.big', pl).onclick = play; pp.onclick = toggle;
  (v || cv).addEventListener('click', toggle);
  $('.again', end).onclick = () => { seek(0); play(); };
  if (vt) vt.onclick = () => { vfx = !vfx; vt.textContent = vfx ? 'With VFX' : 'No VFX'; vt.classList.toggle('off', !vfx); vt.setAttribute('aria-pressed', vfx); pl.classList.toggle('raw', !vfx); if (bv) bv.currentTime = v.currentTime; };
  const snd = $('.snd', pl), vol = $('.vol', pl);
  let lastVol = 1;
  const volPaint = () => { const m = real ? (v.muted || v.volume === 0) : !!snd._m; const lv = real ? (v.muted ? 0 : v.volume) : (m ? 0 : 1); snd.innerHTML = m ? ICON.mute : ICON.snd; snd.setAttribute('aria-label', m ? 'Unmute' : 'Mute'); vol.value = lv; vol.style.setProperty('--v', (lv * 100).toFixed(0) + '%'); };
  snd.onclick = () => { if (real) { if (v.muted || v.volume === 0) { v.muted = false; if (v.volume === 0) v.volume = lastVol || 1; } else { lastVol = v.volume; v.muted = true; } } else snd._m = !snd._m; volPaint(); };
  vol.addEventListener('input', () => { const x = +vol.value; if (real) { v.volume = x; v.muted = x === 0; if (x > 0) lastVol = x; } else snd._m = x === 0; volPaint(); });
  ['pointerdown', 'click', 'keydown'].forEach(t => vol.addEventListener(t, e => e.stopPropagation()));
  if (real) v.addEventListener('volumechange', volPaint);
  volPaint();
  $('.fs', pl).onclick = () => {
    if (document.fullscreenElement) { document.exitFullscreen(); return; }
    const f = pl.requestFullscreen || pl.webkitRequestFullscreen;
    if (f) { try { const r = f.call(pl); if (r && r.catch) r.catch(() => {}); } catch (e) { } }
    else if (v && v.webkitEnterFullscreen) v.webkitEnterFullscreen();
  };
  const seekEv = e => { const r = trk.getBoundingClientRect(); seek(clamp((e.clientX - r.left) / r.width, 0, 1) * dur()); };
  let sk = false;
  trk.addEventListener('pointerdown', e => { sk = true; if (trk.setPointerCapture) trk.setPointerCapture(e.pointerId); seekEv(e); });
  trk.addEventListener('pointermove', e => { if (sk) seekEv(e); });
  trk.addEventListener('pointerup', () => sk = false);
  trk.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); seek(cur() + 5); } if (e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); seek(cur() - 5); } });
  pl.addEventListener('pointermove', () => { idle = 0; pl.classList.remove('idle'); });
  pl.addEventListener('keydown', e => {
    if (e.target.closest('a,button') && (e.key === ' ' || e.key === 'Enter')) return;
    if (e.key === ' ' || e.key === 'k') { e.preventDefault(); toggle(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); seek(cur() + 5); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); seek(cur() - 5); }
    else if (e.key === 'f') $('.fs', pl).click();
    else if (e.key === 'm') snd.click();
  });
  const dpr = Math.min(devicePixelRatio || 1, 1.5);
  if (cv) onResize(pl, () => { cv.width = (pl.clientWidth || 640) * dpr; cv.height = (pl.clientHeight || 360) * dpr; if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0); });
  let last = performance.now();
  const f = now => {
    if (!alive) return;
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (!real && fplaying) { ft += dt; if (ft >= FD) { ft = FD; fplaying = false; showEnd(); } }
    if (isPlaying()) { idle += dt; if (idle > 2.2) pl.classList.add('idle'); }
    if (bv && real && Math.abs(bv.currentTime - v.currentTime) > .15) bv.currentTime = v.currentTime;
    if (ctx) drawClip(ctx, pl.clientWidth || 640, pl.clientHeight || 360, ft, p, vfx);
    const d = dur(), t = cur();
    bar.style.width = (d ? t / d * 100 : 0) + '%';
    trk.setAttribute('aria-valuemax', Math.round(d)); trk.setAttribute('aria-valuenow', Math.round(t)); trk.setAttribute('aria-valuetext', `${fmt(t)} of ${fmt(d)}`);
    time.textContent = `${fmt(t)} / ${fmt(d)}`;
    requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
  return { destroy() { alive = false; clearTimeout(stallT); if (hls) { hls.destroy(); hls = null; } if (v) { v.pause(); v.removeAttribute('src'); v.load(); } if (bv) { bv.pause(); bv.removeAttribute('src'); } }, focus() { pl.focus({ preventScroll: true }); } };
}

/* ---------- project page ---------- */
let current = null, opener = null, curPlayer = null, extraPlayers = [];
const dropExtras = () => { extraPlayers.forEach(x => x.destroy()); extraPlayers = []; };
/* the extra things a project can hold (meus-projetos.js / the editor): comparisons, images, videos, texts */
/* arrows over a picture: a numbered dot where the effect is, a line and the words */
const annHTML = A => A && A.length ? `<div class="ann">${A.map((a, k) => `<span class="pin ${a.x > 56 ? 'lf' : 'rt'}" data-x="${+a.x}" style="left:${+a.x}%;top:${+a.y}%;--d:${k}" data-a="${k}"><button type="button" aria-label="${esc(`${k + 1}. ${a.t}`)}"><i>${k + 1}</i></button>${a.t ? `<em><b></b>${esc(a.t)}</em>` : ''}</span>`).join('')}</div>` : '';
function blocksHTML(p, ba) {
  const B = (p.blocks || []).slice();
  if (ba && !B.some(b => b.type === 'compare')) B.unshift({ type: 'compare', before: ba.beforeImg, after: ba.afterImg });
  const pic = (u, alt) => isVid(u) ? `<video src="${esc(dropbox(u))}" muted loop playsinline autoplay preload="metadata" aria-label="${esc(alt)}"></video>` : `<img src="${esc(u)}" alt="${esc(alt)}" loading="lazy">`;
  const CYCLE = ['left', 'right', 'center'];
  let m = 0, n = 0;
  return B.map(b => {
    const cap = b.caption ? `<p class="xcap">${esc(b.caption)}</p>` : '';
    if (b.type === 'compare' || b.type === 'image') {
      const A = (b.arrows || []).filter(a => a && isFinite(a.x) && isFinite(a.y));
      const words = b.caption || A.some(a => a.t);
      const side = b.side || (words ? CYCLE[m++ % 3] : 'center');
      const num = String(++n).padStart(2, '0');
      const media = b.type === 'compare'
        ? baHTML(p, { beforeImg: b.before, afterImg: b.after, extra: annHTML(A) })
        : `<div class="xpic">${pic(b.src, b.caption || p.title)}${annHTML(A)}</div>`;
      const steps = A.filter(a => a.t).length ? `<ol class="xsteps">${A.map((a, k) => a.t ? `<li data-a="${k}"><i>${k + 1}</i><span>${esc(a.t)}</span></li>` : '').join('')}</ol>` : '';
      const kick = b.type === 'compare' ? '<p class="kicker">No VFX → With VFX</p>' : '';
      const text = words || b.type === 'compare' ? `<div class="xt"><span class="xn">${num}</span>${kick}${b.caption ? `<p class="xlead">${esc(b.caption)}</p>` : ''}${steps}</div>` : '';
      return `<section class="xb xrow side-${side}${b.type === 'image' ? ' sz-' + (b.size || 'full') : ''}${b.type === 'compare' ? ' iscmp' : ''}"><div class="xm">${media}</div>${text}</section>`;
    }
    // 2 to 6 frames: a wide gallery that leaves the column; one frame is open, the others wait as strips (frameStage)
    if (b.type === 'frames' && b.files.length > 1 && b.files.length < 7) return `<figure class="xb xstage" style="--n:${b.files.length}"><div class="fs">${b.files.map((f, j) => `<button type="button" class="fp${j ? '' : ' on'}" aria-pressed="${!j}" aria-label="${esc(`${p.title}, frame ${j + 1}`)}">${pic(f, '')}<span>${String(j + 1).padStart(2, '0')}</span></button>`).join('')}</div>${b.caption ? `<figcaption class="xcap">${esc(b.caption)}</figcaption>` : ''}</figure>`;
    if (b.type === 'frames') return `<figure class="xb xfr c${b.cols || 3}"><div class="g">${b.files.map((f, j) => pic(f, `${p.title}, frame ${j + 1}`)).join('')}</div>${b.caption ? `<figcaption class="xcap">${esc(b.caption)}</figcaption>` : ''}</figure>`;
    if (b.type === 'imgtext') return `<div class="xb xit side-${b.side === 'right' ? 'right' : 'left'}">${b.src ? `<figure>${pic(b.src, b.title || p.title)}</figure>` : ''}<div class="t story">${b.title ? `<h3>${esc(b.title)}</h3>` : ''}<div class="xbody">${paras(b.body)}</div></div></div>`;
    if (b.type === 'video') return `<div class="xb xvid"><div class="player" data-xsrc="${esc(b.src)}" data-xcap="${esc(b.caption || '')}"></div>${cap}</div>`;
    if (b.type === 'text') return `<div class="xb xtxt story al-${b.align || 'left'}">${b.title ? `<h3>${esc(b.title)}</h3>` : ''}<div class="xbody">${paras(b.body)}</div></div>`;
    return '';
  }).join('');
}
/* the project page comes alive: blocks rise in as they scroll into view, a comparison shows the plate first and then the VFX, the arrows draw in, and a dot and its line in the list light up together */
let blockIO = null;
function wireBlocks(box, dlg) {
  if (blockIO && blockIO.disconnect) blockIO.disconnect();
  const X = $$('.xb', box);
  // a comparison takes the shape of its picture, so the arrows sit where they were placed
  $$('.xrow .ba', box).forEach(b => $$('img,video', b).forEach(m => {
    const fit = () => { const w = m.naturalWidth || m.videoWidth, h = m.naturalHeight || m.videoHeight; if (w && h && m.closest('.A')) b.style.aspectRatio = `${w} / ${h}`; };
    if (m.complete || m.readyState > 0) fit(); m.addEventListener('load', fit); m.addEventListener('loadedmetadata', fit);
  }));
  const enter = el => {
    if (el.classList.contains('in')) return; el.classList.add('in');
  };
  if (RM || !('IntersectionObserver' in window)) X.forEach(enter);
  else { blockIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { enter(e.target); blockIO.unobserve(e.target); } }), { root: dlg, threshold: .18 }); X.forEach(x => blockIO.observe(x)); }
  $$('.xstage', box).forEach(st => {
    const P = $$('.fp', st), open = x => P.forEach(o => { o.classList.toggle('on', o === x); o.setAttribute('aria-pressed', o === x); });
    P.forEach(x => { x.addEventListener('click', () => open(x)); x.addEventListener('focus', () => open(x)); x.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') open(x); }); });
  });
  $$('.xrow', box).forEach(row => {
    const hot = (k, on) => $$(`[data-a="${k}"]`, row).forEach(x => x.classList.toggle('hot', on));
    $$('[data-a]', row).forEach(x => {
      x.addEventListener('mouseenter', () => hot(x.dataset.a, true));
      x.addEventListener('mouseleave', () => hot(x.dataset.a, false));
    });
    $$('.pin button', row).forEach(bt => bt.addEventListener('click', e => {
      e.stopPropagation(); const k = bt.parentElement.dataset.a, on = !bt.parentElement.classList.contains('open');
      $$('.pin.open', row).forEach(x => x.classList.remove('open'));
      bt.parentElement.classList.toggle('open', on); hot(k, on);
      if (!on) $$('.hot', row).forEach(x => x.classList.remove('hot'));
    }));
    $$('.xsteps li', row).forEach(li => li.addEventListener('click', () => {
      const b = $('.ba', row); if (b && b._glide) b._glide(0);
      const pin = $(`.pin[data-a="${li.dataset.a}"]`, row); if (pin) $('button', pin).click();
    }));
  });
}
const PRETTY = location.hostname === 'dythzfx.vercel.app';
function openProject(id, from) {
  const p = byId(id); if (!p) return;
  const dlg = $('#proj'), box = $('.box', dlg);
  if (curPlayer) curPlayer.destroy();
  dropExtras();
  if (!current) opener = from || document.activeElement;
  current = p;
  const i = PROJECTS.indexOf(p), more = [1, 2, 3].map(k => PROJECTS[(i + k) % PROJECTS.length]).filter((q, k, a) => q !== p && a.indexOf(q) === k);
  const s = p.story || {}, ba = S.beforeAfter.find(b => b.project === p.id);
  box.innerHTML = `
    <div class="ptitle"><div><p class="kicker">${i === 0 ? 'Newest project' : 'Project'}</p><h2 class="H2" id="proj-title">${esc(p.title)}</h2></div>
      <div class="meta">${esc([p.artist, p.services, p.year].filter(Boolean).join(' · '))}</div></div>
    <div class="player"></div>
    <div class="info${storyDL(s) ? '' : ' nostory'}"><div class="story">${storyDL(s)}</div>
      <aside class="side"><dl class="credits">${[['Artist', p.artist], ['Year', p.year]].filter(x => x[1]).map(x => `<div><dt>${x[0]}</dt><dd>${esc(x[1])}</dd></div>`).join('')}${p.services ? `<div><dt>Work</dt><dd class="chips">${String(p.services).split(/\s*[·,|]\s*/).filter(Boolean).map(w => `<span>${esc(w)}</span>`).join('')}</dd></div>` : ''}</dl>
      <p class="ask">Want something like this in your video?</p>
      <a class="cta red" href="${esc(IG.dm)}" target="_blank" rel="noopener" data-msg="Hi Dythz! I saw ${esc(p.title)} on your site and I want VFX like this for my music video."><span>DM me on Instagram</span><i>↗</i></a>
      ${p.post ? `<a class="ghost" href="${esc(p.post)}" target="_blank" rel="noopener">See the post <i>↗</i></a>` : `<a class="ghost" href="${esc(IG.profile)}" target="_blank" rel="noopener">See it on Instagram <i>↗</i></a>`}
      <button type="button" class="ghost share" data-link="https://dythzfx.vercel.app/p/${esc(p.id)}"><span>Share this project</span><i aria-hidden="true"></i></button></aside></div>
    <div class="xblocks">${blocksHTML(p, ba)}</div>
    <section class="more" aria-label="More projects"><div class="mhead"><p class="kicker">More work</p><h3 class="H3">Keep watching</h3></div>
      <div class="mgrid">${more.map(q => `<button type="button" class="mcard" data-id="${esc(q.id)}" aria-label="Open ${esc(q.title)}">${poster(q)}<span class="mplay" aria-hidden="true">▶</span><span class="mmeta"><b>${esc(q.title)}</b><small>${esc([q.artist, q.services].filter(Boolean).join(' · '))}</small></span></button>`).join('')}</div></section>`;
  curPlayer = player($('.player', box), p);
  $$('.ba', box).forEach(wireBA);
  wireBlocks(box, dlg);
  $$('[data-xsrc]', box).forEach((h, j) => extraPlayers.push(player(h, { id: p.id + '-x' + j, title: h.dataset.xcap || p.title, video: h.dataset.xsrc })));
  $$('.share', box).forEach(b => b.onclick = async () => {
    const url = b.dataset.link, lab = $('span', b);
    if (navigator.share && matchMedia('(hover:none)').matches) { try { await navigator.share({ title: p.title + ' · DYTHZ', url }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    copyText(url); lab.textContent = 'Link copied ✓'; b.classList.add('ok'); setTimeout(() => { lab.textContent = 'Share this project'; b.classList.remove('ok'); }, 2200);
  });
  $$('.mcard', box).forEach(b => b.onclick = () => { openProject(b.dataset.id); dlg.scrollTop = 0; });
  dlg.hidden = false; void dlg.offsetWidth; dlg.classList.add('open');
  document.documentElement.classList.add('lock');
  dlg.scrollTop = 0;
  // on the live site the address bar shows /p/<id>: that page carries the project's cover for link previews
  // (WhatsApp and Instagram ignore everything after #, so /#id would always preview the home page)
  const want = PRETTY ? '/p/' + p.id : '#' + p.id;
  if ((PRETTY ? location.pathname : location.hash) !== want) history.replaceState(null, '', want);
  // not inside the editor's preview: it reloads and reopens this project while the owner types, and would pull the keyboard out of the editor's field
  if (!EMBED) setTimeout(() => $('.x', dlg).focus({ preventScroll: true }), 50);
}
function closeProject() {
  const dlg = $('#proj'); if (!current) return;
  dlg.classList.remove('open'); document.documentElement.classList.remove('lock');
  if (curPlayer) { curPlayer.destroy(); curPlayer = null; }
  dropExtras();
  current = null;
  history.replaceState(null, '', (PRETTY ? '/' : location.pathname) + location.search);
  setTimeout(() => { dlg.hidden = true; }, RM ? 0 : 350);
  if (opener && opener.focus) opener.focus({ preventScroll: true });
}
function projectDialog() {
  const dlg = $('#proj');
  $('.x', dlg).onclick = closeProject;
  dlg.addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (document.fullscreenElement) return; closeProject(); }
    if (e.key === 'Tab') { // keep focus inside
      const f = $$('a[href],button:not([disabled]),input,[tabindex="0"]', dlg).filter(x => x.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  const fromHash = () => { const id = decodeURIComponent(location.hash.slice(1)); if (byId(id)) openProject(id); };
  addEventListener('hashchange', fromHash); fromHash();
}

/* ---------- masked heading + footer ---------- */
function footer() {
  const f = $('#contact'); snow(f, innerWidth < 600 ? 40 : 70, true);
  $$('a[data-ig="dm"]').forEach(a => a.href = IG.dm);
  $$('a[data-ig="profile"]').forEach(a => a.href = IG.profile);
  $('#year').textContent = new Date().getFullYear();
}


/* ---------- New Year: pixel fireworks behind the logo. A click on the card launches one; midnight launches many ---------- */
function fireworks(host) {
  const COL = [['#FFF6DC', '#F6DC96', '#E3B95B'], ['#FFFFFF', '#F0CE83', '#C8922E'], ['#FFFFFF', '#AEBBFF', '#6F82E8'], ['#FFF6DC', '#F3B7A0', '#D9775F']];
  let shots = [], next = 0, last = 0, W = 1, H = 1;
  // x, y: where it opens (0 to 1); up: seconds climbing
  const launch = (x, y, size = 1, up = .8) => { if (shots.length < 14) shots.push({ x, y, size, up, t0: last, c: COL[Math.floor(Math.random() * COL.length)], n: 22 + Math.floor(Math.random() * 10), a: Math.random() * 6, s: Array.from({ length: 34 }, () => .55 + Math.random() * .5) }); };
  host.parentNode.addEventListener('click', e => { if (e.target.closest('a,button')) return; const b = host.getBoundingClientRect(); launch((e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height, 1, .35); });
  addEventListener('newyear', () => { for (let i = 0; i < 12; i++) setTimeout(() => launch(.1 + Math.random() * .8, .12 + Math.random() * .5, 1.2), i * 320); });
  return (ctx, w, h, t, cs) => {
    W = w; H = h; last = t;
    if (BOOT.open !== null && t > next) {
      // mostly in the sky and at the sides, so the logo stays clear
      const side = Math.random() < .5, x = side ? .06 + Math.random() * .24 : .7 + Math.random() * .24;
      launch(W < 600 ? .15 + Math.random() * .7 : x, W < 600 ? .17 + Math.random() * .14 : .16 + Math.random() * .36, .75 + Math.random() * .45);
      next = t + (W < 600 ? 1.3 : .95) + Math.random() * .9;
    }
    const dot = (x, y, col, a) => { if (a <= .02) return; ctx.globalAlpha = Math.min(1, a); ctx.fillStyle = col; ctx.fillRect(Math.floor(x / cs) * cs + .5, Math.floor(y / cs) * cs + .5, cs - 1, cs - 1); };
    shots = shots.filter(s => t - s.t0 < s.up + 2.3);
    for (const s of shots) {
      const age = t - s.t0, X = s.x * w, Y = s.y * h;
      if (age < s.up) {
        const k = 1 - Math.pow(1 - age / s.up, 2), y = lerp(h, Y, k);
        for (let i = 0; i < 6; i++) dot(X, y + i * cs, s.c[Math.min(2, i >> 1)], .9 - i * .15);
        continue;
      }
      const b = age - s.up, R = Math.min(w * (w < 600 ? .46 : .34), h * .27) * s.size;
      if (b < .14) { const g = ctx.createRadialGradient(X, Y, 0, X, Y, R); g.addColorStop(0, '#FFF6DC'); g.addColorStop(1, '#FFF6DC00'); ctx.globalAlpha = .4 * (1 - b / .14); ctx.fillStyle = g; ctx.fillRect(X - R, Y - R, R * 2, R * 2); }
      for (let i = 0; i < s.n; i++) {
        const an = s.a + i / s.n * Math.PI * 2, sp = s.s[i];
        for (let k = 0; k < 6; k++) {
          const q = b - k * .055; if (q < 0) break;
          const d = R * sp * (1 - Math.exp(-3.1 * q)), fall = 26 * q * q;
          const tw = b > 1.1 ? .55 + .45 * Math.sin(t * 26 + i * 2.3) : 1;
          dot(X + Math.cos(an) * d, Y + Math.sin(an) * d + fall, s.c[Math.min(2, k >> 1)], (1 - k * .16) * clamp(1 - (b - .7) / 1.5, 0, 1) * tw);
        }
      }
    }
    ctx.globalAlpha = 1;
  };
}

/* ---------- New Year: countdown on the visitor's own clock. In January it just says Happy New Year ---------- */
function countdown() {
  const p2 = n => String(n).padStart(2, '0');
  const now = new Date(), jan = now.getMonth() === 0, year = now.getFullYear() + (jan ? 0 : 1), goal = new Date(year, 0, 1).getTime();
  const chip = document.createElement('span'); chip.className = 'nyc'; $('.hud .tl').append(chip);
  const big = document.createElement('div'); big.className = 'nybig'; const lg = $('.foot .logo'); lg.parentNode.insertBefore(big, lg);
  const done = () => {
    chip.innerHTML = `<b>HAPPY ${year}</b>`; big.innerHTML = `<p>Happy New Year</p><strong>${year}</strong>`;
  };
  if (jan) return done();
  const U = ['days', 'hours', 'min', 'sec'];
  chip.innerHTML = `${year} IN <b></b>`;
  big.innerHTML = `<p>${year} starts in</p><div class="nyr" role="timer" aria-live="off">${U.map(u => `<span><b></b><small>${u}</small></span>`).join('')}</div>`;
  const cb = $('b', chip), bs = $$('.nyr b', big);
  const tick = () => {
    const l = Math.ceil((goal - Date.now()) / 1000);
    if (l <= 0) { done(); dispatchEvent(new Event('newyear')); return; }
    const v = [Math.floor(l / 86400), Math.floor(l / 3600) % 24, Math.floor(l / 60) % 60, l % 60].map(p2);
    cb.textContent = `${v[0]}D ${v[1]}:${v[2]}:${v[3]}`; bs.forEach((b, i) => { b.textContent = v[i]; });
    setTimeout(tick, 1000 - Date.now() % 1000 + 5);
  };
  tick();
}

/* ---------- hero card: pixel field (craft.wild.as idea), denser at the edges, brighter under the pointer ---------- */
function pixels(host) {
  const s = canvasIn(host, 'px'); if (!s.ctx) return;
  let mx = -1e4, my = -1e4;
  addEventListener('pointermove', e => { const r = s.c.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; }, { passive: true });
  const pal = NY ? ['#1B2454', '#27337A', '#4152A8', '#C8922E', '#E3B95B', '#F6DC96'] : ['#2b4a33', '#386641', '#6A994E', '#A7C957', '#F2E8CF', '#BC4749'];
  const sky = NY && !RM ? fireworks(host) : null;
  watch(host);
  loop(host, t => {
    const { ctx, w, h } = s; ctx.clearRect(0, 0, w, h);
    const cs = w < 600 ? 15 : 20, cols = Math.ceil(w / cs), rows = Math.ceil(h / cs), T = RM ? 0 : t;
    for (let jj = 0; jj < rows; jj++) {
      const yy = jj / rows, edge = Math.pow(Math.abs(yy - .5) * 2, 1.7);
      for (let ii = 0; ii < cols; ii++) {
        const xx = ii / cols;
        const n = Math.sin(xx * 6.1 + T * .35) * Math.cos(yy * 5.3 - T * .27) * .5 + Math.sin((xx + yy) * 11.7 + T * .6) * .25 + Math.sin(xx * 23.3 - yy * 17.1 + T * .9) * .15;
        const hs = Math.sin(ii * 127.1 + jj * 311.7) * 43758.5453, rr = hs - Math.floor(hs);
        let v = (n * .5 + .5) * .58 + edge * .46 + (rr - .5) * .24;
        const dx = ii * cs + cs / 2 - mx, dy = jj * cs + cs / 2 - my, d = Math.sqrt(dx * dx + dy * dy);
        if (d < 140) v += (1 - d / 140) * .3;
        if (v < .76) continue;
        ctx.fillStyle = pal[Math.min(pal.length - 1, Math.floor((v - .76) / .09))];
        ctx.fillRect(ii * cs + 1, jj * cs + 1, cs - 2, cs - 2);
      }
    }
    if (sky) sky(ctx, w, h, t, w < 600 ? 7.5 : 10);
  });
}

/* ---------- every load and every reload (F5) starts from the top, with the opening ---------- */
try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) { }
if (location.hash.length <= 1) { scrollTo(0, 0); addEventListener('load', () => scrollTo(0, 0), { once: true }); }
const SAVED_Y = 0;
function restoreY() { }

/* ---------- opening: the logo gets sketched in pencil, inks in, then the white gate splits open on the green card ---------- */
function boot() {
  const b = $('.boot'), de = document.documentElement;
  if (!b || RM || EMBED || location.hash.length > 1) { if (b) b.remove(); BOOT.open = -1e9; de.classList.add('ready'); return; }
  b.classList.add('ctl'); de.classList.add('booting'); de.style.overflow = 'hidden';
  const sk = $('.sk', b), src = $('#lg path'), d = src ? src.getAttribute('d') : '';
  const parts = d.split(/(?=M)/).filter(s => s.trim());
  const pass = (cls, fid, dl) => `<g class="${cls}" filter="url(#${fid})">${parts.map((p, i) => `<path d="${p}" pathLength="1" style="--d:${(dl + i * .035).toFixed(3)}s"/>`).join('')}</g>`;
  const X0 = -198, Y0 = -1867, W = 4139, H = 2055, ext = 900;
  const guide = (x1, y1, x2, y2, dl) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" pathLength="1" style="--d:${dl}s"/>`;
  sk.innerHTML = `<defs><filter id="skA" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="22"/></filter><filter id="skB" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="11"/><feDisplacementMap in="SourceGraphic" scale="30"/></filter></defs>`
    + `<g class="gd">${guide(X0 - ext, 0, X0 + W + ext, 0, 0)}${guide(X0 - ext, Y0 + H * .18, X0 + W + ext, Y0 + H * .18, .08)}${guide(X0 + W * .02, Y0 - 300, X0 + W * .02, Y0 + H + 300, .16)}${guide(X0 + W * .98, Y0 - 300, X0 + W * .98, Y0 + H + 300, .24)}<circle cx="${X0 + W / 2}" cy="${Y0 + H / 2}" r="${H * .62}" pathLength="1" style="--d:.3s"/></g>`
    + pass('p1', 'skA', .15) + `<g transform="translate(14 -10)">${pass('p2', 'skB', .45)}</g>`
    + `<use href="#lg" class="fl" x="${X0}" y="${Y0}" width="${W}" height="${H}"/>`;
  const bc = $('.bc', b); bc.insertAdjacentHTML('beforeend', `<p class="cap"><b>${esc((S.instagram && S.instagram.handle) || 'dythz')}</b><span>VFX for music videos</span></p><i class="bl" aria-hidden="true"></i>`);
  let done = false;
  const finish = () => {
    if (done) return; done = true;
    b.classList.add('draw', 'fill', 'open'); BOOT.open = performance.now(); de.classList.add('ready');
    setTimeout(() => { de.style.overflow = ''; b.remove(); }, 1400);
  };
  requestAnimationFrame(() => requestAnimationFrame(() => b.classList.add('draw')));
  setTimeout(() => { if (!done) b.classList.add('fill'); }, 1900);
  setTimeout(finish, 2700);
  b.addEventListener('click', finish); addEventListener('keydown', finish, { once: true }); addEventListener('wheel', finish, { once: true, passive: true });
}

/* ---------- services: big rows, each opens a DM about that service; a frame follows the pointer (itsoffbrand / phantom idea) ---------- */
function services() {
  const ol = $('.svl'); if (!ol || !S.services) return;
  ol.innerHTML = S.services.map((s, i) => `<li><a class="row" href="${esc(IG.dm)}" target="_blank" rel="noopener" data-ig="dm"><span class="n">${String(i + 1).padStart(2, '0')}</span><b class="t">${esc(s.name)}</b><em class="s">${esc(s.note || '')}</em><i class="ar" aria-hidden="true">↗</i></a></li>`).join('');
  const rows = $$('.row', ol);
  rows.forEach((r, i) => { r.dataset.cur = 'Ask'; r.setAttribute('aria-label', `Ask about ${S.services[i].name} on Instagram`); });
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { ol.classList.add('in'); io.unobserve(ol); } }), { rootMargin: '0px 0px -10% 0px' });
  io.observe(ol);
}

/* ---------- section index: a small pill that says where you are, counted like frames (metic.studio idea) ---------- */
function sectionIndex() {
  if (!matchMedia('(min-width:900px)').matches) return;
  const secs = [['instagram', 'Instagram'], ['portfolio', 'The work'], ['services', 'Services'], ['pricing', 'Pricing'], ['about', 'About'], ['contact', 'Contact']]
    .map(([id, name]) => [document.getElementById(id), name]).filter(x => x[0]);
  if (!secs.length) return;
  const el = document.createElement('div'); el.className = 'sidx'; el.setAttribute('aria-hidden', 'true'); document.body.append(el);
  const p2 = n => String(n).padStart(2, '0');
  let cur = -2;
  const upd = () => {
    const y = innerHeight * .5; let k = -1;
    secs.forEach(([s], i) => { if (s.getBoundingClientRect().top <= y) k = i; });
    if (k === cur) return; cur = k;
    if (k < 0) { el.classList.remove('on'); return; }
    el.innerHTML = `<b>${p2(k + 1)}</b><i></i><span>${esc(secs[k][1])}</span><em>/ ${p2(secs.length)}</em>`;
    el.classList.add('on');
  };
  addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true }); addEventListener('resize', upd); upd();
}

/* ---------- a small frame that follows the pointer over a list of rows ---------- */
function hoverPreview(list, rows, html) {
  if (!matchMedia('(hover:hover)').matches) return;
  const pv = document.createElement('div'); pv.className = 'idxp'; pv.setAttribute('aria-hidden', 'true'); document.body.append(pv);
  let x = 0, y = 0, cx = 0, cy = 0, on = false, raf = 0, cur = -1;
  const step = () => { cx += (x - cx) * .18; cy += (y - cy) * .18; pv.style.transform = `translate(${cx.toFixed(1)}px,${cy.toFixed(1)}px) rotate(${clamp((x - cx) * .06, -8, 8).toFixed(2)}deg)`; raf = on || Math.abs(x - cx) > .5 ? requestAnimationFrame(step) : 0; };
  list.addEventListener('pointermove', e => { x = e.clientX + 24; y = e.clientY - 90; if (!raf) raf = requestAnimationFrame(step); }, { passive: true });
  rows.forEach((r, i) => r.addEventListener('pointerenter', e => {
    if (cur !== i) { cur = i; pv.innerHTML = html(i); }
    if (!on) { cx = x = e.clientX + 24; cy = y = e.clientY - 90; }
    on = true; pv.classList.add('on'); if (!raf) raf = requestAnimationFrame(step);
  }));
  list.addEventListener('pointerleave', () => { on = false; pv.classList.remove('on'); });
}

/* ---------- live time in São Paulo, in the nav (fiasco.design idea) ---------- */
function clock() {
  const el = $('.clk b'); if (!el) return;
  let fmt; try { fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit' }); } catch (e) { el.parentNode.remove(); return; }
  const u = () => { el.textContent = fmt.format(new Date()); }; u(); setInterval(u, 15000);
}

/* ---------- index view: the work as a text list, with a preview that follows the pointer (phantom.land idea) ---------- */
function indexView() {
  const ol = $('#idx'), g = $('#grid'), vw = $('.vw'), xh = $('.xhint'); if (!ol || !vw) return;
  ol.innerHTML = PROJECTS.map((p, i) => `<li><button type="button" class="row" data-id="${esc(p.id)}" data-q="${esc((p.title + ' ' + p.artist).toLowerCase())}"><span class="n">${String(i + 1).padStart(2, '0')}</span><b class="t">${esc(p.title)}</b><span class="s">${esc([p.artist, p.services].filter(Boolean).join(' · '))}</span><span class="y">${esc(p.year || (i ? '' : 'New'))}</span><i class="ar" aria-hidden="true">↗</i></button></li>`).join('');
  $$('.row', ol).forEach(r => { r.dataset.cur = 'Play'; r.onclick = () => openProject(r.dataset.id, r); });
  $$('button', vw).forEach(bt => bt.onclick = () => {
    const ix = bt.dataset.v === 'index';
    $$('button', vw).forEach(o => o.setAttribute('aria-pressed', String(o === bt)));
    g.hidden = ix; ol.hidden = !ix; if (xh) xh.hidden = ix;
    if (ix) $$('li', ol).forEach((li, i) => { li.style.setProperty('--i', i); li.classList.remove('in'); void li.offsetWidth; li.classList.add('in'); });
  });
  hoverPreview(ol, $$('.row', ol), i => poster(PROJECTS[i]));
}

/* ---------- frame ruler on the left edge (metic.studio idea, counted in frames) ---------- */
function ruler() {
  const r = $('.ruler'); if (r) r.remove(); return;
  const STEP = 80; let labels = [];
  const build = () => { r.innerHTML = ''; labels = Array.from({ length: Math.ceil(innerHeight / STEP) + 2 }, () => { const s = document.createElement('span'); r.append(s); return s; }); draw(); };
  const draw = () => {
    const off = scrollY % STEP, base = Math.floor(scrollY / STEP);
    r.style.backgroundPositionY = -off + 'px';
    labels.forEach((s, i) => { s.style.transform = `translateY(${i * STEP - off}px)`; s.textContent = String((base + i) * 8).padStart(5, '0'); });
  };
  addEventListener('scroll', () => requestAnimationFrame(draw), { passive: true });
  addEventListener('resize', build); build();
}

/* ---------- letters that roll on hover (jeton.com idea) ---------- */
function rollText() {
  if (!matchMedia('(hover:hover)').matches || RM) return;
  $$('.cta>span, .split>span').forEach(sp => {
    const txt = sp.textContent; if (!txt.trim()) return;
    const row = cls => `<span class="${cls}">${[...txt].map((ch, i) => `<span class="c" style="--i:${i}">${ch === ' ' ? '&nbsp;' : esc(ch)}</span>`).join('')}</span>`;
    sp.closest('a').setAttribute('aria-label', (sp.closest('a').getAttribute('aria-label') || txt));
    sp.classList.add('roll'); sp.setAttribute('aria-hidden', 'true');
    sp.innerHTML = row('r1') + row('r2');
  });
}

/* ---------- headings that rise letter by letter when they come into view ---------- */
function splitHeads() {
  $$('.splt').forEach(h => {
    const txt = h.textContent.trim(); let k = 0;
    h.setAttribute('aria-label', txt);
    h.innerHTML = txt.split(' ').map(w => `<span class="wd" aria-hidden="true">${[...w].map(ch => `<span class="ch" style="--i:${k++}">${esc(ch)}</span>`).join('')}</span>`).join(' ');
    const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { h.classList.add('in'); o.unobserve(h); } }), { rootMargin: '0px 0px -12% 0px' });
    o.observe(h);
  });
}

/* ---------- manifesto: giant words blur in with the scroll, the last line in red (air.inc + terradeninguem.com ideas) ---------- */
function manifesto() {
  const m = S.manifesto; const sec = $('#manifesto'); if (!m || !sec) return;
  const h = $('.mtx', sec);
  h.innerHTML = words(m.text, 'mw') + ` <span class="hot">${words(m.hot, 'mw')}<svg class="sq" viewBox="0 0 300 30" preserveAspectRatio="none" aria-hidden="true"><path d="M4 20 C 40 4, 62 28, 96 15 S 152 3, 186 18 S 252 29, 296 9"/></svg></span>`;
  h.setAttribute('aria-label', `${m.text} ${m.hot}`);
  const ws = $$('.mw', h), sq = $('.sq path', h);
  let L = 400; try { L = sq.getTotalLength(); } catch (e) { }
  sq.style.strokeDasharray = L; sq.style.strokeDashoffset = L;
  const upd = () => {
    const H = innerHeight;
    ws.forEach(w => { const top = w.getBoundingClientRect().top; const p = RM ? 1 : clamp((H * .92 - top) / (H * .42), 0, 1); w.style.opacity = (.1 + .9 * p).toFixed(3); w.style.filter = p > .99 ? 'none' : `blur(${((1 - p) * 10).toFixed(1)}px)`; w.style.transform = `translateY(${((1 - p) * 26).toFixed(1)}px)`; });
    const ht = $('.hot', h).getBoundingClientRect().top, hp = RM ? 1 : clamp((H * .7 - ht) / (H * .3), 0, 1);
    sq.style.strokeDashoffset = (L * (1 - hp)).toFixed(1);
  };
  addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true }); addEventListener('resize', upd); upd();
  // halftone dots behind the words; they swell under the pointer
  const ht = $('.halftone', sec), s = canvasIn(ht, 'hf'); if (!s.ctx) return;
  let mx = -1e4, my = -1e4;
  sec.addEventListener('pointermove', e => { const r = s.c.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; }, { passive: true });
  sec.addEventListener('pointerleave', () => { mx = my = -1e4; });
  watch(sec);
  loop(sec, t => {
    const { ctx, w, h: hh } = s; ctx.clearRect(0, 0, w, hh);
    const g = w < 600 ? 11 : 15, T = RM ? 0 : t;
    ctx.fillStyle = NY ? '#C8922E' : '#6A994E';
    for (let y = g / 2; y < hh; y += g) for (let x = g / 2; x < w; x += g) {
      // a soft figure on the right, like a halftone print of a performer
      const fx = (x - w * .74) / (w * .2), fy = (y - hh * .42) / (hh * .3);
      const head = Math.exp(-(fx * fx + fy * fy) * 2.2);
      const by = (y - hh * 1.05) / (hh * .5), bx = (x - w * .74) / (w * .34);
      const body = Math.exp(-(bx * bx + by * by) * 1.6);
      let v = Math.max(head, body) * .9 + Math.sin(x * .02 + y * .015 + T * .8) * .06;
      const d = Math.hypot(x - mx, y - my); if (d < 150) v += (1 - d / 150) * .6;
      const r = clamp(v, 0, 1) * g * .48; if (r < .5) continue;
      ctx.globalAlpha = .26 + clamp(v, 0, 1) * .3; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
  });
}

/* ---------- portfolio: an x-ray lens shows the raw plate under the finished shot (metic.studio idea) ---------- */
function xray() {
  if (!matchMedia('(hover:hover)').matches) { const xh = $('.xhint'); if (xh) xh.hidden = true; return; }
  $$('#grid .card').forEach(c => {
    const p = byId(c.dataset.id); if (!p) return;
    const ba = (S.beforeAfter || []).find(b => b.project === p.id && b.beforeImg);
    const raw = ba ? `<div class="pst"><img src="${esc(ba.beforeImg)}" alt="" loading="lazy"></div>` : poster(p, true);
    const x = document.createElement('div'); x.className = 'xr'; x.setAttribute('aria-hidden', 'true');
    x.innerHTML = `${raw}<i class="gr"></i><span class="xl">RAW PLATE</span>`;
    const ring = document.createElement('i'); ring.className = 'ring2'; ring.setAttribute('aria-hidden', 'true');
    c.querySelector('.pst').after(x, ring); delete c.dataset.cur;
    c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); c.style.setProperty('--x', (e.clientX - r.left) + 'px'); c.style.setProperty('--y', (e.clientY - r.top) + 'px'); }, { passive: true });
  });
}

/* ---------- the work: label, giant title and cards rise up out of a blur as you scroll down ---------- */
function workReveal() {
  const sec = $('#portfolio'); if (!sec) return;
  const top = $('.top', sec), ln = $('#port-title .ln');
  if (ln && !ln.querySelector('.rc')) ln.innerHTML = [...ln.textContent].map((ch, i) => ch === ' ' ? ' ' : `<span class="rc" style="--i:${i}">${esc(ch)}</span>`).join('');
  if (top) [...top.children].forEach((c, i) => { c.classList.add('rv'); c.style.setProperty('--i', i); });
  $$('#grid .card').forEach((c, i) => { c.style.transitionDelay = `${(i % 3) * 110 + Math.floor((i % 6) / 3) * 60}ms`; });
  revealOnPass([top, $('#port-title')].filter(Boolean), 'up', .88);
  if (typeof fitAll === 'function') fitAll();
}

/* ---------- "The work": rising ink. Letters near the cursor lift off the page with a 3D extrusion and a soft shadow;
   a wave runs through them once they appear, and a click makes the nearest letters pop ---------- */
function risingInk() {
  if (RM) return;
  const t1 = $('#port-title'), t2 = $('#manifesto .mtx');
  if (t1) inkOn(t1, h => h.classList.contains('up'));
  if (t2) inkOn(t2, h => { const r = h.getBoundingClientRect(); return r.top < innerHeight * .45; });
}
function inkOn(h, ready) {
  const L = $$('.rc', h); if (!L.length) return;
  const n = L.length, cur = new Float32Array(n), pop = new Float32Array(n);
  const ex = L.map(l => { const c = getComputedStyle(l).color; return /\(\s*(\d+)/.exec(c) && +/\(\s*(\d+)/.exec(c)[1] > 120 ? (NY ? ['#C8922E', '#5E3F0C'] : ['#8e3436', '#4a1617']) : NY ? ['#C8922E', '#5E3F0C'] : ['#2f5a40', '#0e1712']; });
  let mx = null, my = null, wave = -1, raf = 0, near = false;
  const cx = () => L.map(l => { const r = l.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: Math.max(r.width, r.height * .38), hh: r.height }; });
  let C = cx();
  const paint = i => {
    const v = Math.min(cur[i] + pop[i], 1.6), el = L[i];
    if (v < .004) { el.style.transform = ''; el.style.textShadow = ''; return; }
    const d = v * .075, steps = 7, sh = [];
    for (let k = 1; k <= steps; k++) sh.push(`0 ${(d * k / steps).toFixed(4)}em 0 ${ex[i][0]}`);
    sh.push(`0 ${(d + .01).toFixed(4)}em 0 ${ex[i][1]}`, `0 ${(d * 2.6).toFixed(3)}em ${(d * 3.2).toFixed(3)}em rgba(14,23,18,${(.32 * Math.min(v, 1)).toFixed(3)})`);
    el.style.transform = `translateY(${(-d).toFixed(4)}em) scale(${(1 + pop[i] * .06).toFixed(4)})`;
    el.style.textShadow = sh.join(',');
  };
  const tick = () => {
    raf = 0; let busy = false;
    const now = performance.now();
    let wx = null;
    if (wave >= 0) { const k = (now - wave) / 1900; if (k > 1) wave = -1; else { const xs = C.map(c => c.x), a = Math.min(...xs) - 200, b = Math.max(...xs) + 200; wx = a + (b - a) * k; busy = true; } }
    for (let i = 0; i < n; i++) {
      const sx = C[i].w * 1.15, sy = C[i].hh * .75;
      let tg = 0;
      if (near && mx !== null) tg = Math.exp(-(((mx - C[i].x) / sx) ** 2) - (((my - C[i].y) / sy) ** 2));
      if (wx !== null) tg = Math.max(tg, .9 * Math.exp(-(((wx - C[i].x) / sx) ** 2)));
      cur[i] += (tg - cur[i]) * .14;
      pop[i] *= .9;
      if (Math.abs(tg - cur[i]) > .002 || pop[i] > .003 || cur[i] > .004) busy = true;
      paint(i);
    }
    if (busy || near) raf = requestAnimationFrame(tick);
  };
  const go = () => { if (!raf) raf = requestAnimationFrame(tick); };
  const zone = () => { const r = h.getBoundingClientRect(), m = Math.min(r.height * .3, 160); return { l: r.left - 40, r: r.right + 40, t: r.top - m, b: r.bottom + m }; };
  addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    const z = zone(), was = near;
    near = e.clientX > z.l && e.clientX < z.r && e.clientY > z.t && e.clientY < z.b;
    if (near) { mx = e.clientX; my = e.clientY; if (!was) C = cx(); }
    if (near || was) go();
  }, { passive: true });
  h.addEventListener('pointerdown', e => {
    C = cx();
    L.forEach((l, i) => { const f = Math.exp(-(((e.clientX - C[i].x) / (C[i].w * .9)) ** 2) - (((e.clientY - C[i].y) / (C[i].hh * .8)) ** 2)); pop[i] = Math.min(pop[i] + f * 1.1, 1.4); });
    go();
  });
  addEventListener('resize', () => { C = cx(); }, { passive: true });
  // intro wave once it is on screen
  let done = false;
  const start = () => { if (done || !ready(h)) return; done = true; setTimeout(() => { C = cx(); wave = performance.now(); go(); }, 1200); };
  addEventListener('scroll', () => { if (near) { near = false; go(); } start(); }, { passive: true });
  new MutationObserver(start).observe(h, { attributes: true, attributeFilter: ['class'] });
  start();
}

/* reveal each element once its top comes above `line` (share of the viewport height).
   Anything already scrolled past counts too, so a jump (nav link, #hash, fast fling)
   that skips over an element never leaves it hidden. */
function revealOnPass(els, cls, line) {
  let left = [...els];
  const check = () => {
    if (!left.length) return;
    const y = innerHeight * line;
    left = left.filter(el => { if (el.getBoundingClientRect().top < y) { el.classList.add(cls); return false; } return true; });
    if (!left.length) { removeEventListener('scroll', onScroll); removeEventListener('resize', check); }
  };
  let raf = 0; const onScroll = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; check(); }); };
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', check); check();
}

/* ---------- start ---------- */
const run = (name, fn) => { try { fn(); } catch (e) { console.error('[' + name + ']', e); } };
run('boot', boot); run('grid', grid); run('workReveal', workReveal); run('risingInk', risingInk); run('index', indexView); run('clock', clock); run('services', services); run('sidx', sectionIndex);run('nav', nav); run('intro', intro); run('instagram', instagram); run('manifesto', manifesto); run('ruler', ruler); run('split', splitHeads);
run('pricing', pricing); run('about', about);
run('footer', footer); run('project', projectDialog); run('fit', fits); run('roll', rollText); run('cursor', cursor);

/* ---------- New Year garland: 2027 in the middle, with glasses, clocks near midnight, mirror balls and stars swinging from the string ---------- */
function garland(cls) {
  const ART = {
    glass: '<path d="M7.6 2h8.8l-.9 9.2a3.5 3.5 0 0 1-7 0z" fill="#FFF6DC" stroke="#8F5F12"/><path d="M8 6.2h8l-.5 5a3.5 3.5 0 0 1-7 0z" fill="#E3B95B"/><path d="M12 14.8V21M8.6 21.6h6.8" stroke="#8F5F12" fill="none"/><circle cx="10.8" cy="9.6" r=".7" fill="#fff"/><circle cx="13" cy="8" r=".7" fill="#fff"/><circle cx="12.4" cy="11.4" r=".6" fill="#fff"/>',
    clock: '<circle cx="12" cy="12" r="9.4" fill="#FFF6DC" stroke="#C8922E" stroke-width="2.4"/><path d="M12 12V5.4M12 12L9.5 7.4" stroke="#141B42" stroke-width="1.9" fill="none"/><circle cx="12" cy="12" r="1.3" fill="#141B42"/>',
    ball: '<circle cx="12" cy="12" r="9.6" fill="#AEBBFF" stroke="#5666B8"/><path d="M3.2 8.4h17.6M2.4 12h19.2M3.2 15.6h17.6M12 2.4v19.2M12 2.4c-6 5-6 14.200 0 19.200M12 2.400c6 5 6 14.200 0 19.200" stroke="#5666B8" stroke-width=".8" fill="none"/><path d="M7.600 8.400h2.500V12H7.200zM13.800 12h2.800l-.5 3.600h-2.500z" fill="#fff"/>',
    star: '<path d="M12 1.800l2.900 6.500 7 .7-5.300 4.700 1.600 6.900L12 17l-6.200 3.600 1.600-6.900L2.100 9l7-.7z" fill="#E9C46F" stroke="#A8741D"/>'
  };
  const YEAR = String(new Date().getFullYear() + (new Date().getMonth() === 0 ? 0 : 1)), small = innerWidth < 600, seg = small ? 10 : 20, w = 1000 / seg, mid = seg / 2 - 2;
  const order = small ? ['star', 'glass', 'clock', '', '', '', '', 'ball', 'glass', 'star'] : ['star', 'glass', 'ball', 'clock', 'star', 'glass', 'ball', 'star', '', '', '', '', 'star', 'clock', 'glass', 'star', 'ball', 'clock', 'glass', 'star'];
  let d = 'M0 6'; for (let k = 0; k < seg; k++) d += ` Q${(k + .5) * w} 20 ${(k + 1) * w} 6`;
  const hung = order.map((o, k) => {
    const n = k - mid, y = !o;
    return `<i class="${y ? 'yr' : o}" style="left:${((k + .5) / seg * 100).toFixed(2)}%;--l:${y ? 5 : [6, 13, 8, 11][k % 4]}px;--d:${(-(k * .73) % 3.4).toFixed(2)}s">${y ? `<b>${YEAR[n]}</b>` : `<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round">${ART[o]}</svg>`}</i>`;
  }).join('');
  return `<div class="gar ${cls}" aria-hidden="true"><svg class="str" viewBox="0 0 1000 40" preserveAspectRatio="none"><path d="${d}"/></svg>${hung}</div>`;
}

/* ---------- New Year: a tiny LED sign in the nav, next to the tabs, with the greeting running dot by dot ---------- */
function ledSign() {
  const tabs = $('.nav .tabs'); if (!tabs) return;
  // 5x7 dot letters, one number per row (bits, left to right)
  const F = {
    A: [14, 17, 17, 31, 17, 17, 17], E: [31, 16, 16, 30, 16, 16, 31], H: [17, 17, 17, 31, 17, 17, 17], N: [17, 25, 21, 19, 17, 17, 17], P: [30, 17, 17, 30, 16, 16, 16],
    R: [30, 17, 17, 30, 20, 18, 17], W: [17, 17, 17, 21, 21, 27, 17], Y: [17, 17, 10, 4, 4, 4, 4], '*': [0, 4, 21, 14, 21, 4, 0], ' ': [0, 0, 0, 0, 0, 0, 0],
    0: [14, 17, 19, 21, 25, 17, 14], 1: [4, 12, 4, 4, 4, 4, 14], 2: [14, 17, 1, 6, 8, 16, 31], 3: [30, 1, 1, 14, 1, 1, 30], 4: [2, 6, 10, 18, 31, 2, 2], 5: [31, 16, 30, 1, 1, 17, 14],
    6: [6, 8, 16, 30, 17, 17, 14], 7: [31, 1, 2, 4, 8, 8, 8], 8: [14, 17, 17, 14, 17, 17, 14], 9: [14, 17, 17, 15, 1, 2, 12]
  };
  const now = new Date(), year = String(now.getFullYear() + (now.getMonth() === 0 ? 0 : 1));
  const cols = (t, hot) => [...t].flatMap(ch => { const g = F[ch] || F[' '], w = ch === ' ' ? 3 : 6; return Array.from({ length: w }, (_, x) => ({ b: g.map(r => x < 5 && (r >> (4 - x)) & 1), hot: hot || ch === '*' })); });
  const T = RM ? cols(year, true).slice(0, -1) : [...cols('HAPPY NEW YEAR '), ...cols(year, true), ...cols(' * ')];
  const box = document.createElement('span'); box.className = 'led'; box.setAttribute('role', 'img'); box.setAttribute('aria-label', `Happy New Year ${year}`);
  const c = document.createElement('canvas'); box.append(c); tabs.after(box);
  const ctx = c.getContext('2d'); if (!ctx) return;
  const ROWS = 9; let n = 0, g = 2, last = -1;
  const draw = off => {
    ctx.clearRect(0, 0, c.width, c.height);
    for (let x = 0; x < n; x++) {
      const i = x + off, col = RM ? T[i] : T[((i % T.length) + T.length) % T.length];
      for (let y = 0; y < ROWS; y++) {
        const on = col && y > 0 && y < 8 && col.b[y - 1], X = (x + .5) * g, Y = (y + .5) * g;
        if (on) { ctx.fillStyle = col.hot ? '#FFF1C944' : '#FFB02E44'; ctx.beginPath(); ctx.arc(X, Y, g * .78, 0, 7); ctx.fill(); }
        ctx.fillStyle = on ? (col.hot ? '#FFF6DC' : '#FFB93F') : '#ffffff17'; ctx.beginPath(); ctx.arc(X, Y, g * .4, 0, 7); ctx.fill();
      }
    }
  };
  const start = () => RM ? -Math.floor((n - T.length) / 2) : 0;
  onResize(box, () => { const d = Math.min(devicePixelRatio || 1, 3), h = box.clientHeight, w = box.clientWidth; if (!w) return; c.width = w * d; c.height = h * d; g = c.height / ROWS; n = Math.floor(c.width / g); last = -1; draw(start()); });
  if (RM) return;
  watch(box);
  loop(box, t => { const o = Math.floor(t * 17); if (o !== last) { last = o; draw(o); } });
}

/* ---------- the era's decorations: string lights, light snow (or confetti) over the page, holiday line ---------- */
function xmas() {
  const COLS = NY ? ['#E3B95B', '#FFF1C9', '#F0CE83', '#C8922E', '#AEBBFF'] : ['#BC4749', '#F2C14E', '#A7C957', '#F2E8CF', '#4FA3D9'];
  const lights = (cls = '') => {
    if (NY) return garland(cls);
    const seg = 20, w = 1000 / seg; let d = 'M0 6';
    for (let k = 0; k < seg; k++) d += ` Q${(k + .5) * w} 28 ${(k + 1) * w} 6`;
    const bulbs = Array.from({ length: seg }, (_, k) => `<i style="left:${((k + .5) / seg * 100).toFixed(2)}%;--c:${COLS[k % COLS.length]};--d:${(-(k * 0.37) % 2.4).toFixed(2)}s"></i>`).join('');
    return `<div class="lights ${cls}" aria-hidden="true"><svg viewBox="0 0 1000 40" preserveAspectRatio="none"><path d="${d}"/></svg>${bulbs}</div>`;
  };
  const pr = $('#pricing'), ft = $('.foot');
  const nv = $('.nav'); if (nv) nv.insertAdjacentHTML('beforeend', lights('on-nav'));
  if (ft && !NY) ft.insertAdjacentHTML('afterbegin', lights('on-dark'));
  const yr = $('#year'); if (yr && yr.parentNode) yr.parentNode.insertAdjacentHTML('beforeend', ` <span class="hol">· ${NY ? 'Happy New Year' : 'Merry Christmas & happy holidays'}</span>`);
  // a light snowfall over the whole page (off with reduced motion)
  if (RM) return;
  const cv = document.createElement('canvas'); cv.className = 'xsnow'; cv.setAttribute('aria-hidden', 'true'); document.body.appendChild(cv);
  const ctx = cv.getContext('2d'); let W = 0, H = 0, flakes = [];
  const size = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; const n = (W < 600 ? 34 : 70) * (NY ? .55 : 1) | 0; flakes = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, r: .8 + Math.random() * 2.4, v: 18 + Math.random() * 38, s: Math.random() * 6, a: .35 + Math.random() * .5 })); };
  size(); addEventListener('resize', size);
  let last = performance.now();
  const f = t => {
    const dt = Math.min(.05, (t - last) / 1000); last = t;
    if (!document.hidden) {
      ctx.clearRect(0, 0, W, H);
      for (const p of flakes) {
        p.y += p.v * dt; p.x += Math.sin(t / 1600 + p.s) * 12 * dt;
        if (p.y > H + 6) { p.y = -6; p.x = Math.random() * W; }
        if (NY) { paper(ctx, p.x, p.y, p.r * .8 + .6, t / 700 + p.s, p.s + t / 2600, GOLD[Math.floor(p.s * 9) % 3], p.a); continue; }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7);
        ctx.fillStyle = `rgba(255,255,255,${p.a})`; ctx.fill();
        ctx.lineWidth = .7; ctx.strokeStyle = `rgba(56,102,65,${p.a * .35})`; ctx.stroke();
      }
    }
    requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
}
run('xmas', xmas); if (NY) { run('countdown', countdown); run('led', ledSign); }
})();
