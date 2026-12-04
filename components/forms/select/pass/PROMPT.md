# Prompt: boarding-pass seat picker (React 19, Tailwind 4, Chromium customizable select)

Build a React component `Pass`: a boarding-pass card whose seat field is a real `<select>` styled with the customizable select (`appearance: base-select`). Opening it shows a seat map shaped like an aircraft nose. Use own CSS custom properties; see Dependencies below.

## Look (exact)

Font everywhere: `system-ui, -apple-system, 'Segoe UI', sans-serif`, base `400 15px/1.5`.

- Card width about 444px. Padding 20, radius 20, bg `oklch(0.97 0.008 240)`, ink `oklch(0.24 0.02 255)`, no border, no shadow, `color-scheme: dark`. Mask the card with two layers: `radial-gradient(11px at 0 86px, transparent 98%, #000) left center / 51% 100% no-repeat` and the same at `100% 86px` on the right. This cuts ticket notches in both side edges.
- Header: flex, space-between, centre, gap 12, padding-bottom 18, bottom border `2px dashed oklch(0.24 0.02 255 / 0.2)`. Left: code "LIS" `800 30px/1`, letter-spacing -0.01em, over "Lisbon 07:40" 12px opacity 0.6. Centre: plane icon 26px, blue, rotated 90deg. Right (text-align end): "OSL" over "Oslo 12:15".
- Blue = `oklch(52% 0.17 255)`.
- Seat row: flex, align-items end, space-between, gap 16, margin-top 18. Left: label "SEAT" (11px, 600, uppercase, letter-spacing 0.08em, opacity 0.55, margin-bottom 4) above the select. Right: a flex row (gap 18) of two facts: dt "PLACE" / "EXTRA" styled like the label, dd weight 650: "Aisle", "Free".
- Note: "Row 12 is the exit row: more legroom, £18." 12px, opacity 0.6, margin-top 14.
- Trigger (the select): inline-flex, centre, gap 8, padding `4px 12px 4px 8px`, border `1.5px dashed oklch(0.24 0.02 255 / 0.35)`, radius 10, bg white, font inherited. Contents: chair icon 20px (blue), the chosen seat text ("14C"), then a small 8x5 triangle picker icon (currentcolor, opacity 0.5, no rotation). Hover: border blue. Focus-visible: outline `2px solid` blue, offset 2. Min height 44px on `pointer: coarse`.
- Picker (`::picker(select)`): width 236, margin-block 8, padding `30px 14px 14px`, border `1px solid oklch(0.24 0.02 255 / 0.12)`, radius `110px 110px 18px 18px`, bg `oklch(0.99 0.004 240)`, shadow `oklch(0.1 0.03 255 / 0.35) 0 18px 40px`, font `600 10.5px/1`. Closed: opacity 0, translate `0 -8px`. Open: opacity 1, translate 0. Transition opacity 180ms, translate 260ms `cubic-bezier(0.2, 1.1, 0.4, 1)`, display and overlay 260ms allow-discrete; add `@starting-style` with the closed values.
- Inside, an `optgroup` (padding 0) holds a `legend` (flex, 100% wide, margin-bottom 8, opacity 0.5) with four spans A B C D (46px wide, centred; second span margin-inline-end 20px), then 24 options (rows 10 to 15, columns A to D, values `10A` to `15D`).
- Option: float left, grid, centre, 40x40, margin 3, padding 0, radius `10px 10px 6px 6px`, bg `oklch(0.91 0.04 245)`, no outline, no checkmark, transition bg/color/scale 120ms. Every 4n+2 option gets margin-inline-end 23 (aisle). Exit row (12A to 12D): margin-top 12, bg `oklch(0.91 0.07 160)`. Hover/focus-visible (not disabled): bg `oklch(0.82 0.08 245)`, scale 1.08. Taken (`disabled`): `repeating-linear-gradient(-45deg, oklch(0.88 0.005 240) 0 4px, oklch(0.93 0.005 240) 4px 8px)`, text transparent, cursor not-allowed. Chosen (also on hover): bg blue, text white.
- Taken seats: 10B 10D 11A 11C 12C 13B 13C 14A 14D 15D. Default chosen: 14C.
- Opening animation: each option `300ms cubic-bezier(0.3, 1.5, 0.5, 1)`, fill backwards, delay `calc(0.014s * (-2 + sibling-index()))`, from `opacity: 0; scale: 0.4`.

## Dependencies

Allowed dependencies: `react` and `@reactivecss/core` 0.10.0 (MIT, `pnpm add @reactivecss/core`). No other animation or select library.

## Component vs test data

