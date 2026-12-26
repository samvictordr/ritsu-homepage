import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import qrcode from 'qrcode-generator';
import { PALETTES, applyPalette, ME, buildSampleHistory, fmt, starColor, starText } from './data.js';
import { icon } from './ports.js';
import {
  SAMPLE, METRICS, statSmall, trendSmall, overviewMedium, topPlayMedium, dashboardLarge, lockRect, lockInline, levelCircular,
} from './widgets.js';

gsap.registerPlugin(ScrollTrigger);

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const html = (s) => { const t = document.createElement('template'); t.innerHTML = s.trim(); return t.content.firstElementChild; };
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const EMPH = 'expo.out';
if (reduce) document.documentElement.classList.add('rm');

// ── phone sizing: the tour phone is a 414 x 868 frame scaled by --ps ──
function sizePhones() {
  const vw = innerWidth, vh = innerHeight;
  const mobile = vw <= 820;
  // phones: a big device that may run off the bottom edge, captions sit over a fade.
  // sized from the real visible height and the measured captions, so on any
  // screen at least ~62% of the phone shows between the nav and the captions
  let story;
  if (mobile) {
    const caps = $('[data-chapters]').offsetHeight || 190;
    const room = Math.max(vh - 60 - caps - 28, 160);
    story = Math.max(0.36, Math.min((vw * 0.8) / 414, room / (868 * 0.62)));
  } else story = Math.min((vh * 0.84) / 868, (vw * 0.3) / 414, 1);
  $('[data-phone]').style.setProperty('--ps', story);
  return { story, mobile, vw, vh };
}
let S = sizePhones();

// ── nav ──────────────────────────────────────────────────────────────
function nav() {
  const el = $('[data-nav]');
  // hides on the way down, comes back only after a deliberate scroll up,
  // so trackpad jitter and slow scrolling never flicker it
  let last = scrollY, up = 0;
  addEventListener('scroll', () => {
    const y = scrollY, d = y - last;
    last = y;
    el.classList.toggle('is-solid', y > 40);
    if (y < 120) { el.classList.remove('is-hidden'); up = 0; return; }
    if (d > 0) { up = 0; el.classList.add('is-hidden'); }
    else if (d < 0 && (up -= d) > 48) el.classList.remove('is-hidden');
  }, { passive: true });
  for (const a of $$('.nav__links a')) {
    const sec = $(a.getAttribute('href'));
    ScrollTrigger.create({ trigger: sec, start: 'top 50%', end: 'bottom 50%', onToggle: (s) => a.classList.toggle('is-on', s.isActive) });
  }
}

// the profile in the 3.2.3 captures, shaped as a widget Snapshot (hero only)
const MINE = {
  username: ME.username, mode: 'osu', pp: ME.pp, globalRank: ME.globalRank, countryRank: ME.countryRank, countryCode: ME.country,
  accuracy: ME.accuracy, playcount: ME.playcount, playTime: `${ME.playTime[0]}h ${ME.playTime[1]}m`, level: ME.level + ME.levelProgress, ppDelta: 0, rankDelta: 0,
  rankHistory: ME.rankHistory, topPlays: [], stamp: ME.stamp,
};

