# AI spec: AlarmDial

Files: `index.tsx` (client), `reactive.ts` (Reactive CSS rules), `alarm-dial.css`, `demo.tsx`, `meta.ts`, `assets/hint-arrow.svg`. Fonts from `../_assets/fonts/fonts.css`.

## Anatomy

```
article[data-alarm-dial]            card (dark brown)
  header[data-part=head]            h2 title + p[data-part=sub]
  div[data-part=digits]             flex row, 66px Bricolage 750 amber
    select[data-part=hours]         base-select; options 01..23, 00 (value 0, --alarm-dial-k 24)
    span[data-part=colon]           blinking ":" (aria-hidden)
    select[data-part=mins]          options 00, 15, 30, 45
  p[data-part=hint]                 handwritten hint + arrow svg (aria-hidden)
  p[data-part=rings]                "Rings in <b>h</b> h <b>m</b> min, <span day>"
  span[role=status].sr-only         announces the new alarm after a change
```

Each select renders `<button><selectedcontent/></button>` only after hydration (`useSyncExternalStore`), so server HTML is a plain native select.

## Measured values

Card: padding 20, radius 20, bg `oklch(0.19 0.02 50)`, color `oklch(0.9 0.02 70)`, font 400 15px/1.5 system-ui, shadow `oklch(0 0 0/.05) 0 1px 2px, oklch(.3 .03 60/.1) 0 14px 34px`. Head margin-bottom 12; h2 17px/650/-0.01em; sub 13px color `oklch(0.72 0.03 70)`.

Digits: gap 2, color amber `oklch(0.82 0.15 72)`, Bricolage Grotesque 750, 66px, line-height 1, tabular-nums, letter-spacing -0.02em. Colon: opacity .6, padding-bottom 8, `1s steps(1) infinite`, opacity .15 at 50%.

Hour/min select (closed): width `calc(2ch + 12px)` (min and max too), padding 0 6px, no border, radius 14, transparent; hover and `:open` bg `oklch(1 0 0/.07)`, transition bg 150ms; focus-visible outline 2px amber offset 2; picker-icon hidden.

Hour dial picker: 252x252, margin-block 10, padding 0, overflow visible, border 1px `oklch(0.82 0.15 72/.25)`, radius 50%, background (top to bottom) `radial-gradient(circle, amber 0 4px, transparent 4.5px)` (centre pin), `radial-gradient(circle, transparent 0 80px, oklch(100% 0 0/.035) 80.5px 81px, transparent 81.5px)` (ring line between rings), `oklch(0.23 0.02 50)`. Color `oklch(0.92 0.02 70)`, font 600 15px/1 system-ui, shadow `oklch(0.05 0.02 50/.5) 0 24px 50px`. Closed: opacity 0, scale .6, rotate -40deg. Open: 1, 1, 0. Transition: opacity 200ms; scale and rotate 420ms `cubic-bezier(0.3,1.35,0.5,1)`; display and overlay 420ms allow-discrete; `@starting-style` repeats the closed values.

Dial option: absolute, 32x32, radius 50%, grid centred. Position `left: calc(50% - 16px + sin(a) * r)`, `top: calc(50% - 16px - cos(a) * r)`. Outer ring (options 1-12): r 100px, a = k * 30deg. Inner ring (options 13-24): r 64px, a = (k - 12) * 30deg, font 12px, color `oklch(0.8 0.03 70)`. k is the option's `--alarm-dial-k` (1..23, and 24 for "00"). Hover/focus-visible bg `oklch(0.82 0.15 72/.2)`. Checked: bg amber, color `oklch(0.2 0.03 60)`. Hand: `::before` on checked/hover/focus options, left `calc(50% - 1px)`, top 50%, 2px wide, height r, transform-origin 50% 0, `rotate: a`, amber, opacity .35 (1 when checked), z-index -1. Entrance: while open, each option `dial-in 380ms calc(k * 14ms) cubic-bezier(0.3,1.5,0.5,1) backwards`, from opacity 0 and scale .3.

Minutes picker: width 231 (border-box), margin-block 10, padding 6, border 1px amber/.25, radius 16, bg `oklch(0.23 0.02 50)`, color `oklch(0.92 0.02 70)`, font 700 22px/1 Bricolage Grotesque, shadow `oklch(0.05 0.02 50/.5) 0 18px 40px`. No open animation. Options: float left, 50x46, margin 2, radius 12, grid centred. Hover/focus bg amber/.2, checked amber bg with dark ink.

Rings text: margin-top 14, color `oklch(0.78 0.03 70)`, `b` color `oklch(0.96 0.02 70)` tabular. Entrance on change: 320ms `cubic-bezier(0.2,0.7,0.3,1)`, opacity 0 and translateY(4px) to rest (WAAPI).

