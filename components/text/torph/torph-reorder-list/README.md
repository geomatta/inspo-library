# Torph: reorder list

A short list of rows you can drag. Each row shows its position number, and the number morphs as rows trade places. Until you touch it, the list mimes a drag by itself. Built from the "ReorderList" example on <https://torph.lochie.me/examples>. No plugin (default text morph).

The morph is done by the real library `torph` by Lochie Axon (MIT), <https://github.com/lochie/torph>. The drag uses `motion` (`Reorder`) and the haptic tick uses `web-haptics`. This folder only wraps them.

## Install

```sh
pnpm add torph@0.2.0 motion@12.23.12 web-haptics@0.0.6
```

## Use

```tsx
<ReorderList items={['Ambient loops', 'Field recordings', 'Tape hiss']} />
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `items` | none | Row labels in start order |
| `autoPlay` | true | Idle drag mime until the first interaction |
| `className` | none | Extra classes |

## Test data vs component

The component is layout, style, drag, ripple and keyboard behaviour. The track names live in `demo.tsx`.

## Notes

Rows are 44 px high (source 40 px). Idle shuffles are `[from, to]` slot pairs taken modulo the list length, so any list size works (the source list has 3 rows but pairs written for 5). Spring values, ripple delay (25 ms per row of distance), lift (260 ms) and bow (16 px) are copied from the source. Shadow colour is a warm tint instead of black. Styles are in `torph-reorder-list.css`; own variables `--torph-reorder-list-*`. No assets.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
