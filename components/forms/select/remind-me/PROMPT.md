# Prompt: build "Remind me" (drum-roll customizable select with live clock)

Build a React + TypeScript client component `RemindMe` (libraries: react and `@reactivecss/core`). A dark card "Remind me" with sub line "Call the plumber back", a select showing "in 15 minutes" whose open picker is a vertical drum, a handwritten hint "open it and scroll", and a result block "At 11:19" / "Thursday 3 December" computed as now + chosen minutes.

## Look (exact)

- Card: max width 444px, padding 20px, radius 18px, bg `radial-gradient(120% 100% at 15% 0%, oklch(.38 .1 276), oklch(.19 .04 272) 70%)`, text `oklch(.96 .01 270)`, shadow `0 18px 40px oklch(.2 .06 272 / .35)`, font `system-ui, -apple-system, 'Segoe UI', sans-serif` 15px/1.5. h2 17px/650, letter-spacing -0.01em, margin 0. Sub 13px `oklch(.8 .04 272)`, margin-top 2px. Head margin-bottom 16px.
- Select `appearance: base-select` (also `::picker(select)`): flex, centre, width 100%, min-height 54px, padding `0 16px`, border 1px `oklch(1 0 0 / .16)`, radius 14px, bg `oklch(1 0 0 / .07)` (hover `/ .11`, 150ms), font 19px/600, colour inherit. Focus ring `2px solid oklch(.84 .12 85)`, offset 2px. `<button><selectedcontent/></button>`, button `display: contents`. `::picker-icon`: content "", 10x16, `mask: url(assets/chevrons-updown.svg) center/contain no-repeat`, bg currentcolor, opacity .6, margin-inline-start auto.
- Picker: `position-area: center; position-try-fallbacks: none`, `inline-size: anchor-size(width)`, height 236px, `max-block-size: none`, padding `98px 0`, `scroll-padding-block: 97px`, `overflow: hidden auto`, `overscroll-behavior: contain`, `scroll-snap-type: y mandatory`, `scrollbar-width: none`, border 1px `oklch(1 0 0 / .16)`, radius 18px, shadow `0 24px 60px oklch(.1 .05 272 / .55)`, `perspective: 380px`. Background layers, top to bottom: (1) a band centred, 100% x 42px, no-repeat: linear-gradient with 1px lines `oklch(1 0 0 / .2)` at top and bottom and fill `oklch(1 0 0 / .07)` between; (2) `linear-gradient(oklch(.17 .04 272), transparent 32%, transparent 68%, oklch(.17 .04 272))`; (3) `oklch(.23 .05 272)`. Closed: opacity 0, `scale: 1 .4`; open: 1 / 1. Transition `opacity 180ms, scale 320ms cubic-bezier(.2,1.2,.4,1), display 320ms allow-discrete, overlay 320ms allow-discrete` and `@starting-style`.
- Option: flex, centre, height 40px, padding `0 12px`, 18px, no bg, radius 0, `scroll-snap-align: center`, `transition: color 150ms`, `animation: drum linear both; animation-timeline: view(0)`. Keyframes `drum`: 0% `rotate: x 72deg; opacity: .15`; 50% `rotate: x 0deg; opacity: 1`; 100% `rotate: x -72deg; opacity: .15`. Checked: colour `oklch(.86 .13 85)`, weight 650, `scroll-initial-target: nearest`. Unchecked hover/focus-visible: colour white. Hide `::checkmark`.
- Options (value in minutes): 5 "in 5 minutes", 10, 15 (selected), 20, 30, 45, 60 "in 1 hour", 90 "in 1½ hours", 120 "in 2 hours", 180 "in 3 hours", 240 "in 4 hours".
- Result paragraph: margin-top 22px, `display: grid`, colour `oklch(.8 .04 272)`. Content: text "At", then `<b>` time: 44px/1.05, weight 650, tabular-nums, letter-spacing -0.03em, `system-ui`, normal style, colour `oklch(.97 .01 270)`; then a span with the day.
- Hint: `position: absolute; z-index: 2; inset: 26px 18px auto auto`, font Gochi Hand `clamp(21px, 3.2vmin, 26px)`/1, colour `oklch(84% .05 272)`, nowrap, `pointer-events: none`, `transition: opacity 500ms, translate 500ms`. Label inline-block `rotate: -4deg`. Arrow svg (`assets/hint-arrow.svg`, `viewBox 0 0 50 100`): absolute, overflow visible, fill none, stroke currentcolor, width 2.2px, round caps and joins, path `vector-effect: non-scaling-stroke`, height 22px, `rotate: 160deg`, inset `calc(100% + 2px) 10px auto auto`, animation 2.4s ease-in-out infinite moving `translate` to `0 -4px` at 50%. After first use of the select: opacity 0, translate `0 -6px`.

## Install

`pnpm add @reactivecss/core` (0.10.0, MIT). Add a client helper that starts it once:

