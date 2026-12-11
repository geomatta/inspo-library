# Torph: range shove

A two-thumb price range ($32 to $68) with a value bubble on each thumb. Drag the thumbs together and the bubbles squash and lean away from each other instead of overlapping. The digits morph. Built from the "RangeShove" demo at <https://torph.lochie.me/examples>. It uses the plain `TextMorph` with the default plugin, no extra plugin.

The morph is done by the real library `torph` by Lochie Axon (MIT), <https://github.com/lochie/torph>. Haptic ticks come from `web-haptics`. This folder wraps both and adds the physics.

## Install

```sh
pnpm add torph@0.2.0 web-haptics@0.0.6
```

## Use

```tsx
<RangeShove initial={{ lo: 32, hi: 68 }} minLabel="Minimum price" maxLabel="Maximum price" />
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `initial` | none | Start range `{ lo, hi }` |
| `max` | 100 | Top of the range (bottom is 0) |
| `gap` | 8 | Units always held between the thumbs |
| `format` | `$32` style | Text in the bubbles and in `aria-valuetext` |
| `minLabel`, `maxLabel` | none | Accessible names of the two inputs |
| `onChange` | none | Called with `{ lo, hi }` when the user moves a thumb |
| `className` | none | Extra classes on the root |

## Test data vs component

The component is track, bubbles, physics and behaviour. The start range and the two labels live in `demo.tsx`.

## Notes

Own variables (all in `range-shove.css`): `--torph-range-shove-max-width`, `-track`, `-fill`, `-bubble`, `-bubble-text`, `-thumb`, `-thumb-edge`, `-focus`, `-value-size`. Source colours were white on black with a yellow accent. Here they map to project tokens. The source had no visible focus ring; one is added. The source bubble weight was 700, here it is `font-weight-semibold` (the project has no bold token). No assets.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
- `components/text/_shared/use-motion-loop.ts`: `useMotionLoop(setup)`, `FRAME` (1000 / 60) and the `Motion` type (`{ step(): boolean; paint(): void }`): a fixed-step requestAnimationFrame loop that sleeps when `step` returns false and returns a function that wakes it.
