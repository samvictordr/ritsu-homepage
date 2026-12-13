# ritsu! website

The product site for [ritsu!](https://github.com/samvictordr/ritsu), the osu! companion for iPhone.
It's a static site built with Vite, with GSAP and ScrollTrigger for the motion.

```sh
npm install
npm run dev        # local dev server
npm run build      # static output in dist/
SITE_URL=https://your.domain npm run build   # adds the canonical link and absolute social-card URLs
```

## Where everything comes from

Nothing on the page is invented. Every number, name and colour traces back to the app.

| What | Source |
| --- | --- |
| Colours, all nine themes | `lib/ui/design/tokens.dart` → `src/data.js` (`PALETTES`) |
| Type scale (Archivo Extended, Inter) | `lib/ui/design/type.dart` → `src/styles/main.css` |
| Widgets, styles (Theme / Midnight / Paper) | `ios/RitsuWidget/Views.swift` → `src/widgets.js` |
| Home card, sparkline, chips, star pill colours | `dashboard_screen.dart`, `widgets/shared.dart`, `components.dart` |
| Tour screens, hero profile numbers | the 3.2 captures in `~/Desktop/ritsu! 3.2` |
| Fonts, app icon | `assets/fonts`, `assets/icons` in the app repo |

`tools/build-assets.py` regenerates `public/img` and `public/fonts` from those two folders:
it crops the captures and subsets the variable fonts to woff2 with both axes kept. Run it again after re-shooting the app (`npm run assets`).
If the layout of a screen changes, check the crop boxes at the top of the script.

Only the hero and the tour show the real captures. Everything after them uses the app's own
widget-gallery sample (`Snapshot.sample` in `Model.swift`, copied as `SAMPLE` in `src/widgets.js`)
and a generated two-year history that ends at that profile (`buildSampleHistory` in `src/data.js`).
The page labels both as samples.

## How the page is put together

- `index.html`: all content and semantics. The site works without JS. It shows the real screenshots.
- `src/main.js`: one function per scene:
  - `story`: the hero intro (an approach circle closing on 律) and the sticky phone tour with lift-outs.
  - `wall`: a tilted 3D wall of widgets in every style and theme, moving with the scroll.
  - `studio`: build a widget with the same choices as Edit Widget (widget, style, theme, stat).
  - `climb`: the full-width history chart, with range, metric, crosshair and live insights.
  - `themes`: the nine palettes as colour swatches, with a View Transitions circular reveal.
  - `beat`: approach circles at 128 BPM, the five music apps, and the star-rating spectrum.
  - `finale`: the closing hit on the download button.
- `src/widgets.js`: the six widgets ported from `Views.swift`, drawn from any snapshot.
- `src/ports.js`: the Home card the tour lifts out of its screenshot, in iOS points.
- With `prefers-reduced-motion`, nothing plays. Each scene is laid out statically instead
  (the `.rm` rules at the end of `main.css`).

## Before going live

- Set `SITE_URL` at build time. Without it, the canonical link is dropped and `og:image` is relative,
  and some social networks need absolute URLs.
- `public/og.png` is a render of the hero at 1200 × 630. Re-render it if the hero changes.
