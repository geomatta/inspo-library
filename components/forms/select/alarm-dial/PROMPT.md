# Prompt: build the "Alarm dial" card

Build a React 19 + TypeScript + Tailwind 4 + Reactive CSS (@reactivecss/core 0.10.0) component `AlarmDial` (client component) in `components/forms/select/alarm-dial/`. It is a dark card with an alarm time made of two real `<select>` elements, restyled with the customizable select (`appearance: base-select`). The hour picker opens as a clock dial; the minute picker opens as four tiles. A live line says when the alarm rings.

## Files and assets

- `index.tsx`, `reactive.ts`, `alarm-dial.css` (import it from index.tsx), `demo.tsx`, `meta.ts`.
- `components/forms/select/alarm-dial/assets/hint-arrow.svg`: the hint arrow (viewBox 0 0 50 100, path `M2 98 C 1 60, 18 24, 48 3 M33 5 L49 2 L45 19`, stroke currentColor 2.2, round caps and joins, no fill, non-scaling stroke). Inline the same path in JSX so it takes `currentColor`.
- Fonts: `components/forms/select/_assets/fonts/` with `fonts.css` declaring Bricolage Grotesque (500, 750), Gochi Hand. `import '../_assets/fonts/fonts.css'` in index.tsx.

## Look (measured)

Card: relative, padding 20, radius 20, bg `oklch(0.19 0.02 50)`, color `oklch(0.9 0.02 70)`, font 400 15px/1.5 system-ui, shadow `oklch(0 0 0/.05) 0 1px 2px, oklch(.3 .03 60/.1) 0 14px 34px`. Header: margin-bottom 12; h2 17px/650, letter-spacing -0.01em; sub 13px `oklch(0.72 0.03 70)`, margin-top 2.

Digits row: flex, align center, gap 2, amber `oklch(0.82 0.15 72)`, Bricolage Grotesque 750, 66px, line-height 1, tabular-nums, letter-spacing -0.02em. Hours select, colon, minutes select. Colon: opacity .6, padding-bottom 8, blink (opacity .15 at 50%, `1s steps(1) infinite`).

Selects: `appearance: base-select` on select and `::picker(select)`; `button { display: contents }`; picker-icon hidden; width/max-width `calc(2ch + 12px)`, padding 0 6px, border 0, radius 14, transparent, transition bg 150ms; hover and `:open` bg `oklch(1 0 0/.07)`; focus-visible outline 2px amber offset 2. Options: padding 0, no outline, `::checkmark` hidden.

Hours picker (dial): 252x252, margin-block 10, padding 0, overflow visible, border 1px `oklch(0.82 0.15 72/.25)`, radius 50%. Background layers: `radial-gradient(circle, amber 0 4px, transparent 4.5px)`, `radial-gradient(circle, transparent 0 80px, oklch(100% 0 0/.035) 80.5px 81px, transparent 81.5px)`, `oklch(0.23 0.02 50)`. Color `oklch(0.92 0.02 70)`, font 600 15px/1 system-ui, shadow `oklch(0.05 0.02 50/.5) 0 24px 50px`. Closed: opacity 0, scale .6, rotate -40deg; `select:open::picker(select)` (write it this way, not `::picker(select):popover-open`): opacity 1, scale 1, rotate 0. Transition: opacity 200ms, scale and rotate 420ms `cubic-bezier(0.3,1.35,0.5,1)`, display and overlay 420ms allow-discrete; add `@starting-style` with the closed values.

Hour options (values 1..23 then 0; labels 01..23, 00; inline style `--alarm-dial-k` = value, 24 for 0): absolute, 32x32, radius 50%, grid, place-items center, `left: calc(50% - 16px + sin(var(--a)) * var(--r))`, `top: calc(50% - 16px - cos(var(--a)) * var(--r))`. Options 1-12 (`:nth-of-type(-n+12)`): `--r:100px; --a: calc(k*30deg)`. Options 13+: `--r:64px; --a: calc((k-12)*30deg)`; font 12px; color `oklch(0.8 0.03 70)`. Hover/focus-visible bg amber/.2. Checked: bg amber, color `oklch(0.2 0.03 60)`. Hand: `::before` on checked/hover/focus, absolute, left `calc(50% - 1px)`, top 50%, width 2, height var(--r), `transform-origin: 50% 0`, `rotate: var(--a)`, amber, opacity .35 (1 checked), z-index -1. While open each option animates `dial-in 380ms calc(k*14ms) cubic-bezier(0.3,1.5,0.5,1) backwards` (from opacity 0, scale .3).