// ══ HERO + TOUR ═══════════════════════════════════════════════════════
function story() {
  const stage = $('.story__stage');
  const wrap = $('[data-phone-wrap]');
  const phone = $('[data-phone]');
  const word = $('.hero__letters');
  word.innerHTML = [...word.textContent].map((c) => `<span class="ch">${c}</span>`).join('');
  const chars = $$('.ch', word);
  const meta = $$('[data-hero-meta]');
  const hit = $('[data-hit]');

  // floating widgets around the hero phone, in the app's own styles
  const fa = $('[data-float="a"]'), fb = $('[data-float="b"]');
  const wa = html(trendSmall(MINE)); wa.classList.add('look-theme'); fa.append(wa);
  const wb = html(overviewMedium(MINE)); wb.classList.add('look-midnight'); fb.append(wb);

  if (reduce) {
    gsap.set(wrap, { y: S.mobile ? innerHeight * 0.35 : innerHeight * 0.36, rotationX: 10, scale: 0.94 });
    gsap.set($$('.scr:not(.scr--home)', phone), { autoAlpha: 0 });
    return reduceStory();
  }

  const scr = (k) => $(`[data-scr="${k}"]`);
  const chapters = $$('[data-ch]');
  const rail = $$('.chapters__rail span');
  const art = $('[data-art]'), grade = $('[data-grade]');
  const sheet = $('[data-sheet]');
  // hero geometry: phone sits low and tilted, the wordmark above it
  // on phones the hero phone tucks just under the wordmark; in the tour it sits
  // under the nav and the captions take the bottom of the screen
  const heroScale = () => (S.mobile ? 1 : 0.94);
  const heroTilt = () => (S.mobile ? 6 : 14);
  const heroY = () => {
    const H = 868 * S.story;
    const top = S.mobile ? $('.hero__word').getBoundingClientRect().bottom + 12 : innerHeight * 0.36;
    return top + H / 2 - innerHeight / 2;
  };
  const tourY = () => (S.mobile ? 60 + (868 * S.story) / 2 - innerHeight / 2 : 0);
  const tourX = () => (S.mobile ? 0 : innerWidth * 0.12);

  // stacking: later screens on top
  ['home', 'stats', 'insights', 'maps', 'beatmap', 'score'].forEach((k, i) => gsap.set(scr(k), { zIndex: i + 1 }));
  gsap.set([scr('stats'), scr('insights'), scr('maps'), scr('beatmap'), scr('score')], { autoAlpha: 0 });

  // ── intro: an approach circle closes on the 律, then the launch ──────
  const floats = [fa, fb];
  const floatPos = () => {
    const pw = 414 * S.story * 0.94;
    const top = heroY() + innerHeight / 2 - (868 * S.story * 0.94) / 2 - innerHeight / 2;
    return S.mobile
      ? [{ x: -pw / 2 - 58, y: top + 70, rotation: -8, scale: 0.6 }, { x: pw / 2, y: top, rotation: 6, scale: 0.5 }]
      : [{ x: -pw / 2 - 120, y: top + 60, rotation: -7, scale: 0.95 }, { x: pw / 2 - 110, y: top + 330, rotation: 5, scale: 0.92 }];
  };

  const intro = gsap.timeline({ paused: true, defaults: { ease: EMPH } });
  const startScrolled = scrollY > 40;
  intro
    .set(hit, { autoAlpha: 1 })
    .fromTo('.hero__approach', { scale: 3.4, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.95, ease: 'none' })
    .fromTo('.hero__circle', { scale: 0.6, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.4, ease: 'back.out(2)' }, 0.1)
    .addLabel('hit', 0.95)
    .to('.hero__approach', { autoAlpha: 0, duration: 0.12, ease: 'none' }, 'hit')
    .to('.hero__circle', { scale: 1.5, autoAlpha: 0, duration: 0.42, ease: 'power2.out' }, 'hit')
    .fromTo('.hero__judge', { autoAlpha: 0, y: 6, scale: 0.8 }, { autoAlpha: 1, y: -18, scale: 1, duration: 0.3, ease: 'back.out(3)' }, 'hit')
    .to('.hero__judge', { autoAlpha: 0, y: -40, duration: 0.5, ease: 'power1.in' }, 'hit+=0.45')
    .fromTo(chars, { yPercent: 118, fontStretch: '62%', autoAlpha: 0 }, { yPercent: 0, fontStretch: '125%', autoAlpha: 1, duration: 1.25, stagger: 0.055 }, 'hit+=0.08')
    .fromTo(wrap, { y: () => heroY() + innerHeight * 0.5, rotationX: 38, scale: 0.86 }, { y: heroY, rotationX: heroTilt, scale: heroScale, duration: 1.6 }, 'hit+=0.25')
    .fromTo(floats, { autoAlpha: 0, x: 0, y: () => S.vh * 0.5, rotation: 0, scale: 0.4 }, { autoAlpha: () => (S.mobile ? 0 : 1), x: (i) => floatPos()[i].x, y: (i) => floatPos()[i].y, rotation: (i) => floatPos()[i].rotation, scale: (i) => floatPos()[i].scale, duration: 1.5, stagger: 0.12 }, 'hit+=0.55')
    .fromTo(meta, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08 }, 'hit+=0.7')
    .set(hit, { autoAlpha: 0 });
  if (S.mobile) intro.set(floats, { autoAlpha: 0 });

  // pointer parallax on the hero layers, only until the visitor scrolls
  const px = { x: 0, y: 0 };
  const qa = [gsap.quickTo(fa, 'xPercent', { duration: 1.2, ease: 'power3' }), gsap.quickTo(fa, 'yPercent', { duration: 1.2, ease: 'power3' })];
  const qb = [gsap.quickTo(fb, 'xPercent', { duration: 1.4, ease: 'power3' }), gsap.quickTo(fb, 'yPercent', { duration: 1.4, ease: 'power3' })];
  addEventListener('pointermove', (e) => {
    if (scrollY > innerHeight * 0.3 || e.pointerType !== 'mouse') return;
    px.x = e.clientX / innerWidth - 0.5; px.y = e.clientY / innerHeight - 0.5;
    qa[0](px.x * -6); qa[1](px.y * -6); qb[0](px.x * 5); qb[1](px.y * 5);
  }, { passive: true });

  // ── the scroll story ─────────────────────────────────────────────────
  function build() {
    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut', duration: 1 } });

    // hero out, phone up and flat
    tl.addLabel('start', 0)
      .fromTo(chars, { yPercent: 0, autoAlpha: 1 }, { yPercent: -60, autoAlpha: 0, stagger: { each: 0.04, from: 'center' }, duration: 0.9, ease: 'power2.in' }, 0)
      .fromTo(meta, { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -30, duration: 0.5, ease: 'power1.in' }, 0)
      .fromTo(floats, { x: (i) => floatPos()[i].x, y: (i) => floatPos()[i].y, autoAlpha: () => (S.mobile ? 0 : 1) },
        { x: (i) => floatPos()[i].x * 1.9, y: (i) => floatPos()[i].y - S.vh * 0.9, autoAlpha: 0, duration: 1.2, ease: 'power2.in' }, 0)
      .fromTo(wrap, { y: heroY, x: 0, rotationX: heroTilt, scale: heroScale }, { y: tourY, x: tourX, rotationX: 0, scale: 1, duration: 1.4 }, 0.1)
      .fromTo('[data-chapters]', { opacity: 0 }, { opacity: 1, duration: 0.3 }, 1.1);

    const chapterIn = (i, at) => {
      // opacity only: hidden chapters stay readable to screen readers
      tl.fromTo(chapters[i], { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, at);
      if (i) tl.to(chapters[i - 1], { opacity: 0, y: -40, duration: 0.4, ease: 'power2.in' }, at - 0.35);
    };
    const railFill = (i, a, b) => tl.fromTo(rail[i], { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: b - a }, a);

    // 01 Home
    chapterIn(0, 1.2); railFill(0, 1.2, 3.6);
    // 02 Stats history: push transition, then the screen scrolls on to the insights
    tl.set(scr('stats'), { autoAlpha: 1 }, 3.7)
      .fromTo(scr('stats'), { xPercent: 100 }, { xPercent: 0, duration: 0.6, ease: 'power3.inOut' }, 3.7)
      .fromTo(scr('home'), { xPercent: 0, filter: 'brightness(1)' }, { xPercent: -30, filter: 'brightness(.5)', duration: 0.6, ease: 'power3.inOut' }, 3.7);
    chapterIn(1, 3.9); railFill(1, 3.9, 6.3);
    // insights get the second half of the chapter, not the last frames of it
    tl.set(scr('insights'), { autoAlpha: 1 }, 4.9)
      .fromTo(scr('insights'), { yPercent: 100 }, { yPercent: 0, duration: 0.6, ease: 'power2.inOut' }, 4.9)
      .to(scr('stats'), { yPercent: -40, duration: 0.6, ease: 'power2.inOut' }, 4.9);

    // 03 Maps: tab switch, then the Memento page pushes and its art floods the stage
    tl.set(scr('maps'), { autoAlpha: 1 }, 6.55)
      .fromTo(scr('maps'), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: 'none' }, 6.55)
      .set([scr('home'), scr('stats'), scr('insights')], { autoAlpha: 0 }, 6.85);
    chapterIn(2, 6.6); railFill(2, 6.6, 9.0);
    tl.set(scr('beatmap'), { autoAlpha: 1 }, 7.7)
      .fromTo(scr('beatmap'), { xPercent: 100 }, { xPercent: 0, duration: 0.6, ease: 'power3.inOut' }, 7.7)
      .fromTo(scr('maps'), { xPercent: 0, filter: 'brightness(1)' }, { xPercent: -30, filter: 'brightness(.5)', duration: 0.6, ease: 'power3.inOut' }, 7.7)
      .fromTo(art, { autoAlpha: 0, scale: 1.25 }, { autoAlpha: 1, scale: 1, duration: 1.0, ease: 'power2.out' }, 7.9)
      .to(art, { autoAlpha: 0, duration: 0.6 }, 8.9);

    // 04 Plays: the score sheet slides up, the grade lands behind the phone
    tl.set(scr('score'), { autoAlpha: 1 }, 9.1)
      .fromTo(scr('score'), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: 'none' }, 9.1)
      .fromTo(sheet, { yPercent: 100 }, { yPercent: 0, duration: 0.7, ease: 'power3.out' }, 9.3);
    chapterIn(3, 9.2); railFill(3, 9.2, 11.4);
    tl.fromTo(grade, { autoAlpha: 0, yPercent: -40, scale: 1.25 }, { autoAlpha: S.mobile ? 0.22 : 1, yPercent: -50, scale: 1, duration: 0.9, ease: 'power3.out' }, 9.5)
      .to({}, { duration: 0.8 }, 11)
      // outro
      .to(grade, { autoAlpha: 0, duration: 0.5 }, 11.3)
      .to(chapters[3], { opacity: 0, y: -30, duration: 0.4 }, 11.4)
      .to('[data-chapters]', { opacity: 0, duration: 0.3 }, 11.6)
      .to(wrap, { y: () => -innerHeight * 0.18, scale: 0.86, autoAlpha: 0, duration: 0.8, ease: 'power2.in' }, 11.5);
    return tl;
  }

  let st;
  const mm = gsap.matchMedia();
  function arm() {
    mm.add({ desk: '(min-width: 821px)', mob: '(max-width: 820px)' }, () => {
      S = sizePhones();
      const tl = build();
      st = ScrollTrigger.create({ trigger: '[data-story]', start: 'top top', end: 'bottom bottom', scrub: 0.8, animation: tl, invalidateOnRefresh: true });
      return () => { st.kill(); };
    });
  }

  if (startScrolled) {
    intro.progress(1);
    arm();
  } else {
    // the first frame is the black screen with the approach circle about to land
    gsap.set([...chars, ...meta, ...floats], { autoAlpha: 0 });
    gsap.set(wrap, { y: () => heroY() + innerHeight, rotationX: 38 });
    document.fonts.ready.then(() => {
      intro.play();
      const skip = () => { if (intro.progress() < 1) intro.progress(1); };
      addEventListener('wheel', skip, { once: true, passive: true });
      addEventListener('touchmove', skip, { once: true, passive: true });
      addEventListener('keydown', skip, { once: true });
      intro.eventCallback('onComplete', arm);
    });
  }
}

