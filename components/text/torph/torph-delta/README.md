# Torph: delta

A pill badge that cycles through "+2.4%", "-0.8%", "+11.2%", "0.0%" and "-13.6%". The changed characters flash as the figure rises or falls, then fade back. Built from the "Delta" example on <https://torph.lochie.me/examples>. It uses the `trend` plugin.

The morph is done by the real library `torph` 0.2.0 by Lochie Axon (MIT), <https://github.com/lochie/torph>, with its plugin `torph/plugins/trend`. This folder only wraps it.

## Install

```sh
pnpm add torph@0.2.0
```

## Use

```tsx
<Delta value="+2.4%" />
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `value` | none | Signed figure. Use U+2212 for the minus sign |
| `upColor` | library default | Flash colour as the figure rises |
| `downColor` | library default | Flash colour as the figure falls |
| `ease` | `{ stiffness: 150, damping: 19, mass: 1.2 }` | Spring or CSS easing string |
| `className` | none | Extra classes |

## Test data vs component

The component is layout, style and behaviour. The five figures and the 1600 ms cycle live in `demo.tsx`.

## Notes

The trend flash colours come from the library (green up, red down). Set `upColor` and `downColor` to match your palette. Torph keeps a screen reader copy of the text and hides the animated layer from assistive tech. The morph stops under `prefers-reduced-motion`. The colour is not the only signal: the sign is in the text. No assets.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-cycle.ts`: `useCycle(length, interval, paused = false)`: steps an index through 0..length-1 on an interval in ms; holds on item 0 under reduced motion, when paused, or with fewer than two items.
- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
