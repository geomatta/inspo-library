# Order summary select: AI spec

## Anatomy

`article[data-order-summary]` > `header[data-part=head]` (h2 + p.sub) > `ul[data-part=lines]` > `select[data-part=select]` > `dl[data-part=sum]` > `p[data-part=eta]`.
Select children: `button > selectedcontent` (only after hydration), then `option`s. Each option: `span[data-part=txt]` (label + `span[data-part=desc]`) and `span[data-part=aside]` (price). `span[data-part=sep]` (" - ") exists only for the non-base-select fallback and is hidden under `@supports`.

## Measured values

- Card: padding 20 20 34; radius `6px 6px 0 0`; background `oklch(0.975 0.018 85)`; colour `oklch(30% 0.03 55)`; font `400 13.5px/1.55` monospace stack; shadow `0 1px 2px oklch(0 0 0/.05), 0 14px 34px oklch(.3 .03 60/.1)`.
- Torn edge: `mask: conic-gradient(from -45deg at 50% 100%, transparent, #000 1deg, #000 89deg, transparent 90deg) 50% 100% / 16px 100% repeat-x`.
- h2: `700 13px/1.3`, letter-spacing .14em, uppercase. Sub: 13px, opacity .7. Head margin-bottom 16.
- Lines: li flex space-between, padding-block 6, bottom border `1px dashed oklch(.3 .03 55/.3)`; list margin-bottom 16.
- Select: flex, gap 12, width 100%, min-height 46, padding 0 12, border `1.5px solid ink`, radius 3, background white, shadow `3px 3px 0 ink`. Open: `translate 2px 2px`, shadow `1px 1px 0`. Transition `translate 120ms, box-shadow 120ms`. Focus: `2px dashed ink`, offset 3. Caret `▾` via `::picker-icon`.
- Closed content: label left, `aside` pushed right (tabular numbers), `desc` hidden.
- Picker: no padding/border/background, margin-block 8, `perspective: 900px`, `overflow: visible`, font `400 13.5px/1.4`, min width = anchor width, no fallback positions.
- Option: flex, gap 12, padding 10 12, border `1.5px solid ink` with top border `1px dashed`, background `oklch(.985 .016 85)`, shadow `4px 4px 0 ink`, `transform-origin: 50% 0`. First: top border solid 1.5, radius `3 3 0 0`. Last: radius `0 0 3 3`. Hover/focus: `oklch(.94 .05 85)`. Checked: `oklch(.91 .07 85)`, weight 700, shadow `inset 4px 0 0 ink, 4px 4px 0 ink`. Desc: 11.5px, opacity .65.
- Sum: grid `1fr auto`, gap 4px 0, margin-top 18, values right aligned tabular. Total row: margin-top 6, padding-top 8, `3px double ink` top border, weight 700, 16px.
- Eta: margin-top 12, padding 8 10, `1px dashed oklch(.3 .03 55/.45)`, 12.5px.

## Timings

- Picker open: `clip-path` reveal `inset(0 -12px 100%)` to `inset(0 -12px -12px)`, duration `panels * 120ms` (4 * 120 = 480 ms), linear.
- Option unfold: `rotateX(-90deg)` + `brightness(.7)` to rest, 460 ms, `cubic-bezier(.3,.9,.35,1.08)`, delay `120ms * (-2 + sibling-index())` (first option starts at 0), fill both.
- Figures (delivery, total) after a change: `figure-in` 320 ms `cubic-bezier(.2,.7,.3,1)`: opacity 0 and translateY 4 to rest. Not played on first render. Done by `:changed(--shipping)` in Reactive CSS.

## Component and test data

- Component: layout, torn edge, panels, unfold, figures animation, bound select, reactive rules (`index.tsx`, `order-summary.css`, `reactive.ts`).
- Test data (only in `demo.tsx`): title, "2 items", Linen apron, Enamel mug, the four delivery options and their prices and wording, currency GBP.
- Required props: `title`, `subtitle`, `lines`, `options`, `currency`, `labels`. Optional: `locale`, `name`, `defaultPrice`, `onValueChange`.

