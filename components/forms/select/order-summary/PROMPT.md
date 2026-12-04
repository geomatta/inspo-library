# Prompt: build the "order summary" select

Build a React + TypeScript + CSS component `OrderSummary`: a receipt card with a real `<select>` for delivery, styled with the customizable select (`appearance: base-select`). No libraries. Use only the values below.

## Goal

A paper receipt (title "YOUR ORDER", "2 items", two lines with prices, a delivery select, a sum block, a dashed arrival note). Choosing a delivery option updates the delivery line, the total and the note, and the picker opens as a stack of paper panels that unfold.

## Look

- Card: width fills its parent (444 px in the reference), padding `20px 20px 34px`, background `oklch(0.975 0.018 85)`, text `oklch(30% 0.03 55)` (called ink), font `400 13.5px/1.55 ui-monospace, 'SF Mono', Menlo, monospace`, radius `6px 6px 0 0`, shadow `0 1px 2px oklch(0 0 0/.05), 0 14px 34px oklch(.3 .03 60/.1)`.
- Torn bottom edge: `mask: conic-gradient(from -45deg at 50% 100%, transparent, #000 1deg, #000 89deg, transparent 90deg) 50% 100% / 16px 100% repeat-x`.
- Title h2: `700 13px/1.3` monospace, letter-spacing .14em, uppercase, margin 0. Sub line: 13px, opacity .7, margin-top 2. Head margin-bottom 16.
- Order lines: list without bullets, each flex space-between, padding-block 6, `border-bottom: 1px dashed oklch(.3 .03 55/.3)`. Margin-bottom 16 under the list.
- Select: flex, align center, gap 12, width 100%, min-height 46, padding `0 12px`, `border: 1.5px solid ink`, radius 3, background `oklch(1 0 0)`, `box-shadow: 3px 3px 0 ink`, transition `translate 120ms, box-shadow 120ms`. `:open`: `translate: 2px 2px; box-shadow: 1px 1px 0 ink`. `:focus-visible`: `outline: 2px dashed ink; outline-offset: 3px`. `select > button { display: contents }`. `selectedcontent`: flex, align center, gap 12, flex 1; its `.desc` hidden. Price right-aligned (margin-inline-start auto, tabular numbers). `::picker-icon { content: '▾' }`.
- Picker: `appearance: base-select` on `select` and `select::picker(select)`; margin-block 8; padding 0; border 0; background none; `perspective: 900px`; `overflow: visible`; font `400 13.5px/1.4` monospace; `position-try-fallbacks: none`; `min-inline-size: anchor-size(width)`.
- Option: flex, gap 12, padding `10px 12px`, `border: 1.5px solid ink; border-top: 1px dashed ink`, background `oklch(.985 .016 85)`, `box-shadow: 4px 4px 0 ink`, `transform-origin: 50% 0`, no outline, cursor pointer, `::checkmark { display: none }`, min sizes 0. First option: top border `1.5px solid ink`, radius `3px 3px 0 0`. Last: radius `0 0 3px 3px`. Two-line content: label, and under it a `.desc` 11.5px opacity .65 weight 400; price at the far right. Hover and focus-visible: background `oklch(.94 .05 85)`. Checked: background `oklch(.91 .07 85)`, weight 700, `box-shadow: inset 4px 0 0 ink, 4px 4px 0 ink`.
- Sum: `dl` as grid `1fr auto`, gap `4px 0`, margin-top 18, values right-aligned and tabular. Total row (dt and dd): margin-top 6, padding-top 8, `border-top: 3px double ink`, weight 700, 16px.
- Arrival note: margin-top 12, padding `8px 10px`, `border: 1px dashed oklch(.3 .03 55/.45)`, 12.5px.

## Install

`pnpm add @reactivecss/core` (0.10.0, MIT). Create a client helper `ReactiveRuntime` that runs `import('@reactivecss/core').then(m => m.start())` once in `useEffect`. Render it inside the card, with `<style>{rules}</style>`. Keep the rules in a TS string (not a `.css` file), whitespace-only formatting.

## Props (all content is data; the component holds none)

```ts
type DeliveryOption = { label: string; detail: string; price: number; arrival: { pattern: string; days: number } };
type OrderSummaryProps = {
    title: string; subtitle: string;
    lines: { name: string; price: number }[];
    options: DeliveryOption[];            // price is the option value: unique
    currency: string;                     // ISO code
    labels: { select: string; items: string; delivery: string; total: string; free: string };
    locale?: string;                      // default 'en-GB', set as lang on the card
    name?: string; defaultPrice?: number; onValueChange?: (o: DeliveryOption) => void;
};
```

Test data for the demo (put it only in the demo file): lines Linen apron 32 and Enamel mug 16; title "Your order", subtitle "2 items"; currency GBP; labels Delivery, Items, Delivery, Total, Free; options: Collect in store / "Ready tomorrow from 10:00" / 0 / pattern `'Ready to collect on 'EEEE d MMMM' from 10:00'` days 1; Standard / "3 to 5 working days" / 3.5 / `'Arrives by 'EEEE d MMMM` days 5 (default); Next day / "Order by 20:00" / 6.9 / `'Arrives 'EEEE d MMMM` days 1; Same day courier / "Order by 14:00" / 12 / `'Arrives today, 'EEEE d MMMM', by 21:00'` days 0.

