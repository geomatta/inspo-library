# Prompt: week-strip day picker card (React 19, Tailwind 4, Chromium customizable select)

Build a React component `TableBooking`: a booking card whose day field is a real `<select>` styled with the customizable select (`appearance: base-select`). Closed it is a calendar tile; open it is a strip of seven days. Own CSS custom properties and small React code only; no date or animation library.

## Look (exact)

Font: `system-ui, -apple-system, 'Segoe UI', sans-serif`, base `400 15px/1.5`. Red = `oklch(58% 0.2 25)`. Ink = `oklch(0.22 0.01 260)`.

- Card width about 444px. Padding 20, radius 20, bg white, ink as above, `color-scheme: dark`.
- Head (margin-bottom 14): h2 "Book a table" 17px, weight 650, letter-spacing -0.01em, margin 0; sub "Two people, 19:30, Osteria Nove" 13px, opacity 0.65, margin `2px 0 0`.
- Tile (the select, directly in the card, `inline-grid`): width 84, padding 0, `overflow: hidden`, border `1px solid oklch(0.22 0.01 260 / 0.14)`, radius 14, bg white, shadow `oklch(0.22 0.01 260 / 0.1) 0 6px 16px`, transition translate 200ms and box-shadow 200ms. Hover: translate `0 -2px`, shadow `oklch(0.22 0.01 260 / 0.14) 0 10px 22px`. Focus-visible: `2px solid` red, offset 3. No picker icon.
- Tile content (the `selectedcontent`, grid, centred, 100% wide): top strip with the weekday ("Tmrw"), full width, padding `4px 0`, red bg, white text, `12px / 700`, letter-spacing 0.04em, centred; below it the day number ("4"), padding `6px 0 8px`, `750 32px/1`, letter-spacing -0.02em.
- Picker (`::picker(select)`): `position-area: block-end span-inline-end`, `position-try-fallbacks: none`, width `min(420px, 100vw - 24px)`, margin-block 10, padding 10, border `1px solid oklch(0.22 0.01 260 / 0.1)`, radius 18, bg white, ink as above, shadow `oklch(0.1 0.01 260 / 0.3) 0 20px 44px`. Closed `clip-path: circle(0 at 40px 0)`, open `circle(150% at 40px 0)`; transition clip-path 460ms `cubic-bezier(0.4, 0, 0.2, 1)`, display and overlay 460ms allow-discrete; add `@starting-style` with the closed clip-path.
- Options (7): float left, width 14.2857%, grid with centred items, padding `8px 0 10px`, radius 12, no bg, no outline, no checkmark, transition bg and color 120ms. Each has a weekday label (11px, 600, opacity 0.55) and the day number (`700 20px/1.1`, margin-top 2). Hover/focus-visible: bg `oklch(0.22 0.01 260 / 0.06)`. Chosen: red bg, white text, weekday opacity 0.85.
- Summary under the tile (margin-top 16, 15px): first line the headline in weight 650 ("Tomorrow"); second line block, 13px, 400, opacity 0.6: "4 December, 19:30, table for two".

## Dependencies

`react` and `@reactivecss/core` 0.10.0 (MIT, `pnpm add @reactivecss/core`). No other animation, date or select library.

## Component vs test data

The component is layout, look, picker and behaviour. The content is props: `title`, `subtitle`, `label`, `time`, `party`, `labels` (`{ today, tomorrow, tomorrowShort }`), `days?` (7), `locale?` (set as `lang` on the card), `dateFormat?` (`d MMMM`), `defaultValue?` (1), `name?`, `id?`, `onValueChange?`, `className?`, `style?`. The demo passes: "Book a table", "Two people, 19:30, Osteria Nove", "Day", "19:30", "table for two", Today / Tomorrow / Tmrw, locale `en-GB`.

## Behaviour (Reactive CSS, no React state, no timer)

Add a client component `ReactiveRuntime`: `useEffect(() => { void import('@reactivecss/core').then((m) => m.start()); }, [])`, guarded so it starts once. Render it in the card next to `<style>{reactiveCss}</style>`. Put the rules in a TS string (not a `.css` import; do not minify). Give the card `data-table-booking="<uid>"` (uid = sanitised `useId()`) and scope every rule to it; put the uid in every derived name (a derived name can be declared once per page). Option spans: `span[data-part=wd][data-k=k]` (server text: today, tomorrowShort, then `+k`), `span[data-part=sep]`, `span[data-part=dn][data-k=k]` (empty). Summary: `p[data-part=booked]` > `span[data-part=on]` + `span[data-part=full]` > `span[data-part=date]` (empty) + `span` with `"<time>, <party>"`. For k = 0..days-1:

