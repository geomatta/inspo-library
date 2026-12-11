# Torph: relative time

A line that reads "Edited" followed by a relative time. The time cycles from "just now" to "1 hour ago". Letters that two values share stay in place, and only the figure and the plural move. Built from the "RelativeTime" example on <https://torph.lochie.me/examples>. It uses no plugin: the default morph.

The morph is done by the real library `torph` by Lochie Axon (MIT), <https://github.com/lochie/torph>. This folder only wraps it.

## Install

```sh
pnpm add torph@0.2.0
```

## Use

```tsx
import { RelativeTime } from './index';

<RelativeTime label="Edited" items={['just now', '1 min ago', '2 mins ago']} interval={1600} />
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `label` | none | Static text before the morphing part |
| `items` | none | Relative times to cycle through, in order |
| `interval` | 1600 | Time each value stays, in ms |
| `className` | none | Extra classes on the line |

Own CSS variable: `--relative-time-size` (1.125rem, measured from the source).

## Test data vs component

The component is the line, the cycle timer and the reduced motion fallback. The label "Edited" and the six times live in `demo.tsx`.

## Notes

In a real app, feed `items` from a clock instead of a timer: pass one value and change it as time passes. Under reduced motion the line holds the first value. The text colour differs from the source (white on dark) and uses the foreground token. No assets.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-cycle.ts`: `useCycle(length, interval, paused = false)`: steps an index through 0..length-1 on an interval in ms; holds on item 0 under reduced motion, when paused, or with fewer than two items.
- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
