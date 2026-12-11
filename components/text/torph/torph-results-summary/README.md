# Torph: results summary

A sentence ("Showing 24 of 1,208 results") that steps through four states every 2 seconds. Only the changed figures move; the rest of the sentence stays. Built from the "ResultsSummary" example on <https://torph.lochie.me/examples>. No plugin: it uses the default morph with a spring ease.

The morph is done by the real library `torph` by Lochie Axon (MIT), <https://github.com/lochie/torph>. This folder only wraps it.

## Install

```sh
pnpm add torph@0.2.0
```

## Use

```tsx
<ResultsSummary
  items={[{ shown: 24, total: 1208 }, { shown: 12, total: 47 }]}
  format={({ shown, total }) => `Showing ${shown} of ${total.toLocaleString('en')} results`}
/>
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `items` | none | States to step through, `{ shown, total }` |
| `format` | none | Builds the sentence for one state |
| `interval` | 2000 | Milliseconds between states |
| `className` | none | Extra classes |

## Test data vs component

The component is layout, type, cycle and the spring. The four states and the sentence live in `demo.tsx`.

## Notes

Spring is `{ stiffness: 150, damping: 19, mass: 1.2 }`, copied from the source. Own variable: `--torph-results-summary-size` (default 1.125rem, measured from the source). Reduced motion stops the cycle on the first state. No assets.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
