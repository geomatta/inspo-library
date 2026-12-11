# Rolling number: event stream

A card with a BigInt event id. The Previous and Next buttons step the id by one and the digits roll. Built from the "Event stream" example on <https://rolling.kitlangton.dev/>.

The rolling is done by the real library `@kitlangton/rolling-number` by Kit Langton (MIT), <https://github.com/kitlangton/rolling-number>. This folder only wraps it.

## Install

```sh
pnpm add @kitlangton/rolling-number@0.4.1
```

The component imports `@kitlangton/rolling-number/styles.css` once.

## Use

```tsx
<EventStream
  title="Event stream"
  label="Event ID · BigInt"
  initialValue={9007199254740993n}
  previousLabel="← Previous"
  nextLabel="Next →"
/>
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `title` | none | Card heading |
| `label` | none | Label above the number |
| `initialValue` | none | Start value, a `bigint` |
| `previousLabel`, `nextLabel` | none | Button text |
| `previousAriaLabel`, `nextAriaLabel` | text | Accessible names |
| `duration` | 500 | Roll time in ms |
| `motionBlur` | true | Vertical blur on the wheels |
| `locales` | `en-US` | Digit grouping |
| `onChange` | none | Called with the new value |
| `className` | none | Extra classes on the card |

## Test data vs component

The component is layout, style and behaviour. The title, labels and the id `9007199254740993` live in `demo.tsx`.

## Notes

A mouse or touch click animates. Keyboard activation jumps without animation, as in the source. No assets.
