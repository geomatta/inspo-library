# Table booking day picker: AI spec

## Anatomy

```
article[data-table-booking]
  header[data-part=head]            h2 title + p[data-part=sub]
  select[data-part=week]            
    button > selectedcontent                       (after hydration only)
    option x7 > span[data-part=wd] + span[data-part=sep] + span[data-part=dn]
  p[data-part=booked] (aria-live polite)  span[data-part=on] + span[data-part=full]
```

## Measured values (oklch, px)

- Card: padding 20, radius 20, bg white, ink `oklch(0.22 0.01 260)`, font `400 15px/1.5 system-ui, -apple-system, 'Segoe UI'`, `color-scheme: dark`. Red `oklch(58% 0.2 25)`.
- Head: margin-bottom 14. h2 `17px / 650`, letter-spacing -0.01em, margin 0. Sub 13px, opacity 0.65, margin `2px 0 0`.
- Tile (trigger): `inline-grid`, width 84, padding 0, `overflow: hidden`, border `1px oklch(0.22 0.01 260 / 0.14)`, radius 14, bg white, shadow `oklch(0.22 0.01 260 / 0.1) 0 6px 16px`, transition translate 200ms and box-shadow 200ms. Hover: translate `0 -2px`, shadow `oklch(0.22 0.01 260 / 0.14) 0 10px 22px`. Focus-visible: `2px solid` red, offset 3. Picker icon hidden.
- Tile content (selectedcontent, grid, centred, 100% wide): weekday strip: stretch, padding `4px 0`, red bg, white, `12px / 700`, letter-spacing 0.04em, centred. Day number: padding `6px 0 8px`, `750 32px/1`, letter-spacing -0.02em.
- Picker: `position-area: block-end span-inline-end`, `position-try-fallbacks: none`, width `min(420px, 100vw - 24px)`, margin-block 10, padding 10, border `1px oklch(0.22 0.01 260 / 0.1)`, radius 18, bg white, shadow `oklch(0.1 0.01 260 / 0.3) 0 20px 44px`. Reveal: `clip-path: circle(0 at 40px 0)` closed, `circle(150% at 40px 0)` open; transition clip-path 460ms `cubic-bezier(0.4, 0, 0.2, 1)`, display and overlay 460ms allow-discrete; `@starting-style` equals closed.
- Option: float left, width 14.2857%, grid with centred items, padding `8px 0 10px`, radius 12, no bg, no outline, no checkmark, transition bg and color 120ms. Weekday `11px / 600`, opacity 0.55. Number `700 20px/1.1`, margin-top 2. Hover/focus-visible: bg `oklch(0.22 0.01 260 / 0.06)`. Chosen: red bg, white text, weekday opacity 0.85.
- Summary: margin-top 16, 15px. `on` weight 650. `full` block, 13px, 400, opacity 0.6.
- Change animation: the tile content and the summary fade in from `translate 0 4px`, opacity 0, 320ms `cubic-bezier(0.2, 0.7, 0.3, 1)` (WAAPI).

## Component and test data

- Component (`index.tsx`, `table-booking.css`, `reactive.ts`): layout, look, picker, date logic, rules. No demo content.
- Test data (`demo.tsx` only): title, subtitle, time, party, the three day words, locale, default day. Typed as `TableBookingProps` and `TableBookingLabels`.

## Behaviour (Reactive CSS)

Install `@reactivecss/core` 0.10.0. `<ReactiveRuntime />` (from `_shared/reactive-runtime.tsx`) starts it once. `reactive.ts` builds the rules from the props; the component renders them in `<style>`. Not in a `.css` file, not minified. Everything is scoped to `[data-table-booking="<uid>"]` and the derived names carry the `uid` (from `useId`), because a derived name may be declared only once per page.

