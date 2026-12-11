# Torph: wallet

A pill whose label morphs through "Connect wallet", "Connecting...", a short address and a name. From the address state on, an avatar grows in before the label. Built from the "Wallet" example on <https://torph.lochie.me/examples>. It uses the default Torph morph, no plugin.

The text morph is done by the real library `torph` 0.2.0 by Lochie Axon (MIT), <https://github.com/lochie/torph>. The avatar uses `motion` (`AnimatePresence`). This folder only wraps them.

## Install

```sh
pnpm add torph@0.2.0 motion@12.23.12
```

## Use

```tsx
<Wallet label="lochie.eth" avatarSrc="/avatar.png" />
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `label` | none | Text in the pill. Change it and the characters morph |
| `avatarSrc` | none | Set to show the avatar, unset to hide it |
| `avatarSize` | 20 | Avatar size in px |
| `avatarDuration` | 0.2 | Avatar enter and exit time in s |
| `className` | none | Extra classes |

## Test data vs component

The component is layout, style and behaviour. The four states, the timing and the placeholder avatar live in `demo.tsx`. The source used a remote photo; the demo uses a neutral inline SVG instead.

## Notes

Torph keeps a screen reader copy of the text and hides the animated layer from assistive tech. The morph and the avatar stop animating under `prefers-reduced-motion`. The `web-haptics` package is not used by this example.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-cycle.ts`: `useCycle(length, interval, paused = false)`: steps an index through 0..length-1 on an interval in ms; holds on item 0 under reduced motion, when paused, or with fewer than two items.
- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
