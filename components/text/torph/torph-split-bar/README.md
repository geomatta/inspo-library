# Torph: split bar

A budget of $1,000 split in two. Drag the grip and both amounts morph as they change. When left alone the bar cycles through preset splits. Built from the "SplitBar" demo on <https://torph.lochie.me/examples>. It uses the core `TextMorph`, no plugin.

The morph is done by the real library `torph` by Lochie Axon (MIT), <https://github.com/lochie/torph>. This folder only wraps it. Tap feedback uses `web-haptics` (MIT).

## Install

```sh
pnpm add torph@0.2.0 web-haptics@0.0.6
```

## Use

```tsx
<SplitBar budget={1000} splits={[0.64, 0.28, 0.5, 0.83]} label="Split" />
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `budget` | none | Total shared between both sides |
| `initialSplit` | first of `splits`, else 0.5 | Left share at start, 0 to 1 |
| `splits` | `[]` | Left shares the idle loop visits. Empty turns the loop off |
| `minShare` | 0.14 | Smallest share of either side |
| `interval` | 2600 | Ms between idle moves |
| `format` | dollar sign plus grouped digits | Amount to text |
| `label` | none | Accessible name of the grip and the group |
| `className` | none | Extra classes |

## Test data vs component

The component is layout, style, spring, drag and the morph wiring. The budget 1000, the four splits and the label live in `demo.tsx`.

## Notes

Own variable: `--torph-split-bar-size` (value size, default 1.375rem). Source colours (green and dark grey with black and white text) are replaced by project tokens: accent and border surfaces. Bold is weight 700 as in the source. No assets.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
- `components/text/_shared/use-motion-loop.ts`: `useMotionLoop(setup)`, `FRAME` (1000 / 60) and the `Motion` type (`{ step(): boolean; paint(): void }`): a fixed-step requestAnimationFrame loop that sleeps when `step` returns false and returns a function that wakes it.
- `components/text/_shared/math.ts`: `clamp(value, min, max)`.
