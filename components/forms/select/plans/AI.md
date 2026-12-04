# Plans with currency select: AI spec

Exact specification of the instance in `components/forms/select/plans/`. Source look: card of the pen https://codepen.io/Maseone/pen/01a22332-7bc9-7302-aea6-b860cb87e6f9. The card is driven by Reactive CSS rules (see Reactive rules).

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

## Reactive rules (`reactive.ts`)
State belongs to the element that declares it. Descendants read it. Every selector is scoped under `[data-plans]`.

| State or rule | Declared as | Changed by | Used for |
|---|---|---|---|
| `--cur` on the card | `state(attr(data-currency))` | select `change` event: `set(event(value))` | Which amount shows, hop and settle animations |
| `--tried` on the card | `state(false)` | same `change` event: `set(true)` | `:when(--tried)` hides the hint |
| `--code` on each amount | `state(attr(data-code))` | - | `:when(--code == --cur)` shows the amount of the chosen currency |
| `--ready` on the card | `state(true, bind(data-ready))` | - | Writes `data-ready`, so plain CSS shows the default currency before the runtime starts |
| animations | - | `:changed(--cur)` | Price settle and closed-control hop (keyframes in CSS) |

Plain CSS: all layout, the customizable select, the picker animation, keyframes, reduced motion, forced colors. React: only the `<button><selectedcontent>` hydration pattern (`useSyncExternalStore`), the `onValueChange` callback and the markup.

```css
@reactivecss/core`).
 * Kept in a TS string on purpose: Next's CSS pipeline can drop `:on()` and `:when()`.
 * Render it as `<style>{reactiveCss}</style>` next to `<ReactiveRuntime />`.
 * Do not minify: an empty rule can be meaningful to the runtime.
 */
export const reactiveCss = `
[data-plans] {
    --cur: state(attr(data-currency));
    --tried: state(false);
    --ready: state(true, bind(data-ready));
}

[data-plans] [data-part="select"]:on(change) {
    --cur: set(event(value));
    --tried: set(true);
}

[data-plans] [data-part="amount"] {
    --code: state(attr(data-code));
}

[data-plans] [data-part="amount"]:when(--code == --cur) {
    display: inline;
}

[data-plans]:changed(--cur) [data-part="price"] {
    animation: plans-settle var(--plans-settle-duration) cubic-bezier(0.2, 0.9, 0.3, 1) 1;
}

[data-plans]:changed(--cur) selectedcontent {
    animation: plans-hop var(--plans-hop-duration) cubic-bezier(0.2, 0.7, 0.3, 1) 1;
}

[data-plans]:when(--tried) [data-part="hint"] {
    opacity: 0;
    translate: 8px;
}
```

## Anatomy
1. `article[data-plans]` root.
2. `header[data-part=head]`: title block (`h2`, `p[data-part=sub]`), `select[data-part=select]`, hint `p[data-part=hint]` (absolutely placed in the header).
3. `ul[data-part=tiers]` (`aria-live="polite"`): one `li[data-part=tier]` per plan with `b` (name), `span[data-part=seat]`, `span[data-part=price]` (one `span[data-part=amount][data-code]` per currency inside). The featured plan has `data-best`.
4. `p[data-part=note]`.
Option content: `span[data-part=ico]` (symbol), `span[data-part=txt]` with `name` and `desc` (code) spans.

## Measured values
### Card
- Root element `<article data-plans>`: padding 20px, border 1px `oklch(0.24 0.01 260 / 0.08)`, radius 18px, background white, shadow `oklch(0 0 0 / 0.04) 0 1px 2px, oklch(0.3 0.02 260 / 0.07) 0 12px 32px`.
- Text: `system-ui, -apple-system, 'Segoe UI', sans-serif`, 15px / 1.5, weight 400, ink `oklch(0.24 0.01 260)`, antialiased.
- Title `h2`: 17px, weight 650, letter-spacing -0.01em, margin 0. Sub line: 13px, `oklch(0.5 0.01 260)`, margin 2px 0 0.
- Header: flex, space-between, gap 12px, margin-bottom 16px.

