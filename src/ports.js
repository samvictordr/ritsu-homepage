// Small shared pieces: the app's icons and the chart point mapper the widgets use.

// ── icons (Material Rounded shapes the app uses, simplified) ──────────
export const icon = {
  home: '<svg viewBox="0 0 24 24"><path d="M12 3.2 3.5 10v10.3c0 .6.5 1 1 1H9.6v-6.2h4.8v6.2h5.1c.6 0 1-.4 1-1V10z" fill="currentColor"/></svg>',
  maps: '<svg viewBox="0 0 24 24"><path d="M8 2.5h12c.8 0 1.5.7 1.5 1.5v12c0 .8-.7 1.5-1.5 1.5H8c-.8 0-1.5-.7-1.5-1.5V4c0-.8.7-1.5 1.5-1.5Zm8.5 3H14v6.1a2.4 2.4 0 1 0 1.5 2.2V8h2Z" fill="currentColor"/><path d="M3.5 6.5v13c0 .6.4 1 1 1h13" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>',
  plays: '<svg viewBox="0 0 24 24"><path d="M7 3.5h10v6.2a5 5 0 0 1-10 0zM7 5.5H4.2v1.7A3.3 3.3 0 0 0 7.4 10.5M17 5.5h2.8v1.7a3.3 3.3 0 0 1-3.2 3.3M12 14.8v3.4M8.2 20.5h7.6" stroke="currentColor" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  social: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8.5" r="3.4" stroke="currentColor" stroke-width="1.9" fill="none"/><path d="M2.8 19.5c.6-3.3 3.1-5 6.2-5s5.6 1.7 6.2 5" stroke="currentColor" stroke-width="1.9" fill="none" stroke-linecap="round"/><path d="M15.6 5.3a3.4 3.4 0 0 1 0 6.4M17.6 14.7c2 .6 3.3 2.2 3.6 4.8" stroke="currentColor" stroke-width="1.9" fill="none" stroke-linecap="round"/></svg>',
  me: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.8" stroke="currentColor" stroke-width="1.9" fill="none"/><path d="M4.8 20.2c.7-3.7 3.6-5.6 7.2-5.6s6.5 1.9 7.2 5.6" stroke="currentColor" stroke-width="1.9" fill="none" stroke-linecap="round"/></svg>',
  chevron: '<svg viewBox="0 0 24 24"><path d="m9 5.5 6.5 6.5L9 18.5" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  down: '<svg viewBox="0 0 24 24"><path d="m6.5 9.5 5.5 5.5 5.5-5.5" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="m12 2.8 2.7 5.9 6.4.6-4.8 4.3 1.4 6.3L12 16.6l-5.7 3.3 1.4-6.3-4.8-4.3 6.4-.6z" fill="currentColor"/></svg>',
  trend: '<svg viewBox="0 0 24 24"><path d="m3 17 5.5-5.5 4 4L21 7" stroke="currentColor" stroke-width="2.1" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 4.5v3M3.5 6h3M18.5 15.5v3M17 17h3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="M8 5.2v13.6c0 .8.9 1.3 1.6.8l10.3-6.8a1 1 0 0 0 0-1.6L9.6 4.4C8.9 3.9 8 4.4 8 5.2Z" fill="currentColor"/></svg>',
  open: '<svg viewBox="0 0 24 24"><path d="M14 4.5h5.5V10M19.2 4.8 11 13M18 14v4.5c0 .6-.4 1-1 1H5.5c-.6 0-1-.4-1-1V7c0-.6.4-1 1-1H10" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  up: '<svg viewBox="0 0 12 12"><path d="M6 10V2.5M2.8 5.5 6 2.3l3.2 3.2" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  updown: '<svg viewBox="0 0 12 12"><path d="M6 2v7.5M2.8 6.5 6 9.7l3.2-3.2" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  dash: '<svg viewBox="0 0 12 12"><path d="M2.5 6h7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
};

/** values → points in a w x h box. invert: lower is better (rank). */
export function plot(values, w, h, { invert = false, pad = 8, padRatio = 0 } = {}) {
  const lo = Math.min(...values), hi = Math.max(...values);
  const span = hi - lo || 1;
  const extra = span * padRatio;
  return values.map((v, i) => {
    let n = (v - lo + extra) / (span + extra * 2);
    if (invert) n = 1 - n;
    return [(w * i) / (values.length - 1), pad + (h - pad * 2) * (1 - n)];
  });
}