```css
[data-table-booking="UID"] {
    --day: state(1);
    --tbUID-on0: state("Today");
    --tbUID-on1: state("Tomorrow");
    --tbUID-now: live(time(), 30s);
    --tbUID-dn2: format(--tbUID-now + 172800s, "d");
    --tbUID-dt2: format(--tbUID-now + 172800s, "d MMMM");
    --tbUID-wd2: format(--tbUID-now + 172800s, "EEE");
    --tbUID-wl2: format(--tbUID-now + 172800s, "EEEE");
    /* dn and dt for k = 0 and 1, wd and wl for k >= 2, same pattern */
}
[data-table-booking="UID"] [data-part='week']:on(change) { --day: set(event(value-as-number)); }
[data-table-booking="UID"] [data-part='dn'][data-k='2'] { content: var(--tbUID-dn2); }
[data-table-booking="UID"] [data-part='wd'][data-k='2'] { content: var(--tbUID-wd2); }   /* k >= 2 only */
[data-table-booking="UID"]:when(--day == 2) [data-part='on'] { content: var(--tbUID-wl2); }  /* k = 0: var(--tbUID-on0), k = 1: var(--tbUID-on1) */
[data-table-booking="UID"]:when(--day == 2) [data-part='date'] { content: var(--tbUID-dt2); }
@media (prefers-reduced-motion: no-preference) {
    [data-table-booking="UID"]:changed(--day) :is([data-part='booked'], selectedcontent) { animation: table-booking-swap-in 320ms cubic-bezier(0.2, 0.7, 0.3, 1) 1; }
}
```

Normal CSS: `@keyframes table-booking-swap-in { 0% { opacity: 0; translate: 0 4px; } }` and `[data-part=date]:not(:empty)::after { content: ', ' }`. The select is uncontrolled (`defaultValue`, offset as string). Choosing a day updates the tile, the headline and the date line, and fades them in. The clock rolls the dates over at midnight (30 s tick).

## Structure and gotchas

- `<select aria-label="Day">` with `<button><selectedcontent/></button>` first, then 7 options each containing `<span weekday/><span sep> </span><span number/>`. The separator is `display: none` under `@supports` (it keeps "Tmrw 4" readable in fallbacks).
- Render the button after hydration only: `useSyncExternalStore(() => () => {}, () => true, () => false)`, because the browser fills `<selectedcontent>` before React hydrates.
- All base-select rules inside `@supports (appearance: base-select)`; outside it a plain native select. Write `select:open::picker(select)`, never `:popover-open`.
- Inside `selectedcontent` the weekday and number have their own larger styles; inside `option` the small ones.
- Style via `data-part` attributes (the lint rule rejects unknown class names); every tunable value is a `--table-booking-*` variable with the default above.

## Tokens (defaults above)

`--table-booking-bg --table-booking-ink --table-booking-red --table-booking-radius --table-booking-font --table-booking-tile-bg --table-booking-tile-border --table-booking-tile-radius --table-booking-tile-shadow --table-booking-tile-shadow-hover --table-booking-picker-bg --table-booking-picker-border --table-booking-picker-radius --table-booking-picker-shadow --table-booking-hover --table-booking-reveal-duration`

## Assets

None: no icons, images or custom fonts. System UI font only (`components/forms/select/table-booking/` has no `assets/` folder).

## Support and a11y

Chromium (135+) shows the custom look; other browsers get a styled native select. WCAG 2.2 AA: accessible name, aria-live summary, visible focus, 44px targets on touch, reduced motion (no transitions or reveal), forced colors (`Highlight` for the strip and chosen day).

## Verify

1. Closed card matches the reference screenshot (tile with red "Tmrw" and "4", summary below).
2. Open: strip of seven days, "Tmrw 4" chosen in red, circle reveal from the tile corner.
3. Hover a day: light grey bg; hover the closed tile: it lifts 2px.
4. Pick Sat: tile shows "Sat" and its number; headline "Saturday"; date line updates with the fade.
5. Keyboard: Tab, Space opens, arrows move, Enter picks, Escape closes.
6. 375px viewport: strip width `100vw - 24px`, no overflow.
7. `prefers-reduced-motion`: no reveal animation, no fade.
8. Change the system date: labels follow; midnight rollover updates them.
9. Forced colors readable; Firefox/Safari native select, no errors.
