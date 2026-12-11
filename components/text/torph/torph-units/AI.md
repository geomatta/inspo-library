# Torph: units, AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph` from `torph/react`, no plugin). Do not rebuild the morph. Source demo: "Units" on https://torph.lochie.me/examples.

## Anatomy
- Card `div`: raised surface, border, panel radius, padding 20 px.
- Grid of three columns: morph (glued values), separator span (aria-hidden, en dash), morph (spaced values).
- Pause button below the grid, 44 px tap target, `aria-pressed`.
- `useCycle(length, interval, paused)` steps an index. Both morphs read the same index.

## Test data vs component
Component: layout, style, timer, pause button, typed props. Test data in `demo.tsx` only: both value lists and the button names.

## States
Cycling, paused, reduced motion (holds value 0, no timer).

## Accessibility
Torph keeps the real text in the DOM for assistive tech and animates a separate visual layer. Keep both. The separator is aria-hidden. The pause button is a real `button` with `aria-pressed` and a visible focus ring. Values change on their own, so the pause button covers WCAG 2.2.2. Reduced motion: the timer stops and Torph's own `respectReducedMotion` default applies.

## SEO and GEO
The current value is plain text in the DOM. Content that cycles is decoration; put the facts you want quoted in static text nearby.

## Animation
The morph is the library's (defaults: 400 ms, ease `cubic-bezier(0.19, 1, 0.22, 1)`). The wrapper adds none.

## Tokens
Project: `color-surface-raised`, `color-surface-sunken`, `color-border`, `color-foreground`, `color-muted`, `color-accent`, `radius-panel`, `radius-control`, `text-xs`, `text-base`, `font-sans`, `font-weight-semibold`.
Own variable: `--torph-units-size` (default 1.5rem, measured 24 px from the source).

## Optimization
One small client island. Extra dependency: `torph` only. One interval, cleared on unmount.

## Variations (document only)
- Other plugins (odometer, mask) go through `plugins` on `TextMorph`.
- Drive the index from your own state instead of the timer.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-cycle.ts`: `useCycle(length, interval, paused = false)`: steps an index through 0..length-1 on an interval in ms; holds on item 0 under reduced motion, when paused, or with fewer than two items.
- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
