# Rolling invoice total

A small invoice card: a document line, a total whose digits roll, and a currency switch. Changing the currency rolls the symbol and digits to the new format. Built from the "Invoice" example on <https://rolling.kitlangton.dev/>.

The rolling is done by the library `@kitlangton/rolling-number` (Kit Langton, MIT, <https://github.com/kitlangton/rolling-number>). This instance wraps it and adds the layout and the switch.

## Install

```sh
pnpm add @kitlangton/rolling-number@0.4.1
```

`index.tsx` imports `@kitlangton/rolling-number/styles.css` and `invoice.css`. Nothing else to import.

## Use

```tsx
<Invoice
    heading="Invoice"
    title="INV-0042"
    description="Design services"
    totalLabel="Total"
    amount={1987.65}
    currencies={['USD', 'EUR', 'JPY', 'GBP']}
    switchLabel="Invoice currency"
/>
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `heading` | required | Card heading |
| `title`, `description` | required | Document lines |
| `totalLabel` | required | Label above the total |
| `amount` | required | Number that rolls |
| `currencies` | required | ISO 4217 codes in the switch |
| `defaultCurrency` | first code | Code selected at start |
| `switchLabel` | required | Accessible name of the switch |
| `locales` | browser | BCP 47 locale |
| `duration` | 500 | Roll time in ms |
| `motionBlur` | true | Vertical blur on the wheels |
| `headingAs` | `h2` | `h2`, `h3` or `h4` |
| `onCurrencyChange` | none | Called with the new code |
| `className` | none | Extra classes on the card |

Own CSS variables: `--invoice-total-size` (1.875rem), `--invoice-segment-height` (2.75rem), `--invoice-duration` (set from `duration`).

## Component and test data

`index.tsx` holds layout, style and behaviour. All names, numbers and labels (INV-0042, Design services, 1987.65, the four codes) live in `demo.tsx`.

## Differences from the source

Currency buttons are 44 px tall for touch (the source uses 28 px). The card surface comes from the demo container and project tokens, not the source's dark page.

## Assets and licence

No assets. The document icon is an inline SVG line drawing written for this instance. Library licence: MIT.

## Spring

Motion outside the library uses the source's critically damped spring, re-implemented in `../_shared/spring.ts` from the MIT-licensed `src/motion.ts` and `src/track.ts` of <https://github.com/kitlangton/rolling-number> by Kit Langton: x(t) = target + (d + (v + 10 d) t) e^(-10 t), t from 0 to 1 over `duration` (default 500 ms), 49 samples, used as a CSS `linear(...)` easing. Reduced motion turns it off.

## Shared files

This instance imports helpers from shared folders instead of copying them into every instance. Copy these files with it (keep the relative paths, or fix the import paths):

- `components/text/rolling-number/_shared/spring.ts`: `spring`, `springEasing`, `sample`, `animateNow` and `Track`: the source's critically damped spring and its Track helper, re-implemented from the MIT source of @kitlangton/rolling-number (Kit Langton), with the credit in the file header.
