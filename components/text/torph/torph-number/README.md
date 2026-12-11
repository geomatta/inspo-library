# Torph: number typing

A currency amount that types itself. It types $20, moves the caret before the 2 and inserts a digit, grows to $4,020, then edits to $4.20 and deletes back to $. The digits slide to make room because Torph matches them by caret position. Built from the `ExampleNumber` demo on <https://torph.lochie.me/examples>. It uses the default Torph morph with `cursorIndex`, no plugin.

The morph is done by the real library `torph` by Lochie Axon (MIT), <https://github.com/lochie/torph>. This folder wraps it and adds the caret and the script player.

## Install

```sh
pnpm add torph@0.2.0
```

## Use

```tsx
<NumberTyping
  label="Amount"
  steps={[
    { value: '$', cursor: 1, delay: 0 },
    { value: '$2', cursor: 2, delay: 150 },
  ]}
/>
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `steps` | none | Script of `{ value, cursor, delay }`, played in a loop |
| `label` | none | Optional accessible name for the group |
| `className` | none | Extra classes |

## Test data vs component

The component is layout, caret and script playback. The amounts and timings live in `demo.tsx`.

## Notes

- The caret x is measured from a hidden copy of the text before the caret, in the same font.
- The source had a 1 px caret at 30 percent white. Here it is 1 px in the foreground colour at 55 percent so it stays visible on the light surface.
- Own variables: `--torph-number-size` (2.5 rem), `--torph-number-height` (8 rem), `--torph-number-caret`.
- Under reduced motion the first step is held and the caret does not blink or slide.
- No assets.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
