# Torph: boarding pass (flap)

A boarding pass with a notched stub. The gate, boarding time, seat and origin airport flip letter by letter around a drum, like a departure board, as the pass updates. Built from the "Boarding pass" demo on <https://torph.lochie.me/examples>, which uses the `flap` plugin.

The flipping is done by the real library `torph` by Lochie Axon (MIT), <https://github.com/lochie/torph>. This folder only wraps it.

## Install

```sh
pnpm add torph@0.2.0
```

## Use

```tsx
<BoardingPass
  heading="TA 218 · Fri 12 Dec"
  origin="SYD"
  destination="MEL"
  legs={[
    { at: 0, gate: 'B12', time: '09:40', seat: '14A' },
    { at: 1500, gate: 'C04', time: '09:40', seat: '14A' },
  ]}
  labels={{ gate: 'Gate', boards: 'Boards', seat: 'Seat' }}
/>
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `heading` | none | Small caps line on top |
| `origin`, `destination` | none | Airport codes. `origin` flips when it changes |
| `legs` | none | Timeline `{ at, gate, time, seat }`, `at` in ms |
| `loopDuration` | 4875 | ms of one loop |
| `labels` | none | `{ gate, boards, seat }` |
| `planeLabel` | empty | Accessible name of the plane icon, empty hides it |
| `flapDuration` | 1000 | ms of each flip |
| `className` | none | Extra classes |

## Test data vs component

The component is layout, style, timeline playback and typed props. The flight line, airports, the time-zone lookup (`AIRPORTS`, the viewer's nearest airport) and the legs live in `demo.tsx`.

## Notes

- Timing measured on the live page (2026-12-11): cues about 1 s apart (gate, time, seat), loop about 4.88 s, each flip about 1 s. Adjust with the props.
- The source plane fill is its brand colour. Here it defaults to the accent token.
- Own variables: `--torph-flap-boarding-card`, `--torph-flap-boarding-accent`.
- Under reduced motion the first leg is held.
- No assets. The plane is an inline SVG path from the source demo.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
