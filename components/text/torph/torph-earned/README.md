# Torph: earned

A savings balance of $1,204.42172398 that accrues 4.18% APY and updates every second. Each digit rolls like a car odometer. Built from the "Earned" example on <https://torph.lochie.me/examples>. It uses the `odometer` plugin.

The roll is done by the real library `torph` 0.2.0 by Lochie Axon (MIT), <https://github.com/lochie/torph>, with its plugin `torph/plugins/odometer`. This folder only wraps it and runs the accrual.

## Install

```sh
pnpm add torph@0.2.0
```

## Use

```tsx
<Earned deposit={1204.42172398} apy={0.0418} caption="4.18% APY · accruing every second" />
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `deposit` | none | Starting balance |
| `apy` | none | Yearly rate as a fraction |
| `caption` | none | Text under the figure |
| `prefix` | `$` | Text before the figure |
| `fractionDigits` | 8 | Fraction digits shown |
| `locales` | `en` | Number locale |
| `duration` | 950 | Roll time in ms |
| `ease` | `cubic-bezier(0.42, 0, 0.58, 1)` | CSS easing for the roll |
| `tickMs` | 1000 | Time between updates in ms |
| `className` | none | Extra classes |

## Test data vs component

The component is layout, style, behaviour and the accrual maths. The deposit, the rate and the caption live in `demo.tsx`.

## Notes

The figure starts at the deposit on the server and on the first client paint, then accrues on the client. Under `prefers-reduced-motion` it does not accrue and stays still. Torph keeps a screen reader copy of the text and hides the animated layer from assistive tech. Own variable: `--earned-figure-size` (default 1.5rem). No assets.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
