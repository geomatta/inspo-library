# Torph: dimensions

A screen size that morphs between "320 × 240", "640 × 480", "1280 × 720" and "1920 × 1080", with tabular figures and a spring. Built from the "Dimensions" demo on <https://torph.lochie.me/examples>. It uses no plugin.

The morph is done by the real library `torph` by Lochie Axon (MIT), <https://github.com/lochie/torph>. This folder only wraps it.

## Install

```sh
pnpm add torph@0.2.0
```

## Use

```tsx
<Dimensions values={['320 × 240', '640 × 480', '1280 × 720', '1920 × 1080']} pauseLabel="Pause" playLabel="Play" />
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `values` | none | Sizes to step through (use U+00D7, not the letter x) |
| `interval` | 1600 | Time between values in ms |
| `pauseLabel`, `playLabel` | none | Accessible names of the pause button |
| `className` | none | Extra classes |

## Test data vs component

The component is layout, style, tabular figures, the spring, the timer and the pause button. The sizes and labels live in `demo.tsx`.

## Notes

The spring is copied from the source: `{ stiffness: 150, damping: 19, mass: 1.2 }`. The pause button is not in the source (WCAG 2.2.2). Reduced motion holds the first value. No assets. Credit: Torph, MIT, Lochie Axon.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-cycle.ts`: `useCycle(length, interval, paused = false)`: steps an index through 0..length-1 on an interval in ms; holds on item 0 under reduced motion, when paused, or with fewer than two items.
- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
