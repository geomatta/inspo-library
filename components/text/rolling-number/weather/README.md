# Rolling number: weather

A city temperature (-4.5 degrees C) with minus and plus buttons. Each click moves it by 5 degrees and the digits roll, including across zero. Built from the "Weather" example on <https://rolling.kitlangton.dev/>.

The rolling is done by the real library `@kitlangton/rolling-number` by Kit Langton (MIT), <https://github.com/kitlangton/rolling-number>. This folder only wraps it.

## Install

```sh
pnpm add @kitlangton/rolling-number@0.4.1
```

The component imports `@kitlangton/rolling-number/styles.css` once.

## Use

```tsx
<Weather
  title="Weather"
  city="Reykjavík"
  initialValue={-4.5}
  controlsLabel="Adjust temperature"
  coolLabel="Cool down"
  warmLabel="Warm up"
/>
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `title`, `city` | none | Card heading and label |
| `initialValue` | none | Start temperature in degrees C |
| `step` | 5 | Degrees per click |
| `controlsLabel`, `coolLabel`, `warmLabel` | none | Accessible names |
| `duration` | 500 | Roll time in ms |
| `motionBlur` | true | Vertical blur on the wheels |
| `locales` | `en-US` | Number locale |
| `onChange` | none | Called with the new value |
| `className` | none | Extra classes |

## Test data vs component

The component is layout, style and behaviour. The city, the start value -4.5 and the copy live in `demo.tsx`.

## Notes

The format is `{ style: 'unit', unit: 'celsius', signDisplay: 'exceptZero', minimumFractionDigits: 1, maximumFractionDigits: 1 }`. The tint colours differ from the source (pale blue and pale sand fail contrast on the light surface): they default to project tokens and can be set with `--weather-warm` and `--weather-cool`. No assets.

## Spring

Motion outside the library uses the source's critically damped spring, re-implemented in `../_shared/spring.ts` from the MIT-licensed `src/motion.ts` and `src/track.ts` of <https://github.com/kitlangton/rolling-number> by Kit Langton: x(t) = target + (d + (v + 10 d) t) e^(-10 t), t from 0 to 1 over `duration` (default 500 ms), 49 samples, used as a CSS `linear(...)` easing. Reduced motion turns it off.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/rolling-number/_shared/spring.ts`: `spring`, `springEasing`, `sample`, `animateNow` and `Track`: the source's critically damped spring and its Track helper, re-implemented from the MIT source of @kitlangton/rolling-number (Kit Langton), with the credit in the file header.
