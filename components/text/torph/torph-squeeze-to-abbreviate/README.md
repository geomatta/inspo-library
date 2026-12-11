# Torph: squeeze to abbreviate

A time phrase in five forms: "3 hours 24 minutes ago" down to "now". Drag the handle to squeeze the column and the phrase abbreviates to fit, morphing between forms. The type never distorts. When left alone it squeezes and releases by itself. Built from the "SqueezeToAbbreviate" demo on <https://torph.lochie.me/examples>. It uses the core `TextMorph`, no plugin.

The morph is done by the real library `torph` by Lochie Axon (MIT), <https://github.com/lochie/torph>. This folder only wraps it. Tap feedback uses `web-haptics` (MIT).

## Install

```sh
pnpm add torph@0.2.0 web-haptics@0.0.6
```

## Use

```tsx
<SqueezeToAbbreviate
  forms={['3 hours 24 minutes ago', '3 hr 24 min ago', '3h 24m ago', '3h ago', 'now']}
  label="Column width"
/>
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `forms` | none | Same phrase, longest to shortest |
| `stiffness`, `damping` | 0.22, 0.66 | Spring per fixed step |
| `interval` | 3000 | Ms between idle moves |
| `label` | none | Accessible name of the handle |
| `className` | none | Extra classes |

## Test data vs component

The component is column, handle, spring and morph wiring. The five phrases and the label live in `demo.tsx`.

## Notes

The source uses a site-only `ResizeFrame`. It is rebuilt small inside `index.tsx` (sunken cell, border, pill grip) with project tokens, so its look is an approximation. Own variables: `--torph-squeeze-size` (type size, default 1rem) and `--torph-squeeze-height` (default 4rem). No assets.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
- `components/text/_shared/use-motion-loop.ts`: `useMotionLoop(setup)`, `FRAME` (1000 / 60) and the `Motion` type (`{ step(): boolean; paint(): void }`): a fixed-step requestAnimationFrame loop that sleeps when `step` returns false and returns a function that wakes it.
- `components/text/_shared/math.ts`: `clamp(value, min, max)`.
