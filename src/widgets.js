// The six home and lock screen widgets, ported from ios/RitsuWidget/Views.swift.
// Each renderer takes a snapshot shaped like Model.swift's Snapshot, so the
// same code draws the app's own gallery sample and the captured profile.
import { plot } from './ports.js';

/** Snapshot.sample in Model.swift: the believable profile the widget gallery shows. */
export const SAMPLE = {
  username: 'ritsu', mode: 'osu', pp: 6432, globalRank: 24816, countryRank: 812, countryCode: 'US',
  accuracy: 98.12, playcount: 31204, playTime: '612h 40m', level: 101.62, ppDelta: 14.2, rankDelta: -213,
  rankHistory: [26900, 26700, 26640, 26300, 26100, 25980, 25700, 25640, 25400, 25420, 25200, 25030, 24816],
  topPlays: [
    { title: 'Blue Zenith', artist: 'xi', version: 'FOUR DIMENSIONS', stars: 7.12, pp: 412, accuracy: '98.41%', grade: 'S', mods: 'HD' },
    { title: 'Freedom Dive', artist: 'xi', version: 'FOUR DIMENSIONS', stars: 7.48, pp: 398, accuracy: '97.02%', grade: 'A', mods: '' },
    { title: 'Galaxy Collapse', artist: 'Kurokotei', version: 'Galaxy', stars: 6.91, pp: 371, accuracy: '99.10%', grade: 'SH', mods: 'HD HR' },
  ],
  stamp: '9:41',
};

// ── Fmt ──────────────────────────────────────────────────────────────
const num = (v) => Math.round(v).toLocaleString('en-US');
const rank = (v) => (v > 0 ? '#' + num(v) : '—');
const stars = (v) => v.toFixed(2) + '★';
function compact(v) {
  const a = Math.abs(v);
  if (a >= 1e6) return (a / 1e6).toFixed(1) + 'm';
  if (a >= 1e4) return Math.floor(a / 1000) + 'k';
  if (a >= 1e3) return (a / 1000).toFixed(1) + 'k';
  return String(Math.round(a));
}
const modeLabel = (m) => ({ taiko: 'taiko', fruits: 'catch', mania: 'mania' }[m] || 'osu!');
const countryLabel = (s) => (s.countryCode ? `Country · ${s.countryCode}` : 'Country');

/** rank change: negative is an improvement, same as the app. */
const rankDelta = (s) => (s.rankDelta && s.globalRank > 0 ? { text: compact(s.rankDelta), improved: s.rankDelta < 0 } : null);
const ppDelta = (s) => (Math.abs(s.ppDelta) >= 0.5 ? { text: compact(Math.round(Math.abs(s.ppDelta))), improved: s.ppDelta > 0 } : null);

export const METRICS = [
  ['globalRank', 'Global rank'], ['countryRank', 'Country rank'], ['pp', 'Performance (pp)'],
  ['accuracy', 'Accuracy'], ['playcount', 'Play count'], ['level', 'Level'],
];

/** MetricValue */
export function metricValue(m, s) {
  const lvl = Math.floor(s.level), pct = Math.round((s.level % 1) * 100);
  switch (m) {
    case 'countryRank': return { label: countryLabel(s), value: rank(s.countryRank), delta: null, context: `${rank(s.globalRank)} global` };
    case 'pp': return { label: 'Performance', value: num(s.pp), unit: 'pp', delta: ppDelta(s), context: `${rank(s.globalRank)} global` };
    case 'accuracy': return { label: 'Accuracy', value: s.accuracy.toFixed(2) + '%', delta: null, context: `${num(s.pp)}pp` };
    case 'playcount': return { label: 'Play count', value: num(s.playcount), delta: null, context: `${s.playTime} played` };
    case 'level': return { label: 'Level', value: String(lvl), delta: null, context: `${pct}% to level ${lvl + 1}` };
    default: return { label: 'Global rank', value: rank(s.globalRank), delta: rankDelta(s), context: s.countryCode ? `${rank(s.countryRank)} in ${s.countryCode}` : `${rank(s.countryRank)} country` };
  }
}

// ── parts ────────────────────────────────────────────────────────────
const wm = '<span class="w__wm" aria-hidden="true">律</span>';
const big = (v, unit) => `<span class="w__big">${v}${unit ? `<i>${unit}</i>` : ''}</span>`;
const change = (d) => (d ? `<span class="w__chg ${d.improved ? 'is-up' : 'is-down'}">${d.improved ? '↑' : '↓'}${d.text}</span>` : '');
const quiet = (t) => `<span class="w__q">${t}</span>`;
function line(values, h, lw = 1.8) {
  const v = values.filter((x) => x > 0);
  if (v.length < 2) return '';
  const pts = plot(v, 100, h, { invert: true, pad: lw * 1.5 });
  const d = 'M' + pts.map((p) => p.map((n) => n.toFixed(2)).join(',')).join(' L');
  const [x, y] = pts.at(-1);
  return `<div class="w__lbox" style="height:${h}px"><svg class="w__line" viewBox="0 0 100 ${h}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" vector-effect="non-scaling-stroke" style="stroke-width:${lw}"/></svg><span class="w__dot" style="left:${x}%;top:${(y / h) * 100}%"></span></div>`;
}
/** GradeMark: letter and colour class, as TopPlay.gradeStyle. */
function grade(g) {
  const [l, c] = ({ XH: ['SS', 'silver'], SSH: ['SS', 'silver'], X: ['SS', 's'], SS: ['SS', 's'], SH: ['S', 'silver'], S: ['S', 's'], A: ['A', 'a'], B: ['B', 'b'], C: ['C', 'c'], F: ['F', 'f'] })[g.toUpperCase()] || ['D', 'f'];
  return `<span class="w__grade g-${c}">${l}</span>`;
}