### Select (customizable select, `appearance: base-select`)
- Closed control: inline-flex, gap 10px, min-height 42px (44px on `pointer: coarse`), padding 5px 12px 5px 7px, border 1px `oklch(0.24 0.01 260 / 0.16)`, radius 12px, white background, shadow `oklch(0 0 0 / 0.06) 0 1px 2px`, line-height 1.25, cursor pointer.
- Transitions: border-color 150ms, box-shadow 150ms, background-color 250ms, color 250ms.
- Hover: border colour mixed 25% towards currentcolor (oklch). Focus-visible: outline 2px `oklch(0.55 0.17 255)`, offset 2px. Open: ring `0 0 0 4px` of the focus colour at 18%.
- `<button>` inside the select is `display: contents`. `<selectedcontent>` is inline-flex, gap 9px, align center.
- Chevron (`::picker-icon`): 10x6px, `assets/chevron.svg` as a mask on `currentcolor`, opacity 0.5, margin-inline-start auto; rotates 180deg when open, 300ms `cubic-bezier(0.3, 1.5, 0.5, 1)`.
- Picker (`::picker(select)`): margin-block 6px, padding 5px, border 1px `oklch(0.24 0.01 260 / 0.1)`, radius 15px (control radius + 3), shadow `oklch(0.2 0.02 260 / 0.18) 0 14px 36px, oklch(0.2 0.02 260 / 0.08) 0 2px 6px`.
- Picker motion: closed = opacity 0, translate 0 -6px, scale 0.96, origin 50% 0. Open = 1, 0, 1. Transitions: opacity 160ms; translate and scale 260ms `cubic-bezier(0.2, 1.2, 0.4, 1)`; `display` and `overlay` 260ms allow-discrete. `@starting-style` repeats the closed values.
- Options: flex, gap 10px, min-height 40px, padding 6px 30px 6px 7px, radius 9px (control radius - 3), hover and focus background `oklch(0.24 0.01 260 / 0.06)`, background transition 120ms. Checked: weight 600. `::checkmark`: absolute, inset-inline-end 10px, focus colour, weight 700.
- Option entrance when the picker opens: 280ms `cubic-bezier(0.2, 0.9, 0.3, 1)`, `backwards`, from opacity 0 and translate 0 -4px, delay 24ms x option index (index set inline as `--i`, first option 0).
- Round badge `[data-part='ico']`: 28px circle, font `600 13px / 1 system-ui`. `desc` line: 12px, weight 400, opacity 0.6.
- Change feedback ("hop"): when the value changes the chosen content (`selectedcontent`) animates opacity 0.2 -> 1 and translate `0 7px` -> `0 0`, 320ms `cubic-bezier(0.2, 0.7, 0.3, 1)` (a Reactive CSS `:changed()` rule starts the keyframes; no animation under reduced motion).

### Handwritten hint
- Font `'Gochi Hand', 'Comic Sans MS', cursive` (local woff2), `clamp(21px, 3.2vmin, 26px) / 1`, colour `oklch(0.52 0.01 260)`, no wrap, `pointer-events: none`, `aria-hidden`.
- Arrow: `assets/hint-arrow.svg` path drawn inline (`viewBox 0 0 50 100`, stroke currentcolor 2.2px, round caps and joins, non-scaling stroke). Bobs 2.4s ease-in-out infinite via `translate` to `--bob`.
- Hides with opacity 0 and a small translate over 500ms after the first change.