```tsx
'use client';
import { useEffect } from 'react';
let started = false;
export function ReactiveRuntime() {
    useEffect(() => {
        if (started) return;
        started = true;
        void import('@reactivecss/core').then((m) => m.start());
    }, []);
    return null;
}
```

Render `<ReactiveRuntime />` and `<style>{reactiveCss}</style>` inside the card. Keep `reactiveCss` in a TS string (not a `.css` import: a bundler can drop `:on()` and `:when()`), not minified.

## Component and test data

The component is the layout, style and behaviour. The content is test data passed as props.

```ts
type RemindMeOption = { value: number; label: string }; // minutes
type Props = {
    options: RemindMeOption[]; title: string; subtitle: string;
    atLabel: string; hint: string; defaultValue: number;
    drumLabel?: string; // default "When"
    onChange?: (minutes: number) => void;
    name?: string; locale?: string; className?: string;
};
```

Test data for the demo: options in 5, 10, 15, 20, 30, 45 minutes, 1 hour, 1½ hours, 2, 3, 4 hours (labels "in 5 minutes" ... "in 1 hour", "in 1½ hours" ...); title "Remind me"; subtitle "Call the plumber back"; atLabel "At"; hint "open it and scroll"; defaultValue 15; locale "en-GB".

## Behaviour (Reactive CSS rules, exact)

The card has `data-initial={defaultValue}`. The select is uncontrolled (`defaultValue`) with `data-part="drum"`. The time is `<b data-part="at">--:--</b>` and the date is `<span data-part="day" lang={locale}> </span>`: each holds one text node, which the runtime fills.

```css
[data-remind-me] {
    --rm-mins: state(attr(data-initial, 15));
    --rm-due: state(time());
    --rm-tried: state(false);
}
[data-remind-me]:on(every(1s, 20ms)) { --rm-due: set(time() + var(--rm-mins) * 60s); }
[data-remind-me] [data-part='drum']:on(change) {
    --rm-mins: set(event(value-as-number));
    --rm-due: set(time() + event(value-as-number) * 60s);
    --rm-tried: set(true);
}
[data-remind-me] [data-part='drum']:on(pointerdown) { --rm-tried: set(true); }
[data-remind-me] [data-part='drum']:on(keydown) { --rm-tried: set(true); }
[data-remind-me] [data-part='at'] { text: format(--rm-due, "HH:mm"); }
[data-remind-me] [data-part='day'] { text: format(--rm-due, "EEEE d MMMM"); }
[data-remind-me]:changed(--rm-mins) [data-part='at'] { animation: remind-me-figure 320ms cubic-bezier(0.2, 0.7, 0.3, 1) 1; }
[data-remind-me]:when(--rm-tried) [data-part='hint'] { opacity: 0; translate: 0 -6px; }
```

Plain CSS keyframes `remind-me-figure` (from opacity 0, translate `0 4px`). The hint has `transition: opacity 500ms, translate 500ms`. Under reduced motion set `animation: none !important` on the time figure.

React only forwards `onChange` (`Number(event.target.value)`).

Hydration: render `<button><selectedcontent/></button>` only after hydration (`useSyncExternalStore(()=>()=>{},()=>true,()=>false)`).
Style custom parts with `data-part` attributes (ESLint forbids invented class names). Write `select:open::picker(select)`, never `:popover-open`. Wrap base-select rules in `@supports (appearance: base-select)`.

## Tokens

`--remind-me-*` on the root, default as above: font, hand-font, ink, ink-strong, muted, card-bg, card-radius, card-shadow, field-bg, field-bg-hover, line, field-radius, accent, selected, picker-bg, picker-fade, picker-radius, picker-shadow, hint, ease, open-ease, open-duration.

## Assets

- `components/forms/select/remind-me/assets/chevrons-updown.svg` (mask, `viewBox 0 0 10 16`)
- `components/forms/select/remind-me/assets/hint-arrow.svg` (also inline in JSX for `currentColor`)
- `components/forms/select/_assets/fonts/gochi-hand.woff2` declared by `components/forms/select/_assets/fonts/fonts.css` (import it once).

## Fallback and a11y

Without base-select: a styled native select; the time still follows. `aria-label="When"`, `aria-describedby` to the result paragraph, hint `aria-hidden`. `prefers-reduced-motion`: no transitions, no drum tilt, no hint bob. Forced colors: `CanvasText` borders, `Highlight` for checked.

## Verify

1. Closed: select shows "in 15 minutes", result "At HH:MM" = now + 15 min, day line correct.
2. Open: picker scales from the centre, options tilt away from the centre band, "in 15 minutes" in amber.
3. Scroll or arrow to another option and choose it: result time updates with a fade.
4. Wait for the minute to change: time ticks without animation.
5. Hint disappears after first use. Keyboard: Space/Enter, arrows, Escape.
6. 375px: card fits, picker width = field width. Reduced motion respected. Compare with the reference screenshot.
