# Torph: action

A pill with a spinner and "Processing Transaction" that swaps every 2 s to a check and "Transaction Safe". The label morphs with Torph (600 ms, `cubic-bezier(0.41, 1.03, 0.6, 1.03)`), the icons cross-fade with a sampled spring, and the label edges fade with a mask. Built from the "ExampleAction" demo on <https://torph.lochie.me/examples>. It uses no plugin.

The morph is done by the real library `torph` by Lochie Axon (MIT), <https://github.com/lochie/torph>. This folder only wraps it.

## Install

```sh
pnpm add torph@0.2.0
```

The component imports `torph-action.css` from its own folder.

## Use

```tsx
<Action labels={['Processing Transaction', 'Transaction Safe']} pauseLabel="Pause" playLabel="Play" />
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `labels` | none | Two labels: index 0 with the spinner, index 1 with the check |
| `interval` | 2000 | Time between states in ms |
| `pauseLabel`, `playLabel` | none | Accessible names of the pause button |
| `className` | none | Extra classes |

## Test data vs component

The component is layout, style, icons, timer and the pause button. The two labels and button names live in `demo.tsx`.

## Notes

Icons are the source's inline SVGs (spinner and check, drawn by the Torph author, no separate licence stated; they ship inside the MIT demo code). The check mark stroke uses the surface token instead of black so it shows in dark theme. The pause button is not in the source (WCAG 2.2.2). Reduced motion holds the first state and stops the spinner. Credit: Torph, MIT, Lochie Axon.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-cycle.ts`: `useCycle(length, interval, paused = false)`: steps an index through 0..length-1 on an interval in ms; holds on item 0 under reduced motion, when paused, or with fewer than two items.
- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