Minutes picker: width 231, border-box, margin-block 10, padding 6, border 1px amber/.25, radius 16, bg `oklch(0.23 0.02 50)`, color `oklch(0.92 0.02 70)`, font 700 22px/1 Bricolage Grotesque, shadow `oklch(0.05 0.02 50/.5) 0 18px 40px`. Options 00,15,30,45 (values 0,15,30,45): float left, 50x46, margin 2, radius 12, grid centred; hover/focus amber/.2; checked amber bg + dark ink.

Rings line: `Rings in <b>H</b> h <b>M</b> min, <span>today|tomorrow</span>`; margin-top 14; color `oklch(0.78 0.03 70)`; `b` `oklch(0.96 0.02 70)` tabular.

Hint: absolute in the card, `inset: 44px auto auto 132px`, z 2, color `oklch(0.8 0.08 72)`, Gochi Hand `clamp(21px,3.2vmin,26px)`/1, text "tap the hour" rotated -3deg; arrow svg absolutely placed `inset: calc(100% - 2px) auto auto -20px`, height 26px, rotate 205deg, bobbing `2.4s ease-in-out infinite` (translate 0 -4px at 50%). Fades out (opacity 0, 500ms) after first use.

## Install and data

`pnpm add @reactivecss/core` (0.10.0). Add `components/forms/select/_shared/reactive-runtime.tsx`: a `'use client'` component with a module flag, `useEffect(() => { if (!started) { started = true; void import('@reactivecss/core').then((m) => m.start()); } }, [])`, returning null. Render `<ReactiveRuntime />` and `<style>{reactiveCss}</style>` inside the card. Put the rules in `reactive.ts` (`export const reactiveCss = ...` template string), never a .css import. Do not minify.

Props (no sample content inside index.tsx): `title: string`, `subtitle?: string`, `labels: { ringsIn; hours; minutes; today; tomorrow }` (strings), `defaultHour: number`, `defaultMinute: number`, `minuteOptions?: number[]` (default 0,15,30,45), `hintLabel?: string`, `hourLabel?` / `minuteLabel?` (aria, default Hour, Minutes), `hourName?`, `minuteName?`, `onChange?`, `className?`. Test data in demo.tsx: "Alarm", "Weekdays", "tap the hour", labels "Rings in" / "h" / "min" / "today" / "tomorrow", 07:30.

## Behaviour

Selects are uncontrolled (`defaultValue`). The root has `data-alarm-dial`, `data-hour`, `data-minute`. The rings line is `{ringsIn} <b data-part="rings-h">0</b> {hours} <b data-part="rings-m">0</b> {minutes}, <span data-part="today">..</span><span data-part="tomorrow">..</span>`; both day spans are `display: none` in plain CSS and the line is `opacity: 0`. Use exactly these Reactive CSS rules:

