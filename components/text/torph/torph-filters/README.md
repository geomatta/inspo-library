# Torph: filters

A filter pill that reads "All Markets", then "Markets (1)", "Markets (2)" and "Markets (3)". Only the changed characters morph. Built from the "Filters" example on <https://torph.lochie.me/examples>. It uses the default Torph morph, no plugin.

The morph is done by the real library `torph` 0.2.0 by Lochie Axon (MIT), <https://github.com/lochie/torph>. This folder only wraps it.

## Install

```sh
pnpm add torph@0.2.0
```

## Use

```tsx
<Filters label={`Markets (${selected.length})`} />
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `label` | none | Text in the pill. Change it and the characters morph |
| `className` | none | Extra classes |

## Test data vs component

The component is layout, style and behaviour. The four labels and the 1500 ms cycle live in `demo.tsx`.

## Notes

Torph keeps a screen reader copy of the text and hides the animated layer from assistive tech. The morph stops under `prefers-reduced-motion`. No assets.
