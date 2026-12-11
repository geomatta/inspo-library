# Torph: ticker, AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph` from `torph/react`). Do not rebuild the morph. Source example: "ExampleTicker" on https://torph.lochie.me/examples. No plugin.

## Anatomy
- Root `div` (`role="group"`, aria-label): flex column, gap 16 px, padding 24 px.
- `svg` (viewBox 0 0 100 32, `preserveAspectRatio="none"`, 52 px high, aria-hidden): gradient wash path and a 1.5 px line, inside a `g` that is translated each frame.
- Stats row: left figure (compact count, caption), right figure (signed percent, caption), anchored to their own edges.
- Figures: 28 px semibold (`text-xl`), captions 11 px medium muted.
- `index.tsx` (`'use client'`): a `requestAnimationFrame` loop. Every 420 ms (`SLOT_MS`) a sample lands; the percent figure updates every second sample. React state holds only the two figures; line, wash, tint and scroll are written to SVG attributes and styles directly.
- Tint: `color-mix(in srgb, <rising or falling> k%, <neutral>)`, k from the eased slope times 1.6. Set through `style.stroke` and `style.stopColor`, because the value uses `var()`.
- Percent colour: falling token when below 0, else rising token.

## Test data vs component
Component: sampling model, spline, scroll, tint, format (`compact`, `percent`), typed props. Test data in `demo.tsx` only: baseline 7240, start change 12.4 and the captions.

## States
Running (loop), or frozen on the first frame under reduced motion. The percent flips sign and colour as it crosses zero.

## Accessibility
Torph keeps real text readable for assistive tech and hides its animated layer (aria-hidden). The chart is decorative (aria-hidden) and the figures are text. No live region: values change every 840 ms, which would flood a screen reader. Colour is not the only sign: the percent carries "+" or "-". Reduced motion: no loop, no morph change. Group has an aria-label.

## SEO and GEO
Figures and captions are plain text. Server render shows the baseline and the start change.

## Animation
Library: morph of the figures (transform and opacity). Own: line scroll by `transform` on one `g`, path `d` rewritten per frame (the only per-frame work, no React render). Delta is clamped to 64 ms for background tabs. Axis range eases outward at 140 ms and inward at 800 ms.

## Tokens
Project: `color-foreground`, `color-muted`, `color-step-live`, `color-danger`, `text-xl`, `font-weight-semibold`.
Own variables: `--torph-ticker-rising` (default `var(--color-step-live)`), `--torph-ticker-falling` (default `var(--color-danger)`), `--torph-ticker-neutral` (default `var(--color-muted)`).

## Optimization
One client island. State updates every 840 ms, not per frame. Dependencies beyond React: `torph` only.

## Variations (document only)
- Real data: replace `sample()` with a feed push into `chart.current.values`.
- Other plugin on the count: `plugins={[odometer()]}`.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
