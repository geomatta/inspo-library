# Torph: squishy number

One figure written four ways: 1,248,392, 1,248K, 1.2M, 1M. A handle squashes the box. The figure squashes with it (and swells the other way), then gives and morphs into the next shorter form. When left alone it squeezes and releases by itself. Built from the "SquishyNumber" demo on <https://torph.lochie.me/examples>. It uses the core `TextMorph`, no plugin.

The morph is done by the real library `torph` by Lochie Axon (MIT), <https://github.com/lochie/torph>. This folder only wraps it. Tap feedback uses `web-haptics` (MIT).

## Install

```sh
pnpm add torph@0.2.0 web-haptics@0.0.6
```

## Use

```tsx
<SquishyNumber forms={['1,248,392', '1,248K', '1.2M', '1M']} label="Width" />
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `forms` | none | Same figure, longest to shortest |
| `floor` | 0.84 | How far a form squashes before it gives |
| `ceiling` | 1.15 | How far the longest form may swell |
| `stiffness`, `damping` | 0.2, 0.62 | Spring per fixed step |
| `interval` | 3400 | Ms between idle moves |
| `label` | none | Accessible name of the handle |
| `className` | none | Extra classes |

## Test data vs component

The component is box, handle, spring, squash and morph wiring. The four forms and the label live in `demo.tsx`.

## Notes

Own variable: `--torph-squishy-number-size` (figure size, default 2rem). The type lives on the measured span, not on the morph inside. Source colours (black box, white text) are replaced by project tokens. Bold is weight 700 as in the source. No assets.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
- `components/text/_shared/use-motion-loop.ts`: `useMotionLoop(setup)`, `FRAME` (1000 / 60) and the `Motion` type (`{ step(): boolean; paint(): void }`): a fixed-step requestAnimationFrame loop that sleeps when `step` returns false and returns a function that wakes it.
- `components/text/_shared/math.ts`: `clamp(value, min, max)`.
