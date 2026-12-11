# Torph: copy button

A "Copy" button whose label blurs into "Copied" and back every 2 seconds. A click copies optional text, shows "Copied" for 2 seconds, then returns. Built from the "ExampleCopy" demo on <https://torph.lochie.me/examples>. It uses the `blur` plugin (`torph/plugins/blur`).

The morph is done by the real library `torph` by Lochie Axon (MIT), <https://github.com/lochie/torph>. This folder only wraps it.

## Install

```sh
pnpm add torph@0.2.0
```

## Use

```tsx
<Copy copyLabel="Copy" copiedLabel="Copied" textToCopy="pnpm add torph" />
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `copyLabel`, `copiedLabel` | none | The two labels |
| `intervalMs` | 2000 | Time between labels while cycling on its own |
| `autoCycle` | true | Cycle without a click, as the source does; stops at the first click |
| `textToCopy` | none | Written to the clipboard on click |
| `copiedMs` | 2000 | How long "Copied" stays after a click |
| `onCopy` | none | Called on click |
| `className` | none | Extra classes |

## Test data vs component

The component is layout, style and behaviour. The labels "Copy" and "Copied" and the copied text live in `demo.tsx`.

## Notes

The source shows a bare text in a corner block that only cycles. Here it is a real button (44 px minimum), so a click does something. Auto cycling is off under reduced motion. Override the text size with `--torph-copy-size` (default 1rem). No assets.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
