# Torph: units

Two values side by side that step through four sizes: "819K, 990K, 9.9M, 19.4M" (unit glued) and "910 KB, 1.2 MB, 12 MB, 1.25 GB" (unit after a space). Built from the "Units" demo on <https://torph.lochie.me/examples>. It uses no plugin.

The morph is done by the real library `torph` by Lochie Axon (MIT), <https://github.com/lochie/torph>. This folder only wraps it.

## Install

```sh
pnpm add torph@0.2.0
```

## Use

```tsx
<Units
  glued={['819K', '990K', '9.9M', '19.4M']}
  spaced={['910 KB', '1.2 MB', '12 MB', '1.25 GB']}
  pauseLabel="Pause"
  playLabel="Play"
/>
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `glued` | none | Values with the unit glued to the number |
| `spaced` | none | Values with a space before the unit, same length |
| `separator` | en dash | Text between the columns |
| `interval` | 1600 | Time between values in ms |
| `pauseLabel`, `playLabel` | none | Accessible names of the pause button |
| `className` | none | Extra classes |

## Test data vs component

The component is layout, style, the timer and the pause button. The two value lists and the labels live in `demo.tsx`.

## Notes

The pause button is not in the source. It is there because auto-cycling text needs a way to stop (WCAG 2.2.2). Reduced motion holds the first value. No assets. Credit: Torph, MIT, Lochie Axon.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-cycle.ts`: `useCycle(length, interval, paused = false)`: steps an index through 0..length-1 on an interval in ms; holds on item 0 under reduced motion, when paused, or with fewer than two items.
- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
