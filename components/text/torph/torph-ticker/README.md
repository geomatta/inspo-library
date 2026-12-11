# Torph: ticker

A live sparkline that scrolls left, with two figures under it: "7.2K Requests / min" and "+12.4% vs. last week". A sample lands every 420 ms and the figures morph as they change. Built from the "ExampleTicker" example on <https://torph.lochie.me/examples>. No plugin: default morph, with a spring ease on the percent.

The morph is done by the real library `torph` by Lochie Axon (MIT), <https://github.com/lochie/torph>. This folder only wraps it.

## Install

```sh
pnpm add torph@0.2.0
```

## Use

```tsx
<Ticker
  label="Live traffic"
  baseline={7240}
  initialChange={12.4}
  valueLabel="Requests / min"
  changeLabel="vs. last week"
/>
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `baseline` | none | Figure the series wanders around |
| `initialChange` | none | Start value of the percent |
| `valueLabel`, `changeLabel` | none | Captions |
| `label` | none | Accessible name of the group |
| `className` | none | Extra classes |

## Test data vs component

The component is sampling, drawing, layout and format. The baseline 7240, the start 12.4 and the captions live in `demo.tsx`. The samples are random walks made at run time; the first draw is a fixed sine shape so server and client agree.

## Notes

Colours differ from the source (green `#4ade80` and red `#ff6b6b` on a dark page): they default to project tokens (`--color-step-live`, `--color-danger`, neutral `--color-muted`) and can be set with `--torph-ticker-rising`, `--torph-ticker-falling`, `--torph-ticker-neutral`. The tint is a `color-mix()` from the neutral toward the trend colour. Reduced motion freezes everything on the first frame. No assets.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