function reduceStory() {
  // same story, laid out: wordmark and phone, then each chapter with its screen
  // whole paths, so the build can version each one
  const shots = ['/img/screen-home-780.webp', '/img/screen-stats-780.webp', '/img/screen-beatmap-780.webp', '/img/screen-score-780.webp'];
  for (const [i, art] of $$('[data-ch]').entries()) {
    const src = shots[i];
    art.append(html(`<img class="chapter__shot" src="${src}" alt="" loading="lazy" width="390" height="844">`));
  }
}

function resample(a, n) {
  return Array.from({ length: n }, (_, i) => a[Math.round((i * (a.length - 1)) / (n - 1))]);
}

// ══ WIDGET WALL ═══════════════════════════════════════════════════════
function wall() {
  const plane = $('[data-plane]');
  const looks = ['theme', 'midnight', 'paper'];
  // the Home Screen widgets the app ships (Widgets.swift), each in its real size
  const kinds = [
    (s) => trendSmall(s), (s) => overviewMedium(s), (s, i) => statSmall(s, METRICS[i % 6][0]),
    (s) => topPlayMedium(s), (s, i) => statSmall(s, METRICS[(i + 3) % 6][0]),
  ];
  // phones with few cores get a lighter wall: fewer widgets in the 3D plane
  const lite = S.mobile && (navigator.hardwareConcurrency || 8) <= 4;
  const ROWS = S.mobile ? 5 : 6, PER = lite ? 6 : S.mobile ? 8 : 11;
  let n = 0;
  for (let r = 0; r < ROWS; r++) {
    const row = document.createElement('div');
    row.className = 'wall__row';
    for (let k = 0; k < PER; k++, n++) {
      const el = html(kinds[(k + r * 2) % kinds.length](SAMPLE, n));
      applyPalette(el, PALETTES[(n * 4 + r) % PALETTES.length]);
      if (el.classList.contains('w') && !el.classList.contains('w--top')) el.classList.add('look-' + looks[(n + r) % 3]);
      row.append(el);
    }
    plane.append(row);
  }
  const rows = $$('.wall__row', plane);
  if (reduce) { gsap.set(plane, { xPercent: -50, yPercent: -50, rotationX: 40, rotationZ: -16, scale: S.mobile ? 0.6 : 0.9 }); return; }

  const mm = gsap.matchMedia();
  mm.add({ d: '(min-width: 821px)', m: '(max-width: 820px)' }, (ctx) => {
    const k = ctx.conditions.m ? 0.62 : 1;
    const tl = gsap.timeline({ defaults: { ease: 'none' } });
    tl.fromTo(plane, { xPercent: -50, yPercent: -50, rotationX: 58, rotationZ: -26, scale: 0.86 * k, z: -120 },
      { rotationX: 30, rotationZ: -12, scale: 1.06 * k, z: 0, duration: 1 }, 0)
      .fromTo(rows, { x: (i) => (i % 2 ? 1 : -1) * 260 * k }, { x: (i) => (i % 2 ? -1 : 1) * 260 * k, duration: 1 }, 0)
      .fromTo('.wall__head', { y: 40 }, { y: -40, duration: 1 }, 0);
    const st = ScrollTrigger.create({ trigger: '[data-wall]', start: 'top bottom', end: 'bottom top', scrub: 0.6, animation: tl });
    return () => st.kill();
  });
  gsap.from('[data-wall-title]', { yPercent: 30, autoAlpha: 0, duration: 1.2, ease: EMPH, scrollTrigger: { trigger: '[data-wall]', start: 'top 60%', once: true } });
}