### Plans specifics
- Closed control shows only the symbol badge (font-size 14px) and the code: `selectedcontent [data-part=name]` is hidden; `selectedcontent [data-part=desc]` is shown as block, font-size inherit (15px), weight 600, opacity 1.
- Tiers list: grid, gap 8px. Row: grid `"name price" "seat price" / 1fr auto`, column-gap 12px, padding 12px 14px, radius 12px, background `oklch(0.97 0.005 85)`, align center. Name: weight 600. Seat line: 13px, muted.
- Featured row: background `oklch(0.24 0.01 260)`, text `oklch(0.98 0 0)`, seat line `oklch(0.78 0.01 260)`.
- Price: system-ui, 22px, weight 650, line-height 1, letter-spacing -0.02em, tabular numbers.
- Note: 13px muted, margin-top 12px.
- Price settle: when the currency changes, every price plays `opacity 0, translate 0 -8px` -> rest, 420ms `cubic-bezier(0.2, 0.9, 0.3, 1)` (a `:changed(--cur)` rule starts the keyframes).
- Hint "pick a currency": absolute in the header, `inset: 10px 136px auto auto`, tilt -2deg, bob `3px 0`; arrow svg `inset: 2px -24px auto auto`, height 18px, rotate 78deg. Under 480px wide: font-size 20px, top 4px. After the first change: opacity 0, translate 8px.
- Test data (demo.tsx only): Default prices (GBP / EUR / USD / JPY / SEK / INR): Starter 9 -> £9.00, €11.00, $12.00, ¥1,780, SEK 125.00 (non-breaking space), ₹1,010.00. Team 29 -> £29.00, €34.00, $38.00, ¥5,740, SEK 403.00, ₹3,250.00. Studio 79 -> £79.00, €92.00, $104.00, ¥15,640, SEK 1,098.00, ₹8,850.00. (Example rates: EUR 1.17, USD 1.31, JPY 198, SEK 13.9, INR 112, rounded.)
- Test data (demo.tsx only): Default selection EUR. Currencies listed GBP, EUR, USD, JPY, SEK, INR. Symbols: £ € $ ¥ kr ₹.
- Test data (demo.tsx only): Copy: "Plans", "Billed monthly.", "Starter / 1 seat, 5 projects", "Team / 10 seats, unlimited projects", "Studio / 50 seats, roles and audit log", "Converted from pounds at example rates, rounded."

## Behaviour
- Choosing a currency (the `change` event) sets `--cur` on the card. The matching `amount` of each price shows (`:when(--code == --cur)`), the closed control plays the hop, prices settle, and the hint hides for good (`--tried`).
- Picker position is native (anchored under the control; it flips to the right edge when the card is narrow).

## States
| State | Look |
|---|---|
| Rest | White control, shadow `0 1px 2px`. |
| Hover | Border mixes 25% towards the text colour. |
| Focus-visible | 2px focus outline, offset 2px. |
| Open | 4px ring (focus colour 18%), chevron up, picker animates in, options stagger. |
| Option hover/focus | Hover background. |
| Option checked | Weight 600, check mark (grid variant: tinted row). |
| Unsupported browser | Plain native select, same options. |

## Accessibility contract
- Real `<select>` with real `<option>` elements: label (`aria-label`), keyboard (arrows, Home/End, type-ahead, Enter, Space, Escape), forms (`name`, `value`, `FormData`) and screen readers work as with any native select.
- Card is an `<article>` labelled by its `<h2>`. Decorative badges, dots and hints are `aria-hidden`; the real text stays in the option content.
- Focus is always visible (2px outline, offset 2px, 3:1 against the card). Hover is never the only way to reach anything.
- `prefers-reduced-motion: reduce`: no picker, chevron, option, hint or colour transitions, and no hop animation.
- `forced-colors: active`: system colours for card border, control, picker and the checked row; swatches keep their colour (`forced-color-adjust: none`).
- Tap targets: control min-height 44px on touch devices; options are 40px tall inside a picker that the browser lays out for touch.

## Mobile and touch
- Control min-height 44px on `(pointer: coarse)`. No hover-only behaviour. The picker is the browser's own popover (light dismiss, Escape).
- Width follows the container (the demo uses 444px, the original card width); it works at 375px.

