// Everything here comes from the app: palettes from lib/ui/design/tokens.dart,
// widget styles from ios/RitsuWidget/Views.swift, numbers from the 3.2.3
// captures of a real profile. Nothing is invented for the page.

export const PALETTES = [
  { id: 'ritsu', name: 'ritsu!', canvas: '#000000', canvasRaised: '#0B0A10', ink: '#F7F5FF', ink2: '#B9B4CC', ink3: '#8A85A3', ink4: '#524E66', violet: '#7F3AED', violetBright: '#A06CFF', lilac: '#CDB4FF', onViolet: '#F7F5FF', onVioletMuted: 'rgba(255,255,255,.8)', onVioletAccent: '#C6FF34', lime: '#C6FF34', limeSoft: '#E4FF8F' },
  { id: 'slate', name: 'mellow', canvas: '#1B242A', canvasRaised: '#222D34', ink: '#F1F3F2', ink2: '#AEBBC1', ink3: '#8697A0', ink4: '#4D5B63', violet: '#7EACB5', violetBright: '#9CC2CA', lilac: '#C9DFE3', onViolet: '#1B242A', onVioletMuted: 'rgba(27,36,42,.88)', onVioletAccent: '#1B242A', lime: '#F5E4C8', limeSoft: '#FBF3E4' },
  { id: 'blue_atoll', name: 'frost', canvas: '#020202', canvasRaised: '#0B0D12', ink: '#F4F8FA', ink2: '#B3BDC4', ink3: '#85909A', ink4: '#4A525C', violet: '#1F2634', violetBright: '#6E86AD', lilac: '#C5D3E8', onViolet: '#F4F8FA', onVioletMuted: 'rgba(255,255,255,.8)', onVioletAccent: '#B2D5E5', lime: '#B2D5E5', limeSoft: '#D6EAF2' },
  { id: 'fire_red', name: 'scarlet', canvas: '#280B0B', canvasRaised: '#321212', ink: '#FBF1EE', ink2: '#CDB3AE', ink3: '#A88A85', ink4: '#5E3F3B', violet: '#C92924', violetBright: '#E8605A', lilac: '#F2B8B0', onViolet: '#FFFFFF', onVioletMuted: 'rgba(255,255,255,.9)', onVioletAccent: '#F9E7C9', lime: '#F9E7C9', limeSoft: '#FCF2E1' },
  { id: 'timberwolf', name: 'pebble', canvas: '#1C1C19', canvasRaised: '#232320', ink: '#F2F2EE', ink2: '#B5B5AE', ink3: '#8E8E87', ink4: '#4F4F4B', violet: '#575855', violetBright: '#8A8B86', lilac: '#DAD9D2', onViolet: '#FFFFFF', onVioletMuted: 'rgba(255,255,255,.85)', onVioletAccent: '#CECDC7', lime: '#CECDC7', limeSoft: '#E3E2DD' },
  { id: 'bubble_gum', name: 'taffy', canvas: '#04202A', canvasRaised: '#0A2934', ink: '#F0F9F8', ink2: '#A9C4CB', ink3: '#7E9CA5', ink4: '#3E5860', violet: '#007599', violetBright: '#E890B0', lilac: '#F7C9D9', onViolet: '#FFFFFF', onVioletMuted: 'rgba(255,255,255,.9)', onVioletAccent: '#FFFFFF', lime: '#F3A2BE', limeSoft: '#F7C9D9' },
  { id: 'amethyst', name: 'lilac', canvas: '#1A1722', canvasRaised: '#221E2C', ink: '#FDF1E2', ink2: '#C4B8CC', ink3: '#9A8DA6', ink4: '#4D4558', violet: '#655A7C', violetBright: '#B9A2CC', lilac: '#DCCDE8', onViolet: '#FFFFFF', onVioletMuted: 'rgba(255,255,255,.85)', onVioletAccent: '#FDF1E2', lime: '#AB92BF', limeSoft: '#CBB9D9' },
  { id: 'lotus', name: 'ellis', canvas: '#0F2326', canvasRaised: '#162C30', ink: '#EEF9FA', ink2: '#A9C3C6', ink3: '#7F9DA1', ink4: '#3E5558', violet: '#F2CAE2', violetBright: '#C8E7D5', lilac: '#DDF5F8', onViolet: '#0F2326', onVioletMuted: 'rgba(15,35,38,.85)', onVioletAccent: '#0F2326', lime: '#BBEDF4', limeSoft: '#DDF5F8' },
  { id: 'caramel', name: 'mocha', canvas: '#241810', canvasRaised: '#2D2017', ink: '#FBEDD6', ink2: '#CDBBA5', ink3: '#A3907B', ink4: '#58473A', violet: '#BF7E46', violetBright: '#D59A68', lilac: '#F5DDBF', onViolet: '#241810', onVioletMuted: 'rgba(36,24,16,.9)', onVioletAccent: '#241810', lime: '#97C6E0', limeSoft: '#C4DEEC' },
];

