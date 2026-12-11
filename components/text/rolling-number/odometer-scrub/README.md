# Odometer scrub

A number whose wheels follow a slider. Drag the thumb and every input retargets the wheels from their current speed, so the number never restarts. Built from the "Scrub" example ("Odometer, continuous input") on <https://rolling.kitlangton.dev/>.

The rolling is done by the library `@kitlangton/rolling-number` (Kit Langton, MIT, <https://github.com/kitlangton/rolling-number>). This instance wraps it and adds the layout and the slider logic.

## Install

```sh
pnpm add @kitlangton/rolling-number@0.4.1
```

`index.tsx` imports `@kitlangton/rolling-number/styles.css`. Nothing else to import.

## Use

```tsx
<OdometerScrub
    heading="Scrub"
    metricLabel="Odometer"
    hint="Drag freely."
    inputLabel="Distance"
    min={0}
    max={120000}
    defaultValue={48210}
    format={{ style: 'unit', unit: 'kilometer', unitDisplay: 'short', maximumFractionDigits: 0 }}
/>
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `heading`, `metricLabel`, `hint`, `inputLabel` | required | Copy and slider name |
| `min`, `max`, `defaultValue` | required | Slider range and start |
| `step` | 1 | Slider step |
| `format` | none | `Intl.NumberFormat` options |
| `locales` | browser | BCP 47 locale |
| `duration` | 500 | Roll time in ms, capped at 160 (as in the source) |
| `motionBlur` | true | Vertical blur on the wheels |
| `headingAs` | `h2` | `h2`, `h3` or `h4` |
| `onValueChange` | none | Called with the new value |
| `className` | none | Extra classes on the card |

Own CSS variables: `--odometer-scrub-size` (2.25rem), `--odometer-scrub-blur` (2.4).

## Component and test data

`index.tsx` holds layout, style and behaviour. Labels, the range and 48,210 km live in `demo.tsx`.

## Behaviour notes

Only a pointer drag animates. A keyboard step (arrow keys) sets the value at once, as in the source. The pointer flag resets on pointer up, cancel, blur and key down.

## Differences from the source

The slider is 44 px tall for touch (the source input is 20 px). The card surface comes from the demo container and project tokens, not the source's dark page. The slider uses the browser's native range styling with the theme accent colour.

## Assets and licence

No assets. Library licence: MIT.
