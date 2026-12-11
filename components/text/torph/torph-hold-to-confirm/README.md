# Torph: hold to confirm

A button you press and hold. A fill grows across it and the label morphs through "Hold to Delete", "Holding to Delete", "Deleting" and "Deleted". Let go early and the fill drains. Built from the "HoldToConfirm" example on <https://torph.lochie.me/examples>. It uses no plugin: the default morph. It also uses `web-haptics` for a tap on each label step, as the source does.

The morph is done by the real library `torph` by Lochie Axon (MIT), <https://github.com/lochie/torph>. This folder only wraps it.

## Install

```sh
pnpm add torph@0.2.0 web-haptics@0.0.6
```

## Use

```tsx
import { HoldToConfirm } from './index';

<HoldToConfirm
  steps={[
    { at: 0, label: 'Hold to Delete' },
    { at: 0.12, label: 'Holding to Delete' },
    { at: 0.62, label: 'Deleting' },
    { at: 1, label: 'Deleted' },
  ]}
  onConfirm={() => console.log('confirmed')}
/>
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `steps` | none | Labels by progress (0 to 1), first entry `at: 0` |
| `holdFrames` | 200 | Frames at 60 per second for a full fill (about 3.3 s) |
| `releaseRate` | 0.14 | Progress lost per frame when let go early |
| `restFrames` | 70 | Frames the finished state stays |
| `autoHoldEvery` | 0 | Demo only: hold by itself every N ms until touched |
| `onConfirm` | none | Called each time the fill completes |
| `className` | none | Extra classes on the button |

Own CSS variables: `--hold-to-confirm-fill` (fill colour, default danger token at 35 percent), `--hold-to-confirm-size` (0.9375rem), `--hold-to-confirm-radius` (0.875rem).

## Test data vs component

The component is the hold logic, the fill, the press scale and the haptics. The four labels and the 4600 ms auto hold live in `demo.tsx`.

## Notes

The fill colour differs from the source (dark button, solid coral fill, white label). The default is a translucent danger tint so the dark label keeps contrast at every progress. The source corner shape (superellipse) is not copied: it is not widely supported. The button has a 44 px minimum height. Haptics only fire on devices that support them. No assets.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
- `components/text/_shared/use-motion-loop.ts`: `useMotionLoop(setup)`, `FRAME` (1000 / 60) and the `Motion` type (`{ step(): boolean; paint(): void }`): a fixed-step requestAnimationFrame loop that sleeps when `step` returns false and returns a function that wakes it.