// ══ WIDGET STUDIO ═════════════════════════════════════════════════════
function studio() {
  const piece = $('[data-piece]'), stage = $('[data-stage]'), cap = $('[data-cap]');
  const state = { widget: 'dashboard', style: 'theme', metric: 'globalRank', pal: 0 };
  const CAPS = { // configurationDisplayName + description in Widgets.swift
    dashboard: 'Dashboard · your stats, rank trend and top three plays.',
    overview: 'Overview · pp, global and country rank, accuracy, and your rank trend.',
    topplay: 'Top play · your best play, on its map’s cover.',
    trend: 'Rank trend · your global rank and how it has moved over 30 days.',
    stat: 'Stat · one stat of your choice, on the Home Screen or the Lock Screen.',
    level: 'Level · your level, and how close you are to the next one.',
  };
  const NOTES = {
    theme: 'Theme follows your ritsu! colours.',
    midnight: 'near-black and greys, same look whatever your app theme is. good for dark Home Screens.',
    paper: 'warm off-white with dark text, for light Home Screens.',
    topplay: 'Top play doesn’t have a style setting. it always uses your theme, with the map’s cover behind it (shown here without the cover).',
    level: 'Lock Screen widgets take the system’s tint.',
  };
  const label = '<p class="studio__label">ritsu!</p>';
  const build = () => {
    const s = SAMPLE;
    switch (state.widget) {
      case 'overview': return `<div>${overviewMedium(s)}${label}</div>`;
      case 'topplay': return `<div>${topPlayMedium(s)}${label}</div>`;
      case 'trend': return `<div>${trendSmall(s)}${label}</div>`;
      // phones stack the Home Screen and Lock Screen versions, the stage is narrow
      case 'stat': return `<div style="display:flex;gap:${S.mobile ? 18 : 28}px;align-items:center;flex-direction:${S.mobile ? 'column' : 'row'}"><div>${statSmall(s, state.metric)}${label}</div><div class="studio__lock">${lockRect(s, state.metric)}${lockInline(s, state.metric)}</div></div>`;
      case 'level': return `<div class="studio__lock" style="padding:22px">${levelCircular(s)}</div>`;
      default: return `<div>${dashboardLarge(s)}${label}</div>`;
    }
  };
  const restyle = () => {
    applyPalette(piece, PALETTES[state.pal]);
    for (const w of $$('.w:not(.w--top)', piece)) {
      w.classList.remove('look-theme', 'look-midnight', 'look-paper');
      w.classList.add('look-' + state.style);
    }
  };
  const fit = () => {
    const inner = piece.firstElementChild;
    if (!inner) return;
    const bw = stage.clientWidth * (S.mobile ? 0.9 : 0.84), bh = stage.clientHeight * (S.mobile ? 0.84 : 0.72);
    const k = Math.min(bw / inner.offsetWidth, bh / inner.offsetHeight, state.widget === 'level' ? 3.2 : 2.2);
    gsap.set(piece, { scale: k });
    return k;
  };
  let first = true;
  const swap = () => {
    const go = () => {
      piece.innerHTML = build(); restyle(); fitNumbers(piece);
      const k = fit();
      cap.textContent = CAPS[state.widget];
      if (!first && !reduce) gsap.fromTo(piece, { autoAlpha: 0, y: 18, scale: k * 1.05 }, { autoAlpha: 1, y: 0, scale: k, duration: 0.7, ease: EMPH });
      first = false;
    };
    if (first || reduce) go();
    else gsap.to(piece, { autoAlpha: 0, y: -10, duration: 0.18, ease: 'power2.in', onComplete: go });
  };
  const note = $('[data-style-note]');
  const syncOpts = () => {
    const fixed = state.widget === 'topplay' || state.widget === 'level';
    $$('[data-opt="style"] button, [data-opt="pal"] button').forEach((b) => (b.disabled = fixed));
    note.textContent = fixed ? NOTES[state.widget] : NOTES[state.style];
    $('[data-opt-wrap="metric"]').hidden = state.widget !== 'stat';
    $('[data-pals]').hidden = state.style !== 'theme' || fixed;
  };
  // theme dots under the style row: Theme reads the app palette
  const pals = html(`<div class="pals" role="radiogroup" aria-label="App theme" data-opt="pal" data-pals>${PALETTES.map((p, i) => `<button type="button" role="radio" aria-checked="${i === 0}" aria-label="${p.name}" data-v="${i}"><i style="background:${p.violet};box-shadow:inset 0 0 0 4px ${p.canvas}"></i></button>`).join('')}</div>`);
  $('[data-opt="style"]').after(pals);
  for (const group of $$('[data-opt]')) {
    const key = group.dataset.opt, btns = $$('button', group);
    btns.forEach((b, i) => {
      b.tabIndex = b.getAttribute('aria-checked') === 'true' ? 0 : -1;
      const pick = () => {
        btns.forEach((x) => { x.setAttribute('aria-checked', String(x === b)); x.tabIndex = x === b ? 0 : -1; });
        state[key] = key === 'pal' ? +b.dataset.v : b.dataset.v;
        syncOpts();
        if (key === 'widget' || key === 'metric') swap(); else restyle();
      };
      b.addEventListener('click', pick);
      b.addEventListener('keydown', (e) => {
        const d = ['ArrowRight', 'ArrowDown'].includes(e.key) ? 1 : ['ArrowLeft', 'ArrowUp'].includes(e.key) ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        const nb = btns[(i + d + btns.length) % btns.length]; nb.focus(); nb.click();
      });
    });
  }
  syncOpts(); swap();
  new ResizeObserver(() => fit()).observe(stage);
  if (!reduce) gsap.from('.studio__controls .opt', { y: 30, autoAlpha: 0, duration: 0.9, stagger: 0.08, ease: EMPH, scrollTrigger: { trigger: '[data-studio]', start: 'top 70%', once: true } });
}