// ── widgets ──────────────────────────────────────────────────────────
/** StatSmallView */
export const statSmall = (s, metric = 'globalRank') => {
  const v = metricValue(metric, s);
  return `<div class="w w--s" data-w="stat">
    <div class="w__row"><span class="w__eb">${v.label}</span>${v.label.length < 12 ? quiet(s.stamp) : ''}</div>
    <div class="w__fill"></div>${big(v.value, v.unit)}
    <div class="w__ctx">${change(v.delta)}${quiet(v.context)}</div>${wm}</div>`;
};

/** TrendSmallView */
export const trendSmall = (s) => `<div class="w w--s" data-w="trend">
    <div class="w__row"><span class="w__eb">Global</span>${quiet(s.stamp)}</div>
    <div class="w__fill"></div>${line(s.rankHistory, 34)}<div class="w__fill"></div>
    ${big(rank(s.globalRank))}
    <div class="w__ctx">${change(rankDelta(s))}${quiet(s.countryCode ? `${rank(s.countryRank)} ${s.countryCode}` : rank(s.countryRank))}</div>${wm}</div>`;

/** OverviewMediumView */
export const overviewMedium = (s) => {
  const side = (label, value, d, hr) => `<div class="w__side${hr ? ' w__side--hr' : ''}"><span class="w__sl">${d ? change(d) : ''}<span class="w__eb">${label}</span></span><b>${value}</b></div>`;
  return `<div class="w w--m" data-w="overview">
    <div class="w__ov-l">${quiet(`${modeLabel(s.mode)} · ${s.stamp}`)}<div class="w__fill"></div>${line(s.rankHistory, 36)}<div class="w__fill"></div>
      ${big(num(s.pp), 'pp')}${ppDelta(s) ? `<div class="w__ctx">${change(ppDelta(s))}</div>` : ''}</div>
    <div class="w__ov-r">${side('Global', rank(s.globalRank), rankDelta(s))}${side(countryLabel(s), rank(s.countryRank), null, 1)}${side('Accuracy', s.accuracy.toFixed(2) + '%', null, 1)}</div>${wm}</div>`;
};

/** TopPlayMediumView on CoverBackground (no cover: the card colour). Always the theme palette. */
export const topPlayMedium = (s, cover) => {
  const p = s.topPlays[0];
  return `<div class="w w--m w--top${cover ? ' w--cover' : ''}" data-w="topplay">
    ${cover ? `<img class="w__cover" src="${cover}" alt="" loading="lazy">` : ''}
    <div class="w__row"><span class="w__eb">Top play</span>${quiet(`${modeLabel(s.mode)} · ${s.stamp}`)}</div>
    <div class="w__fill"></div><div class="w__title">${p.title}</div>
    <div class="w__cap">${[p.artist, p.version ? `[${p.version}]` : ''].filter(Boolean).join(' ')}</div>
    <div class="w__fill"></div>
    <div class="w__tp-row">${big(num(p.pp), 'pp')}<span class="w__tp-meta"><span>${p.accuracy}</span>${p.mods ? `<span>${p.mods}</span>` : ''}<span>${stars(p.stars)}</span>${grade(p.grade)}</span></div></div>`;
};

/** DashboardLargeView */
export const dashboardLarge = (s) => {
  const cell = (l, v, d) => `<div><span class="w__sl"><span class="w__eb">${l}</span>${change(d)}</span><b>${v}</b></div>`;
  return `<div class="w w--l" data-w="dashboard">
    <div class="w__row"><span class="w__user">${s.username}</span>${quiet(`${modeLabel(s.mode)} · ${s.stamp}`)}</div>
    <div class="w__dash-pp">${big(num(s.pp), 'pp')}${change(ppDelta(s))}</div>
    <div style="margin-top:6px">${line(s.rankHistory, 50, 2)}</div>
    <div class="w__hr"></div>
    <div class="w__cells">${cell('Global', rank(s.globalRank), rankDelta(s))}${cell(countryLabel(s), rank(s.countryRank))}${cell('Accuracy', s.accuracy.toFixed(2) + '%')}</div>
    <div class="w__hr"></div>
    <ul class="w__plays">${s.topPlays.slice(0, 3).map((p) => `<li>${grade(p.grade)}<span class="w__pt"><b>${p.title}</b><span>${[p.version ? `[${p.version}]` : '', p.mods, stars(p.stars)].filter(Boolean).join(' · ')}</span></span><span class="w__pp">${num(p.pp)}pp</span></li>`).join('')}</ul>${wm}</div>`;
};

/** StatRectangularView (Lock Screen) */
export const lockRect = (s, metric = 'globalRank') => {
  const v = metricValue(metric, s);
  return `<div class="wl wl--rect" data-w="lockrect"><span class="wl__eb">${v.label}</span><span class="wl__big">${v.value}${v.unit || ''}</span>
    <span class="wl__cap">${v.delta ? `${v.delta.improved ? '▲' : '▼'} ${v.delta.text} · ${s.stamp}` : `${modeLabel(s.mode)} · ${s.stamp}`}</span></div>`;
};

/** accessoryInline */
export const lockInline = (s, metric = 'globalRank') => {
  const v = metricValue(metric, s);
  return `<div class="wl wl--inline" data-w="inline">${v.value}${v.unit || ''} · ${modeLabel(s.mode)}</div>`;
};

/** RitsuLevelWidget: accessoryCircularCapacity gauge */
export const levelCircular = (s) => `<div class="wl wl--circ" data-w="level" style="--p:${(s.level % 1).toFixed(3)}">
    <svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="27" class="wl__track"/><circle cx="32" cy="32" r="27" class="wl__arc" pathLength="1"/></svg>
    <span>${Math.floor(s.level)}</span></div>`;