| Rule | Reactive feature | Effect |
|---|---|---|
| `card { --day: state(1) }` | `state()` | the chosen offset |
| `[data-part=week]:on(change) { --day: set(event(value-as-number)) }` | `:on()`, `set()`, `event()` | select writes the card state |
| `card { --now: live(time(), 30s) }` | `live()`, `time()` | clock, re-read every 30 s (midnight rollover) |
| `card { --dn<k>: format(--now + <k*86400>s, "d") }` and `--dt<k>` (`dateFormat`), `--wd<k>` (`EEE`), `--wl<k>` (`EEEE`, k >= 2) | derived declarations, `format()` | weekday, day number and date for each offset; locale from `lang` |
| `[data-part=dn][data-k=k] { content: var(--dn<k>) }`, `[data-part=wd][data-k=k] { content: var(--wd<k>) }` (k >= 2) | `content` | text of option spans and of their clones in `<selectedcontent>` |
| `:when(--day == k) [data-part=on] { content: var(--on<k>/--wl<k>) }` | `:when()`, `content` | headline; `--on0`, `--on1` are `state("Today")`, `state("Tomorrow")` |
| `:when(--day == k) [data-part=date] { content: var(--dt<k>) }` | `:when()`, `content` | date in the summary |
| `card:changed(--day) :is([data-part=booked], selectedcontent) { animation: table-booking-swap-in ... }` | `:changed()` | fade, inside `prefers-reduced-motion: no-preference` |

Plain CSS: everything visual, the comma after the date (`[data-part=date]:not(:empty)::after`), picker, reveal. React: the `hydrated` flag, `onValueChange`, the first text in server HTML. No React state, no timer, no remount. Days are offset by 24 h steps, so across a daylight-saving change the text may be an hour off at the day edge.

## Hydration

Render `<button><selectedcontent/></button>` only after hydration (`useSyncExternalStore(() => () => {}, () => true, () => false)`). The browser fills `<selectedcontent>` with a clone before React runs. Server HTML is a plain native select.

## A11y contract

- `aria-label` on the select (default "Day"; change with `label`). Option text is "Tmrw 4": a hidden separator span keeps the words apart in fallbacks and assistive tech (`display: none` under `@supports` removes it from the visual layout only).
- Summary is `aria-live="polite"`.
- Focus: tile outline 2px red offset 3; options show the hover style on `:focus-visible`.
- Targets: tile 84px wide, options about 57x48 (44px minimum height on `pointer: coarse`).
- Forced colors: borders `CanvasText`, weekday strip and chosen day `Highlight`.
- Reduced motion: transitions off (tile lift, reveal, option bg), content fade skipped; the strip then simply appears.

## Mobile, SEO, GEO, optimization

- 375px: picker width is `100vw - 24px`, so it never overflows; tile stays 84px.
- SEO/GEO: the summary is plain text with the full date, time and party; semantic `header`, `h2`, `select` with real options. No images.
- Optimization: no dependency; one small client island; one midnight timer; no per-frame work; animations on `translate`, `opacity`, `clip-path`.

## Edge cases

- `days` above 7 makes options narrower than 14.2857%: set the width in CSS to `100% / days` (via a variable) when changing it.
- `value` beyond `days`: the first day is shown.
- Time zones: dates use the visitor's local day; the server never renders dates.
- Month and weekday names depend on `locale`; `labels` is not translated automatically.

## Do not change

- Do not move the rules from `reactive.ts` into a `.css` file or minify them. Do not render the button on the server. Do not write `::picker(select):popover-open`: use `select:open::picker(select)`. Keep base-select rules inside `@supports`. Keep the select directly under the card, before the summary (the tile is `inline-grid`, as in the source). Style parts through `data-part`.

## Tokens

All `--table-booking-*` in `meta.ts` and README. The CSS maps each to an internal `--tb-*` variable with the measured default.

## Extra-functionality variations (documented, not built)

- Time slots: a second select (or the same strip, second row) for 18:00 to 21:30 with disabled full slots.
- Party size stepper that updates the summary and subtitle.
- Closed days: pass `disabledDays` and render those options `disabled` (day off at the restaurant).
- ISO value: submit `YYYY-MM-DD` instead of the offset.