/** GlassSegmented: radios with the lit pill that slides. */
function styleSeg(seg, onPick, attr = 'aria-checked') {
  const pill = $('.seg__pill', seg);
  const btns = $$('button', seg);
  const place = (b, animate = true) => {
    if (!b) { pill.style.opacity = 0; return; }
    if (!animate) pill.style.transition = 'none';
    pill.style.opacity = 1;
    pill.style.width = b.offsetWidth + 'px';
    pill.style.transform = `translateX(${b.offsetLeft}px)`;
    if (!animate) requestAnimationFrame(() => (pill.style.transition = ''));
  };
  const pick = (b, focus) => {
    for (const x of btns) { x.setAttribute(attr, String(x === b)); x.tabIndex = x === b ? 0 : -1; }
    place(b);
    if (focus) b.focus();
    onPick(b.dataset.style ?? b.dataset.r, b);
  };
  btns.forEach((b, i) => {
    b.addEventListener('click', () => pick(b));
    b.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      pick(btns[(i + d + btns.length) % btns.length], true);
    });
  });
  const cur = btns.find((b) => b.getAttribute(attr) === 'true');
  btns.forEach((b) => (b.tabIndex = !cur ? (b === btns[0] ? 0 : -1) : b === cur ? 0 : -1));
  new ResizeObserver(() => place(btns.find((b) => b.getAttribute(attr) === 'true'), false)).observe(seg);
  return { pick };
}

