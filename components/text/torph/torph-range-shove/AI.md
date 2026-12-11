# Torph: range shove, AI spec

## What this is
A wrapper over `torph@0.2.0` (`TextMorph` from `torph/react`) and `web-haptics@0.0.6`. Do not rebuild the morph. Source demo: "RangeShove" on https://torph.lochie.me/examples. No plugin.

## Anatomy
- Root `div[data-torph="range-shove"]`, then `[data-part]` children: `track`, `fill` (translateX plus scaleX between the thumbs), two native `input type="range"` (`data-edge` lo and hi, opacity 0, 44 px tall, only their thumbs take pointer events), two `anchor`s (`data-edge`, zero size, translateX to the thumb) each with `thumb`, `bubble` and `value` (wraps `TextMorph`).
- `index.tsx` (`'use client'`): fixed-step motion loop (parks when settled), two pendulums, a shove spring, two ResizeObservers (track, bubbles).
- Pendulum as in the bubble slider: `STIFFNESS 0.16`, `DAMPING 0.67`, `MAX_TILT 28`, `SOFT 30`.
- Shove: pressed amount `max(0, need - (hi.x - lo.x)) / need`, `need = mean bubble width + 10`, sprung with stiffness `0.2`, damping `0.62`. Squash is `0.16 * shove`. If the bubble bodies would be closer than 2 px, a 12-step bisection finds the smallest extra lean (up to 90 deg, opposite directions) that clears them. Bodies are rounded rectangles (radius 14) tested with a separating-axis check.
- Constraints: `lo <= hi - gap`, input ranges are `0..max-gap` and `gap..max`.

## Test data vs component
Component: layout, style, physics, props. Test data in `demo.tsx` only: start range `{ lo: 32, hi: 68 }` and the two labels.

## States
Rest, dragging one thumb, thumbs together (squash and lean), reduced motion (still, no lag).

## Accessibility
Two real range inputs, each with `aria-label` and `aria-valuetext` (formatted). Keyboard arrows, Home, End, page keys come from the browser. Visible focus ring on the matching thumb. Input rows are 44 px tall. Torph keeps the text as real text in the DOM and hides its animated layers from assistive tech. Reduced motion: no swing, no lag. Forced colours: borders and solid thumbs.

## SEO and GEO
Values are plain text in the DOM. Use descriptive labels.

## Animation
Morph: Torph. Bubbles: `transform` only, written per frame from the loop; React state changes only when a value changes. Bubble sizes come from a ResizeObserver, not per-frame reads, to avoid forced layout.

## Tokens
Project: `color-surface-sunken`, `color-surface-raised`, `color-accent`, `color-accent-foreground`, `color-border-strong`, `radius-pill`, `radius-round`, `font-sans`, `font-weight-semibold`.
Own variables: `--torph-range-shove-max-width` (21.5rem), `-track`, `-fill`, `-bubble`, `-bubble-text`, `-thumb`, `-thumb-edge`, `-focus`, `-value-size` (1.375rem).

## Optimization
One client island. `rAF` loop only while moving. Extra dependencies: `torph`, `web-haptics`.

## Variations (document only)
- Single thumb: see `torph-bubble-slider`.
- Step values: pass `step` through to both inputs and round in `drag`.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
- `components/text/_shared/use-motion-loop.ts`: `useMotionLoop(setup)`, `FRAME` (1000 / 60) and the `Motion` type (`{ step(): boolean; paint(): void }`): a fixed-step requestAnimationFrame loop that sleeps when `step` returns false and returns a function that wakes it.