## SEO, GEO, optimization
- Dependencies: React and `@reactivecss/core@0.10.0`. One small client island; CSS file scoped by `[data-plans]`.
- No per-frame JS. All motion is CSS (`transform`-like properties: `translate`, `scale`, `rotate`, `opacity`) or a Reactive CSS rule that starts a keyframe animation on change.
- Hydration: the browser fills `<selectedcontent>` before React hydrates, so the `<button><selectedcontent/></button>` pair renders after hydration only (`useSyncExternalStore`). Server HTML and non-Chromium browsers get a plain native select with the same options.
- SEO: semantic `article`, `h2`, `ul`/`li` and real text in the DOM (also in non-selected options). No layout shift: the card has fixed paddings and the clock/price slots keep their size.
- GEO: plain factual text, one `h2` per card, stable option values. No JSON-LD hook (no schema.org type fits).

## Edge cases
- A currency without a price in a tier renders an empty price: always provide every code in `prices`.
- Long currency names truncate by the picker's own width: keep names short.
- Two instances on one page are independent (no global ids).

## Do not change
- Keep real `<option>` elements inside the `<select>` (the picker content is those options).
- Render `<button><selectedcontent/></button>` after hydration only.
- Write `select:open::picker(select)`, not `::picker(select):popover-open` (Next's CSS parser rejects it). Keep base-select rules inside `@supports (appearance: base-select)`.
- Style custom parts through `data-part` / `data-*` attributes, not invented class names.

## Tokens
Defined on `[data-plans]` (the CSS file is the source of truth):
- `--plans-font`: `system-ui, -apple-system, 'Segoe UI', sans-serif`
- `--plans-ink`: `oklch(0.24 0.01 260)`
- `--plans-muted`: `oklch(0.5 0.01 260)`
- `--plans-card-bg`: `oklch(1 0 0)`
- `--plans-card-border`: `oklch(0.24 0.01 260 / 0.08)`
- `--plans-card-radius`: `18px`
- `--plans-card-padding`: `20px`
- `--plans-card-shadow`: `oklch(0 0 0 / 0.04) 0 1px 2px, oklch(0.3 0.02 260 / 0.07) 0 12px 32px`
- `--plans-control-bg`: `oklch(1 0 0)`
- `--plans-control-line`: `oklch(0.24 0.01 260 / 0.16)`
- `--plans-control-radius`: `12px`
- `--plans-control-height`: `42px`
- `--plans-picker-bg`: `oklch(1 0 0)`
- `--plans-hover`: `oklch(0.24 0.01 260 / 0.06)`
- `--plans-ico-bg`: `oklch(0.24 0.01 260 / 0.07)`
- `--plans-focus`: `oklch(0.55 0.17 255)`
- `--plans-tier-bg`: `oklch(0.97 0.005 85)`
- `--plans-tier-radius`: `12px`
- `--plans-best-bg`: `oklch(0.24 0.01 260)`
- `--plans-best-ink`: `oklch(0.98 0 0)`
- `--plans-best-muted`: `oklch(0.78 0.01 260)`
- `--plans-hint-ink`: `oklch(0.52 0.01 260)`
- `--plans-hint-font`: `'Gochi Hand', 'Comic Sans MS', cursive`
- `--plans-settle-duration`: `420ms`
- `--plans-hop-duration`: `320ms`

## Adding extra-functionality variations (documented, not built)
- Yearly/monthly toggle: add a second control that swaps the `prices` object (keep the settle animation keyed on the combined value).
- Live rates: fetch rates in a server component, format with `Intl.NumberFormat(locale, { style: 'currency', currency })` and pass the strings in `prices`.
- Remember the currency: store the code in `localStorage`/cookie and pass it as `defaultValue` after hydration.
- Locale detection: pick `defaultValue` from `navigator.language` (the source starts on EUR).