// ══ CLIMB (stats) ═════════════════════════════════════════════════════
function climb() {
  const hist = buildSampleHistory();
  const N = 160;
  const sec = $('[data-climb]'), box = $('[data-chart]');
  box.innerHTML = `
    <svg viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true">
      <g class="climb__grid">${[0, 1, 2, 3].map((i) => `<line x1="0" x2="1000" y1="${i * 100}" y2="${i * 100}" vector-effect="non-scaling-stroke"/>`).join('')}</g>
      <path class="c-fill" fill="currentColor" fill-opacity=".1"/>
      <path class="c-line" fill="none" stroke="currentColor" stroke-width="3" vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
    <span class="climb__x"></span><span class="climb__dot"></span><div class="climb__ticks"></div>`;
  const svg = $('svg', box), line = $('.c-line', box), fill = $('.c-fill', box);
  const xl = $('.climb__x', box), dot = $('.climb__dot', box), ticks = $('.climb__ticks', box);
  const read = $('[data-read]'), readDate = $('[data-read-date]');
  const st = { days: 0, metric: 'pp', rows: [], pts: [] };
  svg.style.color = 'var(--lime)';

  const val = (r) => (st.metric === 'pp' ? fmt.int(r.pp) + 'pp' : fmt.rank(r.rank));
  function geometry(rows) {
    const inv = st.metric === 'rank';
    const v = rows.map((r) => (inv ? -r.rank : r.pp));
    const lo = Math.min(...v), hi = Math.max(...v);
    const pad = hi - lo < 1e-9 ? Math.abs(lo) * 0.02 + 1 : (hi - lo) * 0.12;
    const pts = v.map((y, i) => [(1000 * i) / (N - 1), 300 - ((y - (lo - pad)) / (hi - lo + pad * 2)) * 300]);
    let d = `M${pts[0][0]},${pts[0][1].toFixed(2)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      const s = 0.125, lo2 = Math.min(p1[1], p2[1]), hi2 = Math.max(p1[1], p2[1]);
      const c1y = Math.min(hi2, Math.max(lo2, p1[1] + (p2[1] - p0[1]) * s)), c2y = Math.min(hi2, Math.max(lo2, p2[1] - (p3[1] - p1[1]) * s));
      d += ` C${(p1[0] + (p2[0] - p0[0]) * s).toFixed(2)},${c1y.toFixed(2)} ${(p2[0] - (p3[0] - p1[0]) * s).toFixed(2)},${c2y.toFixed(2)} ${p2[0].toFixed(2)},${p2[1].toFixed(2)}`;
    }
    return { pts, d, f: `${d} L1000,300 L0,300 Z` };
  }
  function labelTicks(rows) {
    const span = rows.at(-1).t - rows[0].t;
    const opt = span < 40 * 864e5 ? { month: 'short', day: 'numeric', timeZone: 'UTC' } : span < 400 * 864e5 ? { month: 'short', timeZone: 'UTC' } : { month: 'short', year: 'numeric', timeZone: 'UTC' };
    const n = S.mobile ? 3 : 6;
    ticks.innerHTML = Array.from({ length: n }, (_, i) => {
      const f = (i + 0.5) / n, r = rows[Math.round(f * (rows.length - 1))];
      return `<span style="left:${f * 100}%">${new Date(r.t).toLocaleDateString('en-US', opt)}</span>`;
    }).join('');
  }
  function insights(rows) {
    const a = rows[0], b = rows.at(-1), days = Math.max(1, (b.t - a.t) / 864e5);
    const ppv = (b.pp - a.pp) / days, rv = (b.rank - a.rank) / days;
    $('[data-i="ppv"]').textContent = (ppv >= 0 ? '+' : '') + ppv.toFixed(1) + '/day';
    $('[data-i="rv"]').textContent = (rv > 0 ? '+' : '') + Math.round(rv).toLocaleString('en-US') + '/day';
    $('[data-i="peak"]').textContent = fmt.rank(Math.min(...rows.map((r) => r.rank)));
    $('[data-i="chg"]').textContent = st.metric === 'pp' ? `+${fmt.int(b.pp - a.pp)}pp` : `↑ ${fmt.int(a.rank - b.rank)}`;
  }
  function render(animate) {
    const rows = resample(st.days ? hist.slice(-st.days - 1) : hist, N);
    const g = geometry(rows);
    st.rows = rows; st.pts = g.pts;
    if (animate && !reduce) {
      gsap.to(line, { attr: { d: g.d }, duration: 0.8, ease: 'power3.inOut' });
      gsap.to(fill, { attr: { d: g.f }, duration: 0.8, ease: 'power3.inOut' });
      gsap.fromTo([ticks, '[data-ins] dd'], { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.03 });
    } else { line.setAttribute('d', g.d); fill.setAttribute('d', g.f); }
    labelTicks(rows); insights(rows); idle();
  }
  const idle = () => { const r = st.rows.at(-1); read.textContent = val(r); readDate.textContent = fmt.date(r.t); };
  function show(i) {
    const [x, y] = st.pts[i], r = st.rows[i];
    xl.style.opacity = 1; xl.style.left = x / 10 + '%';
    dot.style.opacity = 1; dot.style.left = x / 10 + '%'; dot.style.top = y / 3 + '%';
    read.textContent = val(r); readDate.textContent = fmt.date(r.t);
  }
  const hide = () => { xl.style.opacity = 0; dot.style.opacity = 0; idle(); };
  let idx = N - 1;
  const at = (e) => { const b = box.getBoundingClientRect(); return Math.round(Math.min(1, Math.max(0, (e.clientX - b.left) / b.width)) * (N - 1)); };
  box.addEventListener('pointermove', (e) => show((idx = at(e))));
  box.addEventListener('pointerdown', (e) => show((idx = at(e))));
  box.addEventListener('pointerleave', hide);
  box.addEventListener('blur', hide);
  box.addEventListener('keydown', (e) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault(); idx = Math.min(N - 1, Math.max(0, idx + d * (e.shiftKey ? 10 : 2))); show(idx);
  });

  styleSeg($('[data-range]'), (r) => { st.days = +r; render(true); });
  styleSeg($('[data-metric]'), (m) => {
    st.metric = m; sec.dataset.metricOn = m;
    svg.style.color = m === 'pp' ? 'var(--lime)' : 'var(--lilac)';
    dot.style.boxShadow = `inset 0 0 0 2.5px ${m === 'pp' ? 'var(--lime)' : 'var(--lilac)'}`;
    render(true);
  });
  render(false);
  if (reduce) return;
  // the line draws itself as the section scrolls in
  gsap.fromTo(svg, { clipPath: 'inset(-20px 100% -20px -20px)' }, { clipPath: 'inset(-20px 0% -20px -20px)', ease: 'none', scrollTrigger: { trigger: box, start: 'top 85%', end: 'center 45%', scrub: 0.5 } });
  ScrollTrigger.create({
    trigger: box, start: 'top 85%', once: true,
    onEnter() { const o = { v: hist[0].pp }; gsap.to(o, { v: hist.at(-1).pp, duration: 1.8, ease: 'power2.out', onUpdate: () => { if (st.metric === 'pp' && xl.style.opacity !== '1') read.textContent = fmt.int(o.v) + 'pp'; } }); },
  });
  gsap.from('[data-ins] > div', { y: 30, autoAlpha: 0, duration: 0.9, stagger: 0.07, ease: EMPH, scrollTrigger: { trigger: '[data-ins]', start: 'top 90%', once: true } });
}

// ══ THEMES ════════════════════════════════════════════════════════════
function themes() {
  const sec = $('[data-themes]');
  const list = $('[data-tlist]');
  const wa = html(overviewMedium(SAMPLE)); wa.classList.add('look-theme'); $('[data-spec-a]').append(wa);
  // narrow phones: shrink the medium widget to the column instead of cutting it off
  const fitSpec = () => { wa.style.zoom = S.mobile ? Math.min(1, $('[data-spec]').clientWidth / 338) : ''; };
  fitSpec();
  new ResizeObserver(fitSpec).observe($('[data-spec]'));
  const wb = html(trendSmall(SAMPLE)); wb.classList.add('look-theme'); $('[data-spec-b]').append(wb);
  sec.style.transition = 'background-color .6s, ' + ['--canvas', '--canvas-raised', '--ink', '--ink-2', '--ink-3', '--ink-4', '--violet', '--violet-bright', '--lilac', '--on-violet', '--on-violet-muted', '--on-violet-accent', '--lime', '--lime-soft'].map((p) => `${p} .6s cubic-bezier(.2,0,0,1)`).join(', ');
  const hexes = $$('[data-hex]', sec);

  const check = '<svg class="tname__check" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const btns = PALETTES.map((p, i) => {
    const b = html(`<button type="button" class="tname" role="radio" aria-checked="${i === 0}" tabindex="${i === 0 ? 0 : -1}">
      <span class="tname__dots" aria-hidden="true"><i style="background:${p.canvas};box-shadow:0 0 0 2px var(--canvas),inset 0 0 0 1px rgba(255,255,255,.22)"></i><i style="background:${p.violet}"></i><i style="background:${p.lime}"></i></span>
      <span>${p.name}</span>${check}</button>`);
    b.addEventListener('click', (e) => pick(i, e));
    b.addEventListener('keydown', (e) => {
      const d = ['ArrowDown', 'ArrowRight'].includes(e.key) ? 1 : ['ArrowUp', 'ArrowLeft'].includes(e.key) ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      const j = (i + d + PALETTES.length) % PALETTES.length;
      btns[j].focus(); pick(j, null);
    });
    list.append(b);
    return b;
  });

  let cur = 0;
  function pick(i, e) {
    if (i === cur) return;
    cur = i;
    btns.forEach((b, j) => { b.setAttribute('aria-checked', String(j === i)); b.tabIndex = j === i ? 0 : -1; });
    const apply = () => {
      applyPalette(sec, PALETTES[i]);
      for (const h of hexes) h.textContent = PALETTES[i][h.dataset.hex].toUpperCase();
      document.querySelector('meta[name="theme-color"]').content = PALETTES[i].canvas;
    };
    // circular reveal from the tapped name
    if (document.startViewTransition && !reduce) {
      const r = (e && e.clientX ? { x: e.clientX, y: e.clientY } : (() => { const b = btns[i].getBoundingClientRect(); return { x: b.left + 30, y: b.top + b.height / 2 }; })());
      const s = sec.getBoundingClientRect();
      const rad = Math.hypot(Math.max(r.x - s.left, s.right - r.x), Math.max(r.y - s.top, s.bottom - r.y));
      sec.style.transition = 'none';
      sec.style.viewTransitionName = 'themes';
      const vt = document.startViewTransition(apply);
      vt.ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${r.x - s.left}px ${r.y - s.top}px)`, `circle(${rad}px at ${r.x - s.left}px ${r.y - s.top}px)`] },
          { duration: 750, easing: 'cubic-bezier(.05,.7,.1,1)', pseudoElement: '::view-transition-new(themes)' },
        );
      });
      vt.finished.finally(() => { sec.style.viewTransitionName = ''; });
    } else apply();
  }
  ScrollTrigger.create({ trigger: sec, start: 'top 10%', end: 'bottom 10%', onToggle: (s) => { document.querySelector('meta[name="theme-color"]').content = s.isActive ? PALETTES[cur].canvas : '#000000'; } });

  if (reduce) return;
  gsap.from('.spec__sw', { yPercent: (i) => 20 + i * 14, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'center center', scrub: 1 } });
  gsap.from('[data-spec-a]', { x: -80, y: 60, rotation: -10, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'center center', scrub: 1.2 } });
  gsap.from('[data-spec-b]', { x: 60, y: 120, rotation: 12, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'center center', scrub: 1.4 } });
  gsap.from(btns, { autoAlpha: 0, y: 24, stagger: 0.04, duration: 0.8, ease: EMPH, scrollTrigger: { trigger: list, start: 'top 85%', once: true } });
}

