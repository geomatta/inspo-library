# Torph: download, AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph` from `torph/react`, `odometer` from `torph/plugins/odometer`). Do not rebuild the morph. Source example: "Download" on https://torph.lochie.me/examples.

## Anatomy
- Root `div[data-torph-download][data-phase]` (`idle`, `downloading`, `done`).
- `[data-part=chip]`: pill with the `TextMorph` (duration 300, ease `cubic-bezier(0.41, 1.03, 0.6, 1.03)`, plugin `odometer()`).
- `[data-part=track]` with `[data-part=fill]`: 4 px track, fill width set inline.
- `index.tsx` (`'use client'`) imports `torph-download.css`.
- Timeline: idle, wait `idleDelay`, downloading (progress = easeInQuad(t) * 100 sampled every `tick`), done, wait `doneDelay`, reset (progress 0, no drain).

## Test data vs component
Component: layout, style, timeline, typed props. Test data in `demo.tsx` only: the three strings.

## States
Idle, downloading (percent label, fill grows), done (100%, full fill).

## Accessibility
Torph keeps an accessible copy of the text, so a screen reader reads the current label, not the animated layers. The track is a `progressbar` with `aria-valuenow`. The chip is not interactive. Reduced motion: the timeline does not run (idle label stays) and Torph skips its animation.

## SEO and GEO
Label is real text in the DOM. No headings here; place it under the heading of the page.

## Animation
Morph: library. Fill: `width` transition, linear, duration = tick, instant on reset. Width is cheap here (one 4 px element); swap to `transform: scaleX` if you add many. Reduced motion removes the transition.

## Tokens
Project: `color-surface-sunken`, `color-border`, `color-foreground`, `radius-pill`, `font-sans`, `font-weight-medium`, `text-base`.
Own variables: `--torph-download-gap` (1.125rem), `--torph-download-max-width` (15rem), `--torph-download-font-size` (text-base), `--torph-download-chip-color`, `--torph-download-chip-bg`, `--torph-download-track-bg`, `--torph-download-fill-bg`.

## Optimization
One small client island. Timers are cleared on every phase change and unmount. Plugin array is module-level.

## Variations (document only)
- Real progress: replace the timeline with a controlled `progress` prop.
- Other plugins: pass a different plugin list to `TextMorph`.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
