# Torph: streaming text

A passage that grows one word at a time, like a streamed AI answer. The text sits at the bottom of a 14 rem by 10 rem window and fades out at the top. After the last word it holds for 2.4 seconds and starts over. Built from the "Streaming" demo on <https://torph.lochie.me/examples>. It uses the `mask` plugin (`torph/plugins/mask`).

The morph is done by the real library `torph` by Lochie Axon (MIT), <https://github.com/lochie/torph>. This folder only wraps it.

## Install

```sh
pnpm add torph@0.2.0
```

## Use

```tsx
<Streaming text="One two three four" pauseLabel="Pause" playLabel="Play" />
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `text` | none | The full passage |
| `wordMs` | 110 | Time between words |
| `holdMs` | 2400 | Hold on the finished passage |
| `maxChars` | 28 | Characters per line before a break |
| `pauseLabel`, `playLabel` | none | Names of the pause control |
| `className` | none | Extra classes |

## Test data vs component

The component is layout, style and behaviour. The Canberra passage and the button labels live in `demo.tsx`.

## Notes

`TextMorph` does not wrap lines, so the component inserts the line breaks itself. The source has no pause control; it is added here because the text moves for longer than 5 seconds (WCAG 2.2.2). Under reduced motion the full passage is shown and the control is hidden. CSS variables: `--torph-streaming-width` (14rem), `--torph-streaming-height` (10rem), `--torph-streaming-fade` (3rem), `--torph-streaming-size` (0.9375rem). No assets.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