// ══ BEAT (music) ══════════════════════════════════════════════════════
function beat() {
  // the five choices in Settings → Music app; the last two open a search
  const APPS = [['Spotify'], ['Apple Music'], ['Deezer'], ['YouTube Music', 1], ['SoundCloud', 1]];
  const word = $('[data-app-word]'), note = $('[data-app-note]');
  let cur = 0;
  const say = (i) => {
    const [name, search] = APPS[i];
    note.textContent = search ? 'opens a search in the app.' : 'opens the matched track.';
    const next = html(`<span>${name}</span>`);
    const old = word.firstElementChild;
    word.append(next);
    gsap.fromTo(next, { yPercent: 0 }, { yPercent: -100, duration: 0.4, ease: 'power3.inOut' });
    gsap.to(old, { yPercent: -100, duration: 0.4, ease: 'power3.inOut', onComplete: () => { old.remove(); gsap.set(next, { yPercent: 0 }); } });
  };

  // osu-web's star spectrum, the StarPill colours
  const stops = [0.1, 1.25, 2.0, 2.5, 3.3, 4.2, 4.9, 5.8, 6.7, 7.7, 9.0];
  const MAX = 10;
  $('[data-spectrum]').style.background = `linear-gradient(90deg, #AAAAAA 0%, ${stops.map((s) => `${starColor(s + 1e-6)} ${(s / MAX) * 100}%`).join(', ')}, #000 100%)`;
  $('[data-ticks]').innerHTML = Array.from({ length: 10 }, (_, i) => `<span style="left:${((i + 1) / MAX) * 100}%">${i + 1}★</span>`).join('');
  const pill = html(`<span class="spectrum__pill">${icon.star}<b>1.00</b></span>`);
  $('[data-spectrum]').append(pill);
  const setStar = (v) => {
    pill.style.left = (v / MAX) * 100 + '%';
    pill.style.background = starColor(v); pill.style.color = starText(v);
    pill.lastElementChild.textContent = v.toFixed(2);
  };
  setStar(reduce ? 5.25 : 1);
  if (reduce) {
    // nothing cycles: name all five instead
    note.textContent = 'Spotify, Apple Music and Deezer open the matched track. YouTube Music and SoundCloud open a search.';
    return;
  }

  const o = { v: 1 };
  gsap.to(o, { v: 9.4, ease: 'none', onUpdate: () => setStar(o.v), scrollTrigger: { trigger: '.spectrum', start: 'top 90%', end: 'bottom 35%', scrub: 0.4 } });

  // approach circles land on the hit circle every beat; the app name changes every two
  const b = 60 / 128;
  const rings = $$('.beat__ring');
  const loops = rings.map((r, i) => gsap.fromTo(r, { scale: 2.7, opacity: 0 }, { keyframes: [{ opacity: 1, scale: 1.6, duration: b * 0.9, ease: 'none' }, { scale: 1, duration: b * 1.1, ease: 'none' }, { opacity: 0, scale: 1.04, duration: 0.08 }], repeat: -1, repeatDelay: b - 0.08, delay: i * b, paused: true }));
  loops.push(gsap.fromTo('.beat__circle', { scale: 1.07 }, { scale: 1, duration: b * 0.7, ease: 'power2.out', repeat: -1, repeatDelay: b * 0.3, delay: 2 * b, paused: true }));
  const cycle = gsap.delayedCall(2 * b, function tick() { cur = (cur + 1) % APPS.length; say(cur); cycle.restart(true); }).pause();
  ScrollTrigger.create({ trigger: '[data-bhit]', start: 'top bottom', end: 'bottom top', onToggle: (s) => { loops.forEach((l) => (s.isActive ? l.play() : l.pause())); s.isActive ? cycle.resume() : cycle.pause(); } });
  gsap.from(['.beat__head > *', '.beat__say > *'], { y: 30, autoAlpha: 0, duration: 1, stagger: 0.07, ease: EMPH, scrollTrigger: { trigger: '[data-beat]', start: 'top 65%', once: true } });
}

