# Torph: resize

A sentence in a frame with a drag handle. As the frame narrows the sentence rewraps and the words morph into their new lines. When left alone the frame cycles through three widths. Built from the "ExampleResize" demo on <https://torph.lochie.me/examples>. It uses the core `TextMorph`, no plugin.

The morph is done by the real library `torph` by Lochie Axon (MIT), <https://github.com/lochie/torph>. This folder only wraps it.

## Install

```sh
pnpm add torph@0.2.0
```

## Use

```tsx
<Resize text="Drag the handle to rewrap this sentence." label="Frame width" />
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `text` | none | Sentence that rewraps |
| `min`, `max` | 68, 208 | Content width range in px |
| `stops` | `[max, 140, min, 140]` | Widths the idle loop visits. Empty turns it off |
| `interval` | 1900 | Ms between idle moves |
| `keyStep` | 16 | Px per arrow key |
| `label` | none | Accessible name of the handle |
| `className` | none | Extra classes |

## Test data vs component

The component is frame, handle, wrapping and morph wiring. The sentence and the handle name live in `demo.tsx`.

## Notes

The source uses a site-only `ResizeFrame` and a `wrap` helper. Both are rebuilt small inside `index.tsx`. The frame look (sunken cell, border, pill grip) is an approximation of the source frame, using project tokens. Torph's root is `white-space: nowrap`, so line breaks are made by `wrap()` and passed as `\n`. A hidden ruler copy of the sentence measures the average character width. No assets.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
- `components/text/_shared/math.ts`: `clamp(value, min, max)`.
