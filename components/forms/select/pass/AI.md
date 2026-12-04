# Pass: AI spec

## Anatomy

```
article[data-pass]                 card, mask with two notches
  header[data-part=route]          [div code+place] [span plane] [div code+place]
  div[data-part=seatrow]
    div
      label[data-part=lab]         "Seat"
      select[data-part=seats]
        button > span[data-part=chair] + selectedcontent    (rendered after hydration only)
        optgroup > legend(4 spans A B C D) + option x24
    dl[data-part=facts] > div(dt Place, dd) + div(dt Extra, dd)   aria-live polite
  p[data-part=note]
```

## Measured values (oklch, px)

- Card: padding 20, radius 20, bg `oklch(0.97 0.008 240)`, ink `oklch(0.24 0.02 255)`, font `400 15px/1.5 system-ui, -apple-system, 'Segoe UI'`, no border, no shadow, `color-scheme: dark`.
- Mask: two `radial-gradient(11px at 0|100% 86px, transparent 98%, #000)`, left and right layers each `51% 100% no-repeat`.
- Route: flex, space-between, centre, gap 12, padding-bottom 18, bottom border `2px dashed oklch(0.24 0.02 255 / 0.2)`. Code `800 30px/1`, letter-spacing -0.01em. Place line 12px, opacity 0.6. Right column text-align end. Plane 26px, mask `plane.svg`, blue, rotate 90deg.
- Seat row: flex, align end, space-between, gap 16, margin-top 18. Label 11px/600, uppercase, letter-spacing 0.08em, opacity 0.55, margin `0 0 4px`. Facts: flex gap 18; dt same as label; dd weight 650.
- Note: 12px, opacity 0.6, margin-top 14.
- Trigger: inline-flex, centre, gap 8, padding `4px 12px 4px 8px`, `1.5px dashed oklch(0.24 0.02 255 / 0.35)`, radius 10, bg white, font inherited (15px, 400: the source's 26px/750 rule loses to its `font: inherit`), hover border blue (`oklch(52% 0.17 255)`), focus outline `2px solid` blue, offset 2. Chair 20px blue (mask). Picker icon: 8x5 triangle (`clip-path: polygon(0 0,100% 0,50% 100%)`), currentcolor, opacity 0.5, no rotation.
- Picker: width 236, margin-block 8, padding `30px 14px 14px`, border `1px oklch(0.24 0.02 255 / 0.12)`, radius `110px 110px 18px 18px`, bg `oklch(0.99 0.004 240)`, shadow `oklch(0.1 0.03 255 / 0.35) 0 18px 40px`, font `600 10.5px/1`. Closed: opacity 0, translate `0 -8px`. Open: opacity 1, translate 0. Transition opacity 180ms; translate 260ms `cubic-bezier(0.2, 1.1, 0.4, 1)`; display and overlay 260ms allow-discrete. `@starting-style` equals the closed state.
- Legend: flex, 100% wide, margin-bottom 8, opacity 0.5; spans 46px wide centred; second span margin-inline-end 20px.
- Seat option: float left, grid centre, 40x40, margin 3, padding 0, radius `10px 10px 6px 6px`, bg `oklch(0.91 0.04 245)`. Every 4n+2 option: margin-inline-end 23. Exit: margin-top 12, bg `oklch(0.91 0.07 160)`. Hover/focus (not disabled): bg `oklch(0.82 0.08 245)`, scale 1.08. Taken: `repeating-linear-gradient(-45deg, oklch(0.88 0.005 240) 0 4px, oklch(0.93 0.005 240) 4px 8px)`, text transparent, cursor not-allowed. Chosen (also on hover): bg blue, text white. Transition bg 120ms, color 120ms, scale 120ms.
- Open animation per option: `300ms cubic-bezier(0.3, 1.5, 0.5, 1) backwards`, delay `0.014s * (-2 + sibling-index())`, from `opacity 0, scale 0.4`.
- Facts change: each dd fades in from `translate 0 4px`, opacity 0, 320ms `cubic-bezier(0.2, 0.7, 0.3, 1)` (WAAPI).

## Component and test data

- Component (`index.tsx`, `pass.css`, `reactive.ts`): layout, look, picker, facts logic, fade. No demo content.
- Test data (`demo.tsx` only): route, seat plan (24 seats, taken, exit), words, price text, note, default seat. Props are typed: `PassProps`, `PassSeat`, `PassEndpoint`, `PassLabels`. Change content through props, never in `index.tsx`.

## Behaviour (Reactive CSS)

Install `@reactivecss/core` 0.10.0. `<ReactiveRuntime />` (from `_shared/reactive-runtime.tsx`) starts it once. `reactive.ts` builds the rules from the props; the component renders them in `<style>`. Rules are not in a `.css` file and are not minified.

| Rule | Reactive feature | Effect |
|---|---|---|
| `[data-pass] { --seat: state("14C") }` | `state()` on the card | the chosen seat |
| `[data-part=seats]:on(change) { --seat: set(event(value)) }` | `:on()`, `set()`, `event(value)` | native select writes the card state |
| `[data-part=kind] { content: when(--seat == "10A" or ..., "Window", "Aisle") }` | `when()`, `content` | one comparison per window seat, built from `seats` and `windowColumns` |
| `[data-part=extra] { content: when(--seat == "12A" or ..., exit, free) }` | `when()`, `content` | exit seats show `labels.exit` |
| `[data-pass]:changed(--seat) [data-part=facts] dd { animation: pass-swap-in ... }` | `:changed()` | fade after each change, inside `prefers-reduced-motion: no-preference` |

Plain CSS: everything visual (notches, picker, seats, hover, checked, taken, open animation). React: the `hydrated` flag for `<button><selectedcontent>`, `onValueChange` (a plain `onChange`), and the first facts text in server HTML (computed once from `defaultValue`; Reactive CSS owns it afterwards). Nothing re-renders when the seat changes. There is no controlled `value` prop.

## Hydration

Render `<button><selectedcontent/></button>` only after hydration (`useSyncExternalStore(() => () => {}, () => true, () => false)`). The browser fills `<selectedcontent>` with a clone before React runs, so rendering it on the server breaks hydration. Server HTML is a plain native select.

## A11y contract

- Visible `<label for>` "Seat"; `aria-describedby` points to the note.
- Taken seats are `disabled` options (not just painted). Their text is transparent but still in the DOM for assistive tech.
- Facts list is `aria-live="polite"`. The plane and chair are `aria-hidden`.
- Focus: trigger outline 2px blue; options show the hover style on `:focus-visible`.
- Targets: seats 40px with 6px spacing (WCAG 2.5.8 AA met); the trigger is 44px minimum on `pointer: coarse`.
- Forced colors: mask removed, 1px border, chosen seat `Highlight`, taken seats dashed `GrayText`, seats outlined.
- Reduced motion: transitions and seat pop-in off, facts fade skipped.

## Mobile, SEO, GEO, optimization

- 375px: card fluid, picker 236px fixed, fits. Touch: native picker behaviour, nothing hover-only.
- SEO/GEO: real text in the DOM (route, seat numbers, facts, note); the `article` has `aria-label` "Boarding pass LIS to OSL". No images, no layout shift.
- Optimization: no dependency; one small client island; two tiny SVG masks; animation on `opacity`, `translate`, `scale` only.

## Edge cases

- A seat value not in `seats`: the select shows the first option; facts use the value's last letter.
- Fewer or more than four seats per row break the aisle gap: keep four per row.

## Do not change

- Do not move the rules from `reactive.ts` into a `.css` file or minify them. Do not render the button on the server. Do not write `::picker(select):popover-open` (Next rejects it): use `select:open::picker(select)`. Keep base-select rules inside `@supports`. Do not use default Tailwind palette classes. Style parts through `data-part`, not invented class names.

## Tokens

All `--pass-*` in `meta.ts` and README. The CSS maps each to an internal `--ps-*` variable with the measured default.

## Extra-functionality variations (documented, not built)

- Seat price per seat: add `price` to `PassSeat`, show it in the Extra fact, add a legend row.
- Several passengers: one select per passenger sharing the `seats` list, disabling seats chosen by others.
- Live availability: replace `disabled` with state from an API, with a polite live announcement.
- Other cabin layouts (3-3, 2-4-2): change the `nth-of-type` aisle gap and `columns`.
