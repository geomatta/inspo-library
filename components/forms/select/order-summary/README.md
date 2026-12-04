# Order summary select

A receipt card whose delivery choice is a real `<select>`, restyled with the customizable select (`appearance: base-select`). Opening it unfolds the options as paper panels. The shipping line, the total and the arrival note follow the choice.

## Component and test data

| Part | Where |
|---|---|
| Component: receipt layout, torn edge, unfold panels, bound select, live figures, animations | `index.tsx`, `order-summary.css`, `reactive.ts` |
| Test data: title, items, plan names, prices, delivery options, arrival wording | `demo.tsx` only |

`index.tsx` holds no demo text. Every string and number is a prop.

## Features

- Real `<select>` with real `<option>`s: forms, keyboard and screen readers work.
- Receipt look: torn zig-zag bottom edge, dashed rules, double rule above the total, monospace type.
- Unfold animation: panels rotate open one after another (460 ms, 120 ms apart).
- Reactive CSS: the select is bound to a `--shipping` state. The delivery figure, the total and the arrival note are `text:` rules, the figures replay on `:changed(--shipping)`. No React state.
- Reduced motion, forced colours, 46 px high control.

## Install and use

```bash
pnpm add @reactivecss/core
```

1. Copy `components/forms/select/_shared/reactive-runtime.tsx` (or inline it). It calls `start()` from `@reactivecss/core` once.
2. The component renders `<ReactiveRuntime />` and `<style>{createReactiveCss(...)}</style>` inside its root. Keep the rules in a string, not in a `.css` file: Next's CSS pipeline can drop `:when()` and `:on()`. Do not minify them.
3. Pass data as props.

```tsx
import { OrderSummary, type DeliveryOption } from '@/components/forms/select/order-summary';

const options: DeliveryOption[] = [
    { label: 'Post', detail: '3 days', price: 4, arrival: { pattern: "'Arrives by 'EEEE d MMMM", days: 3 } },
    { label: 'Pickup', detail: 'Tomorrow', price: 0, arrival: { pattern: "'Ready on 'EEEE d MMMM", days: 1 } },
];

<OrderSummary
    name="delivery"
    title="Your order"
    subtitle="1 item"
    lines={[{ name: 'Linen apron', price: 32 }]}
    options={options}
    currency="GBP"
    defaultPrice={4}
    labels={{ select: 'Delivery', items: 'Items', delivery: 'Delivery', total: 'Total', free: 'Free' }}
    onValueChange={(option) => console.log(option.price)}
/>
```

## Props

| Prop | Type | Notes |
|---|---|---|
| `title`, `subtitle` | `string` | heading and sub line |
| `lines` | `{ name, price }[]` | order lines; their sum is the items figure |
| `options` | `{ label, detail, price, arrival: { pattern, days } }[]` | delivery choices. The price is the option value, so keep prices unique. `pattern` is a Reactive CSS date pattern, `days` is added to the visitor's date |
| `currency` | `string` | ISO code, for example `GBP` |
| `labels` | `{ select, items, delivery, total, free }` | all UI words |
| `locale` | `string` | default `en-GB`; sets `lang` on the card |
| `name`, `defaultPrice`, `onValueChange` | | form name; first selected price; callback with the option |

Only one card per page: the computed names (`--ship-text`, `--arrive-0`, ...) must be declared once.

## Customising

Set these CSS variables on the card or a parent. Defaults are the measured source values.

| Variable | Default |
|---|---|
| `--order-summary-ink` | `oklch(30% 0.03 55)` |
| `--order-summary-paper` | `oklch(0.975 0.018 85)` |
| `--order-summary-field` | `oklch(1 0 0)` |
| `--order-summary-panel` | `oklch(0.985 0.016 85)` |
| `--order-summary-hover` | `oklch(0.94 0.05 85)` |
| `--order-summary-checked` | `oklch(0.91 0.07 85)` |
| `--order-summary-radius` | `6px` |
| `--order-summary-line` | `oklch(0.3 0.03 55 / 0.3)` |
| `--order-summary-note-line` | `oklch(0.3 0.03 55 / 0.45)` |
| `--order-summary-font` | `ui-monospace, 'SF Mono', Menlo, monospace` |
| `--order-summary-tooth` | `16px` |
| `--order-summary-panels` | `4` (sets the reveal length) |
| `--order-summary-ease` | `cubic-bezier(0.2, 0.7, 0.3, 1)` |
| `--order-summary-figure-duration` | `320ms` |
| `--order-summary-unfold-duration` | `460ms` |
| `--order-summary-unfold-ease` | `cubic-bezier(0.3, 0.9, 0.35, 1.08)` |
| `--order-summary-stagger` | `120ms` |
| `--order-summary-reveal-step` | `120ms` |

## Browser support

`appearance: base-select` is Chromium (Chrome and Edge 135+). The unfold stagger uses `sibling-index()` (Chromium 138+). Other browsers show the same card with a normal native select that has the same options and the same totals.

## Assets

None. The torn edge is a CSS `conic-gradient` mask, the caret is the text character `▾`, and the card uses the system monospace stack (no font file).

| File | Origin | Licence |
|---|---|---|
| (none) | | |

## Credit

Design from the pen "<select> with Reactive CSS": https://codepen.io/Maseone/pen/01a22332-7bc9-7302-aea6-b860cb87e6f9 . Author credit on the page: @troshkin_pavel. This is an own implementation in React and CSS, not the original code.