## Behaviour (Reactive CSS rules, generated from the props)

Option `value` = `String(price)`. Select is uncontrolled with `defaultValue`. Server text shows the default option; the runtime overwrites it after start.

```css
[data-order-summary] {
    --items: state(48);
    --shipping: state(3.5);
    --today: live(time(), 60s);
    --ship-text: format(--shipping, "currency", "GBP");
    --total-text: format(--items + --shipping, "currency", "GBP");
    --arrive-0: format(--today + 86400s, "'Ready to collect on 'EEEE d MMMM' from 10:00'");
    /* one --arrive-N per option: days * 86400s */
}
[data-order-summary] select { bind: --shipping; }
[data-order-summary] [data-figure='ship'] { text: var(--ship-text); }
[data-order-summary] [data-figure='total'] { text: var(--total-text); }
[data-order-summary]:when(--shipping == 0) [data-figure='ship'] { text: "Free"; }
[data-order-summary]:when(--shipping == 0) [data-part='eta'] span { text: var(--arrive-0); }
/* one :when(--shipping == price) rule per option */
[data-order-summary]:changed(--shipping) [data-figure] {
    animation: order-summary-figure-in 320ms cubic-bezier(.2,.7,.3,1);
}
```

The two figures are `dd[data-figure=ship|total]`; the note is `p[data-part=eta] > span`. Delivery is the price or the free label when 0; total = items + delivery. Figures replay `figure-in` (opacity 0 and `translateY(4px)` to rest) once per change, not on first render. Reduced motion: `[data-figure] { animation: none !important }`.

Open animation: picker `clip-path` from `inset(0 -12px 100%)` to `inset(0 -12px -12px)` over 480 ms, linear, fill both. Each option, while open: from `transform: rotateX(-90deg); filter: brightness(.7)` to rest, 460 ms `cubic-bezier(.3,.9,.35,1.08)`, delay `0.12s * (-2 + sibling-index())`, fill both.

Assets: none.

## Implementation rules

- Real `<select>` and `<option>`s; options contain spans (label + desc, price). Add hidden-under-`@supports` " - " separator spans so the fallback select reads sensibly.
- No React state for the choice: Reactive CSS owns it.
- HYDRATION: render `<button><selectedcontent/></button>` only after hydration (`useSyncExternalStore(() => () => {}, () => true, () => false)`), because the browser fills `selectedcontent` before React hydrates.
- Put every base-select rule in `@supports (appearance: base-select)`. Write `select:open::picker(select)`, never `::picker(select):popover-open`.
- Style by data attributes (`[data-order-summary]`, `[data-part='...']`), not invented class names.
- Fallback outside base-select: plain native select, same border and radius.

## Tokens (CSS variables on the root, with defaults)

`--order-summary-ink` oklch(30% 0.03 55); `-paper` oklch(0.975 0.018 85); `-field` oklch(1 0 0); `-panel` oklch(0.985 0.016 85); `-hover` oklch(0.94 0.05 85); `-checked` oklch(0.91 0.07 85); `-radius` 6px; `-line` oklch(0.3 0.03 55 / 0.3); `-note-line` oklch(0.3 0.03 55 / 0.45); `-font` the monospace stack; `-tooth` 16px; `-panels` 4; `-ease` cubic-bezier(0.2,0.7,0.3,1); `-figure-duration` 320ms; `-unfold-duration` 460ms; `-unfold-ease` cubic-bezier(0.3,0.9,0.35,1.08); `-stagger` 120ms; `-reveal-step` 120ms.

## Assets

None in `components/forms/select/order-summary/assets/` (no icons, no fonts, no images). The caret is the character `▾`.

## Browser support and fallback

base-select: Chromium 135+ (`sibling-index()` 138+). Other browsers: plain native select with the same options, totals and note.

## Accessibility

Native select with `aria-label="Delivery"`; article labelled by the h2; note `aria-live="polite"`; visible dashed focus ring; 46 px control; forced-colors: remove mask, add border, checked option `Highlight`; `prefers-reduced-motion`: no transition or animation.

## Verification checklist

1. Closed card matches the reference screenshot (colours, torn edge, spacing).
2. Open picker: panels unfold top to bottom, stacked with hard shadows, checked row highlighted and bold.
3. Hover and keyboard focus show `oklch(.94 .05 85)`; arrows, Enter, Escape, typing work.
4. Choosing each option updates delivery ("Free" for collect), total (51.50 for standard), note text; figures fade in once per change. Check `index.tsx` has no demo text.
5. 375 px wide: card fits, picker matches the select width, targets at least 44 px.
6. Reduced motion: no unfold, no reveal, no figure animation.
7. Firefox or Safari: plain select, totals still update.
8. No hydration warning in the console.
