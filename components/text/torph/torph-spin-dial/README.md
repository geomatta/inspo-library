# Torph: spin dial

A round dial with a ring of ticks and a value in the middle ($0 to $500). Turn it with a pointer or flick it: it coasts, bounces at the ends and snaps to a notch. The value morphs with a spring. Built from the "SpinDial" demo at <https://torph.lochie.me/examples>, which passes `ease={{ stiffness: 150, damping: 19, mass: 1.2 }}`. It uses the plain `TextMorph` with the default plugin, no extra plugin.

The morph is done by the real library `torph` by Lochie Axon (MIT), <https://github.com/lochie/torph>. Haptic ticks come from `web-haptics`. This folder wraps both and adds the dial physics.

## Install

```sh
pnpm add torph@0.2.0 web-haptics@0.0.6
```

## Use

```tsx
<SpinDial label="Goal" ease={{ stiffness: 150, damping: 19, mass: 1.2 }} />
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `label` | none | Accessible name of the dial |
| `max` | 500 | Top of the range (bottom is 0), one unit per 7 degrees |
| `format` | `$120` style | Text in the middle and in `aria-valuetext` |
| `ease` | Torph default | String or spring object, forwarded to `TextMorph` |
| `duration` | Torph default | Ignored by Torph when `ease` is a spring |
| `introFlick` | true | One flick on mount that shows a spin-down |
| `onChange` | none | Called with the new value |
| `className` | none | Extra classes on the root |

## Test data vs component

The component is dial, ticks, physics and input. The label "Goal" and the spring values live in `demo.tsx`.

## Notes

Own variables (all in `spin-dial.css`): `--torph-spin-dial-size` (9rem), `-bg`, `-edge`, `-tick`, `-marker`, `-text`, `-focus`, `-value-size` (1.75rem). Source colours were white on black with a yellow marker. Here they map to project tokens. The source had no visible focus ring; one is added. Value weight 700 became `font-weight-semibold`. No assets.