```ts
type DeliveryOption = {
    label: string;
    detail: string;
    price: number; // also the option value: keep unique
    arrival: { pattern: string; days: number }; // "'Arrives by 'EEEE d MMMM", days after today
};
type Labels = { select: string; items: string; delivery: string; total: string; free: string };
```

## Reactive CSS (`@reactivecss/core` 0.10.0)

Rules live in `reactive.ts` (`createReactiveCss`, built from the props) and render as `<style>` next to `<ReactiveRuntime />`.

| Feature | Rule |
|---|---|
| State on the card | `--items: state(n)`, `--shipping: state(price)` |
| Select to state | `select { bind: --shipping; }` (bound by option value = price) |
| Clock | `--today: live(time(), 60s)` |
| Computed text | `--ship-text`, `--total-text` via `format(..., "currency", code)`; `--arrive-N: format(--today + Ns, pattern)` |
| Figures | `[data-figure='ship'] { text: var(--ship-text) }`, same for total; `:when(--shipping == 0)` shows the free label |
| Arrival note | `:when(--shipping == P) [data-part=eta] span { text: var(--arrive-N) }` per option |
| Replay animation | `:changed(--shipping) [data-figure] { animation: order-summary-figure-in ... }` |

Stays plain CSS: all look, the base-select picker, unfold and reveal keyframes, reduced motion (`animation: none !important` on `[data-figure]`), forced colours.
Stays React: the hydration gate for `button > selectedcontent`, the `onValueChange` callback, the static server text (default option) that the runtime overwrites after start.

Behaviour: items = sum of lines; delivery = option price (free label when 0); total = items + delivery; arrival note from the visitor's date (`days` after today). Day numbers use 86400 s per day (units are s and ms). No controlled `value` prop: the state is owned by CSS.

## States

Closed, hover (none beyond cursor), focus-visible, open, option hover/focus, option checked, disabled (native), unsupported browser (plain select).

## Accessibility

Native select semantics, `aria-label` (default "Delivery"), `article` labelled by its h2. Focus ring dashed 2px with 3px offset. Control 46 px high. Contrast: ink on paper is well above 4.5:1. Forced colours: mask removed, border added, checked option uses `Highlight`. Reduced motion: no transitions, no unfold, no reveal, no figure-in.

## Mobile and touch

Single column, width 100% of the parent; the picker matches the select width. 46 px control, 40+ px options. No hover-only information.

## SEO, GEO and optimization

Real text in the DOM (lines, totals, arrival note) in a `dl`/`ul`. One h2. No images, no layout shift: the card height is fixed by content, the note keeps one slot. Server component not possible (state); the island is small, no dependency, no per-frame JS (all motion is CSS). Optional hook: `Order`/`OfferShippingDetails` JSON-LD can be generated from `lines` and `options`.

## Edge cases

Empty `options`: renders no note. Long labels wrap inside `txt`. Price 0 shows the free label. Unknown `defaultPrice` falls back to the first option. Two options with the same price break the binding. Hydration: the `button > selectedcontent` pair renders only after hydration (the browser fills `selectedcontent` before React hydrates and would cause a mismatch).

## Do not change

The hydration gate, the `@supports (appearance: base-select)` wrapper, `select:open::picker(select)` (never `::picker(select):popover-open`: Next's CSS parser rejects it), the Reactive CSS rules in `reactive.ts` (state, bind, `text:`), data-attribute styling (no invented class names: ESLint).

## Tokens

All `--order-summary-*` variables listed in `meta.ts` and the README table.

## Extra-functionality variations (document only)

- Quantity selects per line: add a second select per line and feed `lines` totals from state.
- Promo code line: add a row in `sum` and subtract it from the total.
- Real delivery dates: set `days` from the server.

## Dependencies

`@reactivecss/core@0.10.0` (MIT). Install with `pnpm add @reactivecss/core`; helper `_shared/reactive-runtime.tsx`.

## Assets

None.