The component is layout, look, picker and behaviour. The content is props: `label`, `from`, `to` (`{ code, place, time }`), `seats` (`{ value, disabled?, exit? }[]`, four per row), `columns` (4 letters), `windowColumns`, `note`, `labels` (`{ seat, place, extra, window, aisle, free, exit }`), `defaultValue`, `name?`, `id?`, `onValueChange?`, `className?`, `style?`. No demo content in the component. The demo passes: LIS Lisbon 07:40 to OSL Oslo 12:15, rows 10 to 15 (A to D), taken 10B 10D 11A 11C 12C 13B 13C 14A 14D 15D, row 12 exit, `windowColumns` A D, `labels.exit` "£18, legroom", note "Row 12 is the exit row: more legroom, £18.", `defaultValue` "14C".

## Behaviour (Reactive CSS, no React state)

Add a client component `ReactiveRuntime`: `useEffect(() => { void import('@reactivecss/core').then((m) => m.start()); }, [])`, guarded so it starts once. Render it in the card next to `<style>{reactiveCss}</style>`. Put the rules in a TS string (not a `.css` import: Next may drop `:on()` / `:when()`; do not minify). Build the string from the props, one comparison per seat:

```css
[data-pass] { --seat: state("14C"); }
[data-pass] [data-part='seats']:on(change) { --seat: set(event(value)); }
[data-pass] [data-part='kind'] { content: when(--seat == "10A" or --seat == "10D" or /* every seat whose letter is in windowColumns */, "Window", "Aisle"); }
[data-pass] [data-part='extra'] { content: when(--seat == "12A" or --seat == "12B" or --seat == "12D", "£18, legroom", "Free"); }
@media (prefers-reduced-motion: no-preference) {
    [data-pass]:changed(--seat) [data-part='facts'] dd { animation: pass-swap-in 320ms var(--ps-ease) 1; }
}
```

`@keyframes pass-swap-in { 0% { opacity: 0; translate: 0 4px; } }` lives in the normal CSS. The select is uncontrolled (`defaultValue`); `onValueChange` is a plain `onChange`. Server HTML renders the first seat's facts in `dd[data-part=kind]` and `dd[data-part=extra]`. Window = seat letter in `windowColumns`; extra = `labels.exit` for exit seats, else `labels.free`. Facts: `<dl data-part=facts aria-live=polite>`.

## Structure and gotchas

- `<select aria-describedby=note>` with `<button><span chair/><selectedcontent/></button>` as first child, then the optgroup. Visible `<label for>`.
- Render the button after hydration only: `useSyncExternalStore(() => () => {}, () => true, () => false)`, because the browser fills `<selectedcontent>` before React hydrates.
- Put all base-select rules inside `@supports (appearance: base-select)`; outside it style a plain native select. Write `select:open::picker(select)`, never `:popover-open`.
- Style via `data-part` attributes (the lint rule rejects unknown class names). Every tunable value is a `--pass-*` variable with the default above.

## Tokens (defaults above)

`--pass-bg --pass-ink --pass-blue --pass-radius --pass-notch --pass-notch-y --pass-font --pass-trigger-bg --pass-trigger-border --pass-picker-bg --pass-picker-border --pass-picker-shadow --pass-seat-bg --pass-seat-hover --pass-seat-exit --pass-seat-taken-a --pass-seat-taken-b --pass-seat-ink --pass-ease`

## Assets

- `components/forms/select/pass/assets/plane.svg` and `components/forms/select/pass/assets/chair.svg`: 24x24 viewBox, one path, no fill attribute. Use them as CSS masks on spans (`mask: url('./assets/chair.svg') center / contain no-repeat; background: blue`) so the colour follows the token. No fonts.

## Support and a11y

Chromium (135+) shows the custom look; other browsers get a styled native select. WCAG 2.2 AA: label, disabled taken seats, aria-live facts, aria-hidden icons, visible focus, reduced motion (no transitions, no pop-in), forced colors (no mask, `Highlight` for the chosen seat, dashed taken seats).

## Verify

1. Closed card matches the reference screenshot (notches, dashed divider, trigger).
2. Open: seat map shape, legend, hatched taken seats, green exit row, blue chosen seat.
3. Hover a free seat: lighter blue, scale 1.08; taken seats do nothing.
4. Pick 12B: facts become Aisle and "£18, legroom" with the fade; pick 15A: Window and Free.
5. Keyboard: Tab to the trigger, Space or Enter opens, arrows move, Enter picks, Escape closes; typeahead "13".
6. 375px viewport: card fits, picker fits, trigger at least 44px high on touch.
7. `prefers-reduced-motion`: no pop-in, no fade.
8. Forced colors: readable.
9. Firefox/Safari: native select, no errors.
