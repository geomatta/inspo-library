# Torph: delta

A pill badge that cycles through "+2.4%", "-0.8%", "+11.2%", "0.0%" and "-13.6%". The changed characters flash as the figure rises or falls, then fade back. Built from the "Delta" example on <https://torph.lochie.me/examples>. It uses the `trend` plugin.

The morph is done by the real library `torph` 0.2.0 by Lochie Axon (MIT), <https://github.com/lochie/torph>, with its plugin `torph/plugins/trend`. This folder only wraps it.

## Install

```sh
pnpm add torph@0.2.0
```

## Use

```tsx
<Delta value="+2.4%" />
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `value` | none | Signed figure. Use U+2212 for the minus sign |
| `upColor` | library default | Flash colour as the figure rises |
| `downColor` | library default | Flash colour as the figure falls |
| `ease` | `{ stiffness: 150, damping: 19, mass: 1.2 }` | Spring or CSS easing string |
| `className` | none | Extra classes |

## Test data vs component

The component is layout, style and behaviour. The five figures and the 1600 ms cycle live in `demo.tsx`.

## Notes

The trend flash colours come from the library (green up, red down). Set `upColor` and `downColor` to match your palette. Torph keeps a screen reader copy of the text and hides the animated layer from assistive tech. The morph stops under `prefers-reduced-motion`. The colour is not the only signal: the sign is in the text. No assets.
