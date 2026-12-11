# Torph: install command

A shell prompt (`$ `) and a line that cycles through `npm i torph`, `pnpm add torph`, `yarn add torph` and `bun add torph`. Each change morphs: shared characters stay, the rest move. Built from the "Install" demo at <https://torph.lochie.me/examples>. It uses the plain `TextMorph` with the default plugin, no extra plugin.

The morph is done by the real library `torph` by Lochie Axon (MIT), <https://github.com/lochie/torph>. This folder only wraps it.

## Install

```sh
pnpm add torph@0.2.0
```

## Use

```tsx
<Install commands={['npm i torph', 'pnpm add torph', 'yarn add torph', 'bun add torph']} />
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `commands` | none | Lines to cycle through, first one shown at rest |
| `interval` | 1600 | Time per line in ms |
| `prompt` | `$ ` | Decorative text before the line |
| `autoplay` | true | False holds on the first line |
| `duration`, `ease` | Torph defaults | Forwarded to `TextMorph` (`ease` may be a string or a spring object) |
| `className` | none | Extra classes |

## Test data vs component

The component is layout, type, prompt, timer and reduced-motion handling. The four commands live in `demo.tsx`.

## Notes

Own variable: `--torph-install-size` (default 1.125rem, measured from the source). Under reduced motion the line holds on the first command. The source text colour is white on a dark page, here it is `color-foreground` on a raised surface. No assets.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