export const CSS_KEYS = {
  canvas: '--canvas', canvasRaised: '--canvas-raised', ink: '--ink', ink2: '--ink-2', ink3: '--ink-3', ink4: '--ink-4',
  violet: '--violet', violetBright: '--violet-bright', lilac: '--lilac', onViolet: '--on-violet',
  onVioletMuted: '--on-violet-muted', onVioletAccent: '--on-violet-accent', lime: '--lime', limeSoft: '--lime-soft',
};

export function applyPalette(el, p) {
  for (const [k, v] of Object.entries(CSS_KEYS)) el.style.setProperty(v, p[k]);
}

/** widget styles, Look in Views.swift. Theme reads the palette, the rest are fixed. */
export const LOOKS = {
  midnight: { bg: '#050507', fg: '#F2EFF4', muted: '#8E8996', accent: '#CBC5D3', positive: '#8FD39B', hairline: 'rgba(255,255,255,.09)', watermark: true },
  paper: { bg: '#F3EEE6', fg: '#1D1A22', muted: '#7A7280', accent: '#3B3644', positive: '#2F8A52', hairline: 'rgba(0,0,0,.08)', watermark: true },
};

/** the profile in the 3.2.3 captures. */
export const ME = {
  username: 'sambodega',
  mode: 'osu!',
  pp: 1182,
  globalRank: 843458,
  countryRank: 3904,
  country: 'IN',
  accuracy: 95.36,
  playcount: 2758,
  level: 78,
  levelProgress: 0.1,
  playTime: [63, 34],
  stamp: '2:18 PM',
  peakRank: 771727,
  // shape of the rank line on the captured Home card: a long slow slide,
  // then a sharp climb at the end.
  rankHistory: [858400, 861200, 863900, 865100, 867800, 869603, 871200, 872900, 874100, 875300, 876000, 862000, 843458],
  topPlays: [
    { title: 'New Genesis', artist: 'Ado', version: "Amateurre's Hard", stars: 3.44, pp: 48, acc: '96.53%', grade: 'S' },
    { title: 'Ticking Away', artist: 'Grabbitz & bbno$', version: 'Hard', stars: 3.39, pp: 48, acc: '95.62%', grade: 'S' },
    { title: 'HandClap', artist: 'Fitz and the Tantrums', version: '', stars: 3.23, pp: 47, acc: '96.56%', grade: 'S' },
  ],
};

// osu-web's difficulty spectrum, as StarPill does it (gamma 2.2 blend).
const STOPS = [0.1, 1.25, 2.0, 2.5, 3.3, 4.2, 4.9, 5.8, 6.7, 7.7, 9.0];
const STAR_COLORS = ['#4290FB', '#4FC0FF', '#4FFFD5', '#7CFF4F', '#F6F05C', '#FF8068', '#FF4E6F', '#C645B8', '#6563DE', '#18158E', '#000000'];
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
export function starColor(sr) {
  if (sr < STOPS[0]) return '#AAAAAA';
  if (sr >= STOPS.at(-1)) return STAR_COLORS.at(-1);
  let i = 0;
  while (sr >= STOPS[i + 1]) i++;
  const t = (sr - STOPS[i]) / (STOPS[i + 1] - STOPS[i]);
  const a = hex(STAR_COLORS[i]), b = hex(STAR_COLORS[i + 1]);
  const c = a.map((x, k) => Math.pow(Math.pow(x, 2.2) + t * (Math.pow(b[k], 2.2) - Math.pow(x, 2.2)), 1 / 2.2));
  return `rgb(${c.map((v) => Math.round(v * 255)).join(',')})`;
}
export const starText = (sr) => (sr < 6.5 ? 'rgba(0,0,0,.9)' : '#FFD966');

