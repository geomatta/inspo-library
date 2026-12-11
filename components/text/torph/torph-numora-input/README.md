# Torph: numora input

An amount field. A transparent `<input>` formatted by `numora` sits over a `TextMorph` that renders the same value, so the digits morph as numora groups and rounds them. It types `1234567.89` by itself, holds, clears and repeats until you press a key or tap it. Built from the "NumoraField" demo on <https://torph.lochie.me/examples>. It uses no plugin (default morph) and the `cursorIndex` prop of `TextMorph`.

The morph is done by the real library `torph` by Lochie Axon (MIT), <https://github.com/lochie/torph>. Formatting is done by `numora` (<https://github.com/numora/numora>). This folder only wraps them.

## Install

```sh
pnpm add torph@0.2.0 numora@5.0.0
```

## Use

```tsx
<NumoraField label="Amount" script="1234567.89" />
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `label` | none | Accessible name of the input |
| `script` | none | Raw value typed by itself until the user takes over; omit for a plain field |
| `typeMs` | 220 | Time per typed character |
| `holdMs` | 1800 | Hold on the finished value before it restarts |
| `decimalMaxLength` | 2 | Decimal places numora accepts |
| `emptyText` | "0" | Dimmed text while empty |
| `className` | none | Extra classes |

## Test data vs component

The component is layout, style and behaviour. The label "Amount" and the script `1234567.89` live in `demo.tsx`.

## Notes

The display uses the runtime locale for grouping (numora `locale: true`), so the separators follow the visitor. The visible text is `aria-hidden` and the input carries the label, so a screen reader reads the real field. The source underline was 1 px with a project colour; here it is 2 px accent on focus. CSS variable: `--torph-numora-input-size` (1.75rem). No assets.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