```css
[data-alarm-dial] {
    --dial-h: state(attr(data-hour, 0));
    --dial-m: state(attr(data-minute, 0));
    --dial-tried: state(false);
    --dial-now: live(time(), 10s);
    --dial-nh: format(--dial-now, "H");
    --dial-nm: format(--dial-now, "m");
}
[data-alarm-dial] [data-part='hours']:on(change) { --dial-h: set(event(value-as-number)); --dial-tried: set(true); }
[data-alarm-dial] [data-part='hours']:on(pointerdown) { --dial-tried: set(true); }
[data-alarm-dial] [data-part='hours']:on(keydown) { --dial-tried: set(true); }
[data-alarm-dial] [data-part='mins']:on(change) { --dial-m: set(event(value-as-number)); }
[data-alarm-dial]:when(--dial-tried) [data-part='hint'] { opacity: 0; }
[data-alarm-dial]:when(--dial-now > 0) [data-part='rings'] { opacity: 1; }
[data-alarm-dial]:when(--dial-m >= --dial-nm) [data-part='rings-m'] { text: format(--dial-m - --dial-nm, "integer"); }
[data-alarm-dial]:when(--dial-m < --dial-nm) [data-part='rings-m'] { text: format(--dial-m - --dial-nm + 60, "integer"); }
[data-alarm-dial]:when(--dial-m >= --dial-nm and --dial-h >= --dial-nh) [data-part='rings-h'] { text: format(--dial-h - --dial-nh, "integer"); }
[data-alarm-dial]:when(--dial-m >= --dial-nm and --dial-h < --dial-nh) [data-part='rings-h'] { text: format(--dial-h - --dial-nh + 24, "integer"); }
[data-alarm-dial]:when(--dial-m < --dial-nm and --dial-h > --dial-nh) [data-part='rings-h'] { text: format(--dial-h - --dial-nh - 1, "integer"); }
[data-alarm-dial]:when(--dial-m < --dial-nm and --dial-h <= --dial-nh) [data-part='rings-h'] { text: format(--dial-h - --dial-nh + 23, "integer"); }
[data-alarm-dial]:when(--dial-h > --dial-nh or (--dial-h == --dial-nh and --dial-m >= --dial-nm)) [data-part='today'] { display: inline; }
[data-alarm-dial]:when(not (--dial-h > --dial-nh or (--dial-h == --dial-nh and --dial-m >= --dial-nm))) [data-part='tomorrow'] { display: inline; }
@media (prefers-reduced-motion: no-preference) {
    [data-alarm-dial]:changed(--dial-h) [data-part='rings'],
    [data-alarm-dial]:changed(--dial-m) [data-part='rings'] { animation: alarm-dial-rings-in 320ms cubic-bezier(0.2, 0.7, 0.3, 1); }
}
```

Plain CSS keyframes: `alarm-dial-rings-in` (from opacity 0, translate 0 4px). Small React code that stays: the hydration switch for `<button><selectedcontent/></button>` (`useSyncExternalStore(() => () => {}, () => true, () => false)`, `createElement('selectedcontent')`), and a `role="status"` sr-only sentence set from an `onChange` on the article that reads both selects via refs (alarm minus now, +1440 if negative, today if diff >= 0).

## Tokens (CSS variables on the root, defaults = values above)

`--alarm-dial-bg` oklch(0.19 0.02 50); `-fg` oklch(0.9 0.02 70); `-sub` oklch(0.72 0.03 70); `-accent` oklch(0.82 0.15 72); `-accent-ink` oklch(0.2 0.03 60); `-rings` oklch(0.78 0.03 70); `-rings-strong` oklch(0.96 0.02 70); `-dial-bg` oklch(0.23 0.02 50); `-dial-fg` oklch(0.92 0.02 70); `-dial-inner-fg` oklch(0.8 0.03 70); `-hint` oklch(0.8 0.08 72); `-radius` 20px; `-padding` 20px; `-font` system-ui stack; `-digit-font` 'Bricolage Grotesque'; `-hint-font` 'Gochi Hand'; `-dial-duration` 420ms; `-dial-ease` cubic-bezier(0.3,1.35,0.5,1). Implement as internal vars `--ad-x: var(--alarm-dial-x, default)` so ancestors can override.

## Browser support and fallback

Chromium 135+ (base-select, CSS trig). Elsewhere two plain native selects with the same options, the live line and the card (give them min height 44px).

## Accessibility

Native selects with `aria-label` "Hour" and "Minutes"; article labelled by the h2; colon and hint `aria-hidden`; focus ring 2px amber; `prefers-reduced-motion`: no picker transition or option animation, no colon blink, no hint bob, no rings entrance; `forced-colors`: checked option Highlight/HighlightText, card border CanvasText.

## Verify

1. Closed card matches the reference screenshot (digits size 66px, colon, hint position).
2. Hour select: open (dial spins in, numbers pop in order, hand to chosen hour, two rings, 00 at the top of the inner ring); hover/focus option; pick another hour: digits update, line animates, hint gone.
3. Minutes: four tiles per row, 231px wide; pick 45.
4. Live line equals manual maths for the current time; "tomorrow" when the alarm already passed.
5. Keyboard: Tab to each select, arrows change, Enter/Space opens, Esc closes, focus ring visible.
6. 375px width, touch: nothing clipped, picker inside viewport.
7. Reduced motion on: no animation. Forced colors: readable.
8. View-source: server HTML is a plain select (no `<button>` inside).
