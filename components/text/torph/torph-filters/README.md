# Torph: filters

A filter pill that reads "All Markets", then "Markets (1)", "Markets (2)" and "Markets (3)". Only the changed characters morph. Built from the "Filters" example on <https://torph.lochie.me/examples>. It uses the default Torph morph, no plugin.

The morph is done by the real library `torph` 0.2.0 by Lochie Axon (MIT), <https://github.com/lochie/torph>. This folder only wraps it.

## Install

```sh
pnpm add torph@0.2.0
```

## Use

```tsx
<Filters label={`Markets (${selected.length})`} />
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `label` | none | Text in the pill. Change it and the characters morph |
| `className` | none | Extra classes |

## Test data vs component

The component is layout, style and behaviour. The four labels and the 1500 ms cycle live in `demo.tsx`.

## Notes

Torph keeps a screen reader copy of the text and hides the animated layer from assistive tech. The morph stops under `prefers-reduced-motion`. No assets.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-cycle.ts`: `useCycle(length, interval, paused = false)`: steps an index through 0..length-1 on an interval in ms; holds on item 0 under reduced motion, when paused, or with fewer than two items.
- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
