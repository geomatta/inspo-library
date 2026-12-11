# Torph: download

A pill label that cycles Download, 0% to 100% (digits roll), Downloaded, then resets. A thin track under it fills in step. Built from the "Download" example on <https://torph.lochie.me/examples>. It uses the `odometer` plugin.

The morph is done by the real library `torph` by Lochie Axon (MIT), <https://github.com/lochie/torph>. This folder only wraps it.

## Install

```sh
pnpm add torph@0.2.0
```

## Use

```tsx
<Download idleLabel="Download" doneLabel="Downloaded" progressLabel="Download progress" />
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `idleLabel`, `doneLabel` | none | Labels before and after a run |
| `progressLabel` | none | Accessible name of the progress track |
| `runDuration` | 2000 | Length of one run, ms |
| `tick` | 100 | Progress sampling step, ms |
| `idleDelay` | 900 | Pause before a run, ms |
| `doneDelay` | 1600 | Pause before reset, ms |
| `morphDuration` | 300 | Morph length, ms |
| `morphEase` | `cubic-bezier(0.41, 1.03, 0.6, 1.03)` | Morph easing |
| `className` | none | Extra classes |

## Test data vs component

The component is layout, style and the progress timeline. The label strings live in `demo.tsx`.

## Notes

Progress follows an ease-in-quad curve. Reduced motion holds the idle label. The track is a `progressbar` (the source hid it); this adds a value for assistive tech. Styles are in `torph-download.css`. Own variables: `--torph-download-*`. No assets.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