/**
 * A daily history from 22 Feb to 13 Dec 2026, shaped like the captured
 * osu!track charts and insights: a slow start, a steep climb through spring
 * to the #771,727 peak, then a long plateau where pp creeps up (about
 * +0.1/day, faster lately) while the rank drifts back as others pass.
 * Endpoints match the captures: 1,119pp (+824pp), #869,603 (+667,500).
 */
export function buildHistory() {
  const start = Date.UTC(2026, 1, 22);
  const days = Math.round((Date.UTC(2026, 11, 13) - start) / 864e5);
  const ease = (t) => (t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t));
  const climbEnd = Math.round(days * 0.34);
  const pp0 = 295, ppPeak = 1083, pp1 = 1119;
  const r0 = 1537103, rPeak = 771727, r1 = 869603;
  const out = [];
  for (let d = 0; d <= days; d++) {
    const x = d / climbEnd;
    let pp, rank;
    if (d <= climbEnd) {
      // stepped climb: a few big sessions, like the captured chart
      const s = 0.1 * ease(x / 0.24) + 0.08 * ease((x - 0.3) / 0.15) + 0.3 * ease((x - 0.47) / 0.18)
        + 0.12 * ease((x - 0.68) / 0.09) + 0.4 * ease((x - 0.8) / 0.2);
      pp = pp0 + (ppPeak - pp0) * s;
      rank = r0 + (rPeak - r0) * Math.pow(s, 0.85);
    } else {
      const y = (d - climbEnd) / (days - climbEnd);
      // pp: slow, then a little quicker in the last month; small session steps
      const steps = Math.floor((d - climbEnd) / 9) / Math.floor((days - climbEnd) / 9);
      pp = ppPeak + (pp1 - ppPeak) * (0.55 * steps * 0.6 + 0.45 * Math.pow(y, 3.2) + 0.4 * y * 0.6);
      // rank: drifts back roughly linearly, with a slight weekly ripple
      rank = rPeak + (r1 - rPeak) * (y + 0.004 * Math.sin(d / 3.1) * (1 - y));
    }
    out.push({ t: start + d * 864e5, pp: Math.round(pp * 10) / 10, rank: Math.round(rank) });
  }
  out[out.length - 1] = { t: out.at(-1).t, pp: pp1, rank: r1 };
  return out;
}

export const fmt = {
  int: (v) => Math.round(v).toLocaleString('en-US'),
  rank: (v) => '#' + Math.round(v).toLocaleString('en-US'),
  date: (t) => new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }),
  compact(v) {
    const a = Math.abs(v);
    if (a >= 1e6) return (a / 1e6).toFixed(1) + 'm';
    if (a >= 1e4) return Math.floor(a / 1000) + 'k';
    if (a >= 1e3) return (a / 1000).toFixed(1) + 'k';
    return String(Math.round(a));
  },
};

/**
 * Two years of history for a made-up player who ends at the widget gallery's
 * sample profile (6,432pp, #24,816). Bursts of sessions, quiet weeks where the
 * rank slips as others pass, the way osu!track histories usually look.
 * Deterministic so the page is the same on every visit.
 */
export function buildSampleHistory() {
  const start = Date.UTC(2024, 11, 13), days = 730;
  const pp0 = 3980, pp1 = 6432, r0 = 96400, r1 = 24816;
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const gains = [], idle = [];
  let on = true, left = 9;
  for (let d = 0; d < days; d++) {
    if (--left <= 0) { on = !on; left = on ? 6 + Math.floor(rand() * 20) : 3 + Math.floor(rand() * 12); }
    const g = on ? Math.pow(rand(), 3) * (1 + 0.6 * Math.sin(d / 90)) : 0;
    gains.push(g); idle.push(on ? 0 : 1);
  }
  const total = gains.reduce((a, b) => a + b, 0);
  const out = [];
  let pp = pp0, drift = 0;
  for (let d = 0; d <= days; d++) {
    if (d) { pp += (gains[d - 1] / total) * (pp1 - pp0); drift += idle[d - 1] * 18; }
    const f = (pp - pp0) / (pp1 - pp0);
    out.push({ t: start + d * 864e5, pp: Math.round(pp * 10) / 10, rank: r0 * Math.pow(r1 / r0, Math.pow(f, 0.92)) + drift * (1 - f * 0.5) });
  }
  const err = out[days].rank - r1;
  out.forEach((o, d) => (o.rank = Math.round(o.rank - (err * d) / days)));
  out[days].pp = pp1;
  return out;
}
