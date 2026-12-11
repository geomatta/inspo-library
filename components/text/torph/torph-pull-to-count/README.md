# Torph: pull to count

A chip on a short rail. Drag it sideways like a rubber band and hold: the number counts up or down, faster the further you pull. Let go and the chip springs back. Built from the "PullToCount" example on <https://torph.lochie.me/examples>. No plugin (default text morph).

The morph is done by the real library `torph` by Lochie Axon (MIT), <https://github.com/lochie/torph>. The haptic tick uses `web-haptics`. This folder only wraps them.

## Install

```sh
pnpm add torph@0.2.0 web-haptics@0.0.6
```

## Use

```tsx
<PullToCount label="Quantity" />
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `label` | none | Accessible name of the counter |
| `min` | -199 | Lowest value |
| `max` | 999 | Highest value |
| `onChange` | none | Called with the new value |
| `className` | none | Extra classes |

## Test data vs component

The component is layout, style and physics. The label "Quantity" lives in `demo.tsx`.

## Notes

Physics copied from the source: travel limit 74 px (tanh rubber band), rate 30 units per second at a full pull, spring stiffness 0.3, damping 0.55, intro nudge 34 px. The chip is 44 px tall at minimum. Styles are in `torph-pull-to-count.css`; own variables `--torph-pull-to-count-*`. No assets.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
- `components/text/_shared/use-motion-loop.ts`: `useMotionLoop(setup)`, `FRAME` (1000 / 60) and the `Motion` type (`{ step(): boolean; paint(): void }`): a fixed-step requestAnimationFrame loop that sleeps when `step` returns false and returns a function that wakes it.
- `components/text/_shared/math.ts`: `clamp(value, min, max)`.
