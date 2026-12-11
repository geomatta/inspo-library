# Torph: versions

A monospace version number (v1.2.3, v1.3.0, v2.0.0, v2.0.1) that cycles. The characters that change slide in from behind a mask and the rest stay. Built from the "Versions" example on <https://torph.lochie.me/examples>. It uses the `mask` plugin (`torph/plugins/mask`).

The morph is done by the real library `torph` by Lochie Axon (MIT), <https://github.com/lochie/torph>. This folder only wraps it.

## Install

```sh
pnpm add torph@0.2.0
```

## Use

```tsx
import { Versions } from './index';

<Versions items={['v1.2.3', 'v1.3.0', 'v2.0.0']} interval={1400} />
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `items` | none | Version strings to cycle through, in order |
| `interval` | 1400 | Time each value stays, in ms |
| `className` | none | Extra classes on the text |

Own CSS variable: `--versions-size` (1.5rem, measured from the source).

## Test data vs component

The component is the type style, the mask plugin, the cycle timer and the reduced motion fallback. The four version strings live in `demo.tsx`.

## Notes

The plugin array is created once at module level, so the library does not rebuild it on each render. Under reduced motion the text holds the first value. Text colour uses the foreground token (source is white on dark). No assets.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-cycle.ts`: `useCycle(length, interval, paused = false)`: steps an index through 0..length-1 on an interval in ms; holds on item 0 under reduced motion, when paused, or with fewer than two items.
- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