// ══ SETLIST ═══════════════════════════════════════════════════════════
function setlist() {
  if (reduce) return;
  gsap.from('.track', { y: 50, autoAlpha: 0, duration: 1, stagger: 0.08, ease: EMPH, scrollTrigger: { trigger: '.tracks', start: 'top 80%', once: true } });
}

// ══ FINALE ════════════════════════════════════════════════════════════
function finale() {
  const q = qrcode(0, 'M');
  q.addData('https://testflight.apple.com/join/UsvCNMp7');
  q.make();
  $('[data-qr-code]').innerHTML = q.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
  $('[data-qr-code] svg').setAttribute('aria-label', 'QR code for the ritsu! TestFlight beta link');
  $('[data-qr-code] svg').setAttribute('role', 'img');
  if (reduce) return;

  const sec = $('[data-finale]');
  // read the width on every refresh, not once: a window narrowed after load
  // would keep the desktop drift and push the glyph out of the section.
  const mob = () => innerWidth <= 820;
  gsap.fromTo('[data-fglyph]', { yPercent: () => (mob() ? 10 : -38) }, { yPercent: () => (mob() ? -12 : -62), ease: 'none', force3D: true, scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true } });
  gsap.from('.finale__title span', { yPercent: 110, autoAlpha: 0, duration: 1.3, stagger: 0.12, ease: EMPH, scrollTrigger: { trigger: '.finale__title', start: 'top 80%', once: true } });
  gsap.from(['.finale__lede', '.finale__qr', '.finale__steps li', '.finale__small'], { y: 30, autoAlpha: 0, duration: 1, stagger: 0.06, ease: EMPH, scrollTrigger: { trigger: '.finale__lede', start: 'top 85%', once: true } });

  // the closing hit: the approach circle closes on the download button with the scroll
  let judged = false;
  const judge = () => {
    if (judged) return; judged = true;
    gsap.timeline()
      .to('[data-fapproach]', { autoAlpha: 0, duration: 0.15 })
      .fromTo('[data-fbtn]', { scale: 1 }, { scale: 1.08, duration: 0.12, yoyo: true, repeat: 1, ease: 'power2.out' }, 0)
      .fromTo('[data-fjudge]', { autoAlpha: 0, y: 8, scale: 0.7 }, { autoAlpha: 1, y: -10, scale: 1, duration: 0.35, ease: 'back.out(3)' }, 0)
      .to('[data-fjudge]', { autoAlpha: 0, y: -34, duration: 0.6, ease: 'power1.in' }, 0.7);
  };
  gsap.fromTo('[data-fapproach]', { scale: 2.6, autoAlpha: 0 }, {
    scale: 1, autoAlpha: 1, ease: 'none',
    scrollTrigger: { trigger: '.finale__hit', start: 'top 95%', end: 'center 62%', scrub: 0.3, onLeave: judge, onEnterBack: () => { judged = false; gsap.set('[data-fapproach]', { autoAlpha: 1 }); } },
  });
}

/** BigNumber's .minimumScaleFactor(0.5): shrink a number to fit its widget. */
function fitNumbers(root = document) {
  for (const el of $$('.w__big', root)) {
    el.style.fontSize = '';
    const par = el.parentElement, cs = getComputedStyle(par);
    const inner = par.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const box = par.classList.contains('w__tp-row') ? inner * 0.5 : inner;
    const need = el.scrollWidth;
    if (need > box && box > 0) {
      const f = parseFloat(getComputedStyle(el).fontSize);
      el.style.fontSize = Math.max(f * 0.5, (f * box) / need - 0.2) + 'px';
    }
  }
}

// ── boot ─────────────────────────────────────────────────────────────
nav();
story();
wall();
studio();
climb();
themes();
beat();
setlist();
finale();

let rw = innerWidth;
addEventListener('resize', () => {
  if (Math.abs(innerWidth - rw) < 2 && S.mobile) return; // mobile URL bar
  rw = innerWidth;
  S = sizePhones();
  ScrollTrigger.refresh();
});
document.fonts.ready.then(() => { S = sizePhones(); fitNumbers(); ScrollTrigger.refresh(); });
