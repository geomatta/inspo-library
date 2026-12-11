# Torph: sign-in code (slot)

A sign-in code card. Six cells hold the digits. Every few seconds a new code arrives and each cell turns to its new digit through a slot window, one cell after another. A ring in the corner drains over the life of the code. Built from the "Sign-in code" demo on <https://torph.lochie.me/examples>, which uses the `slot` plugin.

The morph is done by the real library `torph` by Lochie Axon (MIT), <https://github.com/lochie/torph>. This folder only wraps it.

## Install

```sh
pnpm add torph@0.2.0
```

## Use

```tsx
<SlotAuth
  title="Your sign-in code"
  codes={['482913', '075264', '731058']}
  timeoutLabel="Code expires soon"
/>
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `title` | none | Heading text |
| `codes` | none | Codes to cycle, same length |
| `timeoutLabel` | none | Accessible name of the ring |
| `codeDuration` | 3500 | ms one code stays |
| `stagger` | 70 | ms between cells |
| `morphDuration` | 900 | ms of each cell's morph |
| `groupAfter` | 3 | Gap after this many digits, 0 for none |
| `autoPlay` | true | Set false to hold one code |
| `className` | none | Extra classes |

## Test data vs component

The component is layout, style and behaviour. The codes, heading and label live in `demo.tsx`.

## Notes

- The source drives timing from a site clock ("beats", not in the examples source). Here one beat is 1000 ms: the source's 3.5 beats per code is 3500 ms and its 0.9 beat morph is 900 ms. Adjust with the props.
- Sizes scale with the container width (880 design units across the card).
- Own variables: `--torph-slot-auth-card`, `--torph-slot-auth-cell`, `--torph-slot-auth-accent`.
- Under reduced motion the first code is held and the ring stays full.
- No assets.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
