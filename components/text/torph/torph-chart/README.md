# Torph: chart

A twelve-bar chart with a big revenue figure ("$9,210") and a caption ("December revenue"). The figure rolls like an odometer as the active bar changes. It autoplays until you touch it, then follows your pointer or the arrow keys. Built from the "ExampleChart" example on <https://torph.lochie.me/examples>. It uses the `odometer` plugin (`torph/plugins/odometer`).

The morph is done by the real library `torph` by Lochie Axon (MIT), <https://github.com/lochie/torph>. This folder only wraps it.

## Install

```sh
pnpm add torph@0.2.0
```

## Use

```tsx
<Chart
  data={[{ label: 'January', value: 4120 }, { label: 'February', value: 3840 }]}
  formatValue={(item) => `$${item.value.toLocaleString('en')}`}
  formatCaption={(item) => `${item.label} revenue`}
  sliderLabel="Month"
/>
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `data` | none | Bars, `{ label, value }` |
| `formatValue` | none | Text of the readout for one item |
| `formatCaption` | none | Text of the caption for one item |
| `sliderLabel` | none | Accessible name of the bar slider |
| `interval` | 1100 | Milliseconds between autoplay steps |
| `className` | none | Extra classes |

## Test data vs component

The component is bars, scrub, keyboard, autoplay and the plugin. The twelve months, the values, the `$` format and the captions live in `demo.tsx`.

## Notes

Bar colours differ from the source (white on dark): active bar defaults to `--color-foreground`, others to `--color-border`; set `--torph-chart-active` and `--torph-chart-bar` to change them. Active bar fades in 150 ms. Spring `{ stiffness: 150, damping: 19, mass: 1.2 }` and caption `duration` 100 are copied from the source. Pointer move scrubs for mouse and pen; touch selects on tap so the page can scroll. No assets.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