Hint: absolute, inset `44px auto auto 132px`, z 2, color `oklch(0.8 0.08 72)`, Gochi Hand `clamp(21px, 3.2vmin, 26px)`/1, label rotate -3deg, svg `inset: calc(100% - 2px) auto auto -20px`, height 26px, rotate 205deg, stroke 2.2 round, `hint-bob 2.4s ease-in-out infinite` (translate 0 -4px at 50%). Fades (opacity 0, 500ms) after the first pointerdown/keydown on the hour select or any change.

## Component and test data

Component: layout, dial geometry, tokens, behaviour. Test data: title, subtitle, hint text, the words in `labels`, the start time. Test data lives in `demo.tsx` and arrives as props (`title`, `subtitle`, `labels`, `hintLabel`, `defaultHour`, `defaultMinute`, optional `minuteOptions`). `index.tsx` has no sample content, only `Hour` / `Minutes` aria-label defaults.

## Reactive CSS (reactive.ts, runtime `@reactivecss/core@0.10.0`)

Rules are a TS string rendered as `<style>` next to `<ReactiveRuntime />` (../_shared). State sits on `[data-alarm-dial]`; descendants read it.

| Piece | Reactive feature |
| --- | --- |
| `--dial-h`, `--dial-m` alarm time | `state(attr(data-hour, 0))`, set by `:on(change)` with `event(value-as-number)` on each select |
| `--dial-tried` | `state(false)`; `:on(pointerdown)`, `:on(keydown)`, `:on(change)` set it; `:when(--dial-tried)` hides the hint |
| `--dial-now`, `--dial-nh`, `--dial-nm` clock | `live(time(), 10s)` and `format(--dial-now, "H")` / `"m"` (derived states) |
| "Rings in" hours and minutes | `text: format(--dial-h - --dial-nh ..., "integer")` in four `:when()` branches (borrow a minute, wrap past midnight) |
| today or tomorrow | `:when(--dial-h > --dial-nh or (...))` shows one of two spans (the words are props, not in the CSS) |
| line visible after first clock read | `:when(--dial-now > 0)` |
| entrance on change | `:changed(--dial-h)` / `:changed(--dial-m)` run `alarm-dial-rings-in` (keyframes in the plain CSS, only under `prefers-reduced-motion: no-preference`) |

Plain CSS: card, dial geometry (`sin()`/`cos()`), picker animations, colon blink, hover and focus.
Still React: the `<button><selectedcontent>` hydration switch (so server HTML is a plain select) and the `role="status"` sentence plus `onChange` (a live-region sentence made of several parts is not something one Reactive CSS value can write).

Server HTML: the line is `opacity: 0` with placeholder numbers until the runtime reads the clock.

## States

Closed, hover, focus-visible, open (dial spins in, numbers pop), option hover/focus, checked, native fallback. Hint visible until used.

## A11y contract

Real `<select>` with `aria-label` "Hour" / "Minutes" (arrow keys, type-ahead, Esc work natively). Article labelled by the h2. Colon and hint are `aria-hidden`. Change announced via `role="status"`. Focus ring 2px amber. Forced-colors: checked option uses Highlight. Reduced motion: no spin/pop, colon steady, hint steady. Touch: digit selects are 66px tall; dial numbers are 32px as in the source (the hour select is the reachable target on touch; keyboard and the native fallback give larger targets). Do not shrink the dial below 252px.

## SEO / GEO / optimisation

Plain text in the DOM ("Rings in 20 h 27 min, tomorrow"), semantic heading, no images. Client island is small (no dependency). One interval (10 s, only while mounted). Passive: no scroll listeners. No layout shift (live line reserves space). For GEO add `<time>` or JSON-LD only if the alarm is a real schedule.

## Edge cases

Hour 0 is "00" in the inner ring, value `"0"`. `defaultMinute` not in [0,15,30,45] shows an empty select: round it first. Midnight crossover handled by the +1440 rule. Browsers without base-select show the native list.

## Do not change

Option order (01..23, 00): the ring layout uses `nth-of-type`. The hour option `--alarm-dial-k` values. The 252px dial with radii 100 and 64.

## Tokens (public CSS variables)

`--alarm-dial-bg`, `-fg`, `-sub`, `-accent`, `-accent-ink`, `-rings`, `-rings-strong`, `-dial-bg`, `-dial-fg`, `-dial-inner-fg`, `-hint`, `-radius`, `-padding`, `-font`, `-digit-font`, `-hint-font`, `-dial-duration`, `-dial-ease`. All default to the values above; none use project theme tokens (the card is the source's own surface, the demo wrapper uses project tokens).

## Extra-functionality variations (documented, not built)

- Weekday chips (Mon-Sun) that toggle which days ring; "Rings in" then counts to the next enabled day.
- Minute step prop (5, 10) with a 12 or 6 tile picker.
- 12 h mode with AM/PM third select; dial keeps one ring.
- Snooze/enable switch bound to the live line.
- Drag the hand: pointer events on the dial that map the angle to the hour.
- Controlled `value`/`onValueChange` API.
