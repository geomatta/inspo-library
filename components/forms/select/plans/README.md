# Plans with currency select

A billing plans card. A currency select in the header (symbol badge plus the code in the closed control, symbol, name and code in the list) changes every price. Plan prices are ready-made strings, so rounding and number formats stay exact.

Own implementation (React + CSS + Reactive CSS). Credit: the look and behaviour follow the card "Plans" of the pen [<select> with Reactive CSS](https://codepen.io/Maseone/pen/01a22332-7bc9-7302-aea6-b860cb87e6f9) by Pavel Troshkin (@troshkin_pavel). The pen's CSS was used to measure values only; no source code is copied.

## Features
- Real `<select>` and `<option>` elements: accessible, keyboard and forms work.
- Customizable select (`appearance: base-select`): rich closed control and picker, open animation, chevron, check mark.
- Handwritten hint (Gochi Hand) that hides after first use.
- Value change animation, `prefers-reduced-motion` and `forced-colors` support, touch targets of 44px.
- Behaviour (state, events, conditions, live values) is Reactive CSS. Content is typed props. Every visual value is a CSS variable.

## Install and use
1. `pnpm add @reactivecss/core` (0.10.0, MIT).
2. Copy `components/forms/select/_shared/reactive-runtime.tsx` (a client component that calls `start()` once) or inline it.
3. Render `<ReactiveRuntime />` and `<style>{reactiveCss}</style>` inside the component root. The rules live in a TS string (`reactive.ts`), not in a `.css` file, because Next's CSS pipeline can drop `:on()` and `:when()`. Do not minify them.
4. Pass the data as props. Example:

```tsx
<Plans
  title="Plans" subtitle="Billed monthly." note="Prices are examples." hint="pick a currency"
  currencyLabel="Currency" defaultValue="EUR"
  currencies={[{ code: 'GBP', symbol: '£', name: 'Pound sterling' }, { code: 'EUR', symbol: '€', name: 'Euro' }]}
  tiers={[{ name: 'Starter', seats: '1 seat', prices: { GBP: '£9.00', EUR: '€11.00' } }]}
/>
```

## Component and test data
Component: the card layout, the currency select (badge, code, picker), the price rows with settle animation, the handwritten hint, tokens. Test data (only in `demo.tsx`): plan names, seat lines, prices, currency list, titles and notes (for example "Starter", "Team", "Studio", "Billed monthly.").

## Props
```ts
type PlansCurrency = { code: string; symbol: string; name: string };
type PlansTier = { name: string; seats: string; featured?: boolean; prices: Record<string, string> };
type PlansProps = {
  title: string; subtitle: string; note: string; hint: string; currencyLabel: string;
  currencies: PlansCurrency[]; tiers: PlansTier[];
  defaultValue?: string; onValueChange?: (code: string) => void;
  name?: string; className?: string; style?: CSSProperties;
};
```

Reactive rules: see `reactive.ts` and `AI.md`. Plain CSS: all layout, the customizable select, the picker animation, keyframes, reduced motion, forced colors. React: only the `<button><selectedcontent>` hydration pattern (`useSyncExternalStore`), the `onValueChange` callback and the markup.

The reactive parts need JavaScript. Without it the server HTML is a usable native select.

## Customising
Every value is a `--plans-*` custom property defined on the root with the measured default. Override it through the `style` prop (or a parent rule with higher specificity than `[data-plans]`).

```tsx
<Plans style={{ ['--plans-card-radius' as string]: '8px' }} />
```

| Token | Default |
|---|---|
| `--plans-font` | `system-ui, -apple-system, 'Segoe UI', sans-serif` |
| `--plans-ink` | `oklch(0.24 0.01 260)` |
| `--plans-muted` | `oklch(0.5 0.01 260)` |
| `--plans-card-bg` | `oklch(1 0 0)` |
| `--plans-card-border` | `oklch(0.24 0.01 260 / 0.08)` |
| `--plans-card-radius` | `18px` |
| `--plans-card-padding` | `20px` |
| `--plans-card-shadow` | `oklch(0 0 0 / 0.04) 0 1px 2px, oklch(0.3 0.02 260 / 0.07) 0 12px 32px` |
| `--plans-control-bg` | `oklch(1 0 0)` |
| `--plans-control-line` | `oklch(0.24 0.01 260 / 0.16)` |
| `--plans-control-radius` | `12px` |
| `--plans-control-height` | `42px` |
| `--plans-picker-bg` | `oklch(1 0 0)` |
| `--plans-hover` | `oklch(0.24 0.01 260 / 0.06)` |
| `--plans-ico-bg` | `oklch(0.24 0.01 260 / 0.07)` |
| `--plans-focus` | `oklch(0.55 0.17 255)` |
| `--plans-tier-bg` | `oklch(0.97 0.005 85)` |
| `--plans-tier-radius` | `12px` |
| `--plans-best-bg` | `oklch(0.24 0.01 260)` |
| `--plans-best-ink` | `oklch(0.98 0 0)` |
| `--plans-best-muted` | `oklch(0.78 0.01 260)` |
| `--plans-hint-ink` | `oklch(0.52 0.01 260)` |
| `--plans-hint-font` | `'Gochi Hand', 'Comic Sans MS', cursive` |
| `--plans-settle-duration` | `420ms` |
| `--plans-hop-duration` | `320ms` |

## Browser support
Browsers without `appearance: base-select` (everything except Chromium 135+) render a plain native select; the rich option content shows as text. Everything else still works. Do not polyfill.

## Assets
| File (relative to the instance folder) | Origin | Licence |
|---|---|---|
| `assets/chevron.svg` | Source CSS data-URI mask (picker chevron), extracted | not stated |
| `assets/hint-arrow.svg` | Source card markup (inline svg), extracted | not stated |
| `../_assets/fonts/gochi-hand.woff2` | https://fonts.google.com/specimen/Gochi+Hand | SIL OFL 1.1 |
| `../_assets/fonts/fonts.css` | Local @font-face declarations for the family fonts | SIL OFL 1.1 (fonts) |

Fonts are SIL OFL 1.1 from Google Fonts (local woff2 in `components/forms/select/_assets/fonts/`).

## Credit
Source pen: https://codepen.io/Maseone/pen/01a22332-7bc9-7302-aea6-b860cb87e6f9 (author on the page: @troshkin_pavel). Licence of the source: not stated. This component is an own implementation.
