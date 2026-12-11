# Torph: slosh gauge

A tank with a liquid level and a percentage in the middle. The level springs to its target and the surface rings like water. The percentage morphs with Torph. Drag or tap the tank to set the level. Built from the `SloshGauge` demo on <https://torph.lochie.me/examples>. It uses the default Torph morph, no plugin.

The morph is done by the real library `torph` by Lochie Axon (MIT), <https://github.com/lochie/torph>. This folder wraps it and adds the spring, the wave and the input.

## Install

```sh
pnpm add torph@0.2.0
```

## Use

```tsx
<SloshGauge label="Fill" levels={[0.72, 0.52, 0.95, 0.46]} />
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `label` | none | Accessible name of the slider |
| `levels` | none | Levels 0 to 1 it fills to in turn, first is the start |
| `fillEvery` | 2600 | ms between automatic fills. Stops after user input |
| `keyStep` | 0.05 | Keyboard step as a fraction |
| `onChange` | none | Called with the new level 0 to 1 |
| `className` | none | Extra classes |

## Test data vs component

The component is layout, spring physics, wave, input and typed props. The levels and label live in `demo.tsx`.

## Notes

- Spring constants are copied from the source: stiffness 0.09, damping 0.82, wave stiffness 0.16, damping 0.9, drive 0.55, speed 0.24, 24 surface points, fixed 60 Hz steps, parked at rest.
- The value is drawn twice. The second copy is aria-hidden and clipped to the liquid surface each frame so digits over the liquid use `--torph-slosh-gauge-ink-over`.
- The source value layers had no `pointer-events: none`; here they do, so the tank gets the pointer.
- Own variables: `--torph-slosh-gauge-tank`, `--torph-slosh-gauge-liquid`, `--torph-slosh-gauge-ink`, `--torph-slosh-gauge-ink-over`, `--torph-slosh-gauge-height`, `--torph-slosh-gauge-value-size`.
- Under reduced motion the level jumps and the auto fill is off.
- No assets.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/_shared/use-prefers-reduced-motion.ts`: `usePrefersReducedMotion()`: returns true while the user asks for reduced motion (media query `(prefers-reduced-motion: reduce)`, updates on change, starts false so server and client markup match).
- `components/text/_shared/use-motion-loop.ts`: `useMotionLoop(setup)`, `FRAME` (1000 / 60) and the `Motion` type (`{ step(): boolean; paint(): void }`): a fixed-step requestAnimationFrame loop that sleeps when `step` returns false and returns a function that wakes it.
- `components/text/_shared/math.ts`: `clamp(value, min, max)`.
