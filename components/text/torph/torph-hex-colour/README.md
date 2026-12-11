# Torph: hex colour

A hex code (`#FF0000`) that morphs character by character when you pick another swatch, and is painted in the colour it names. Twelve hue swatches sit below in a four column grid. Built from the "HexColour" demo on <https://torph.lochie.me/examples>. It uses no plugin: the default morph.

The morph is done by the real library `torph` by Lochie Axon (MIT), <https://github.com/lochie/torph>. This folder only wraps it.

## Install

```sh
pnpm add torph@0.2.0
```

## Use

```tsx
<HexColour colours={['#FF0000', '#00FF00', '#0000FF']} groupLabel="Hue" />
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `colours` | none | Hex codes, one swatch each |
| `groupLabel` | none | Accessible name of the swatch group |
| `swatchLabel` | the hex code | Accessible name of one swatch |
| `initialIndex` | 0 | Colour shown first |
| `columns` | 4 | Swatch columns |
| `onChange` | none | Called with the colour and its index |
| `className` | none | Extra classes |

## Test data vs component

The component is layout, style and behaviour. The twelve hue values (computed in `demo.tsx` at fixed saturation and lightness) and the label "Hue" live in `demo.tsx`.

## Notes

Swatch buttons are 44 px (source 28 px); the 28 px swatch is drawn inside. The code is painted in the colour it names, so contrast against the surface depends on the colour (yellow on a light surface is weak). The text is a demonstration of the morph, and each swatch has the hex code as its name. Override the text size with `--torph-hex-colour-size` (default 1.5rem). No assets.
