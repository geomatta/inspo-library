# Prompt: build the "wallpaper" select

Build a React + TypeScript + CSS component `Wallpaper`: a dark card with a phone lock-screen preview and a real `<select>` styled with the customizable select (`appearance: base-select`). The open list is a swipeable cover-flow. No libraries.

## Goal

Left: a phone (150 px wide, 9:18) with the time (`11:03`) and date (`Thursday 3 December`) over a gradient wallpaper. Right: title "Wallpaper", line "Swipe the covers, tap one to use it.", the select (swatch + name, caret), a handwritten hint "open it and swipe" with an arrow. Choosing a cover repaints the phone.

## Look

- Card: grid `auto 1fr`, gap 20, align-items center, padding 20, radius 20, background `oklch(.24 .02 265)`, border `1px solid oklch(1 0 0/.08)`, colour `oklch(.95 .005 265)`, `color-scheme: dark`, font `400 15px/1.5 system-ui`. Reference width 444 px. Under 560 px viewport: one column, `justify-items: center`, side column `justify-self: stretch`.
- Gradient recipe (phone and swatches), using per-element custom properties: `radial-gradient(var(--w1) var(--h1) at var(--x1) var(--y1), var(--c1), transparent), radial-gradient(var(--w2) var(--h2) at var(--x2) var(--y2), var(--c2), transparent), linear-gradient(var(--ang), var(--c3), var(--c4))`.
- Covers (w1 h1 x1 y1 c1 | w2 h2 x2 y2 c2 | ang c3 c4):
  - dune: 70% 50% 30% 20% oklch(92% .07 85) | 80% 60% 80% 85% oklch(58% .15 40) | 165deg oklch(80% .1 72) oklch(50% .12 38)
  - tide: 70% 50% 25% 15% oklch(90% .08 200) | 90% 60% 75% 90% oklch(38% .12 255) | 170deg oklch(70% .12 220) oklch(36% .1 250)
  - ember (default): 60% 45% 70% 25% oklch(82% .17 60) | 90% 70% 20% 90% oklch(36% .15 10) | 160deg oklch(62% .2 35) oklch(26% .09 330)
  - moss: 70% 50% 70% 20% oklch(88% .12 120) | 90% 60% 20% 85% oklch(34% .08 160) | 170deg oklch(66% .13 140) oklch(30% .06 170)
  - dusk: 70% 50% 25% 75% oklch(78% .14 20) | 80% 60% 75% 15% oklch(40% .14 295) | 180deg oklch(42% .14 290) oklch(70% .15 350)
  - frost: 70% 50% 30% 25% oklch(99% .01 230) | 90% 60% 80% 90% oklch(72% .08 235) | 165deg oklch(93% .03 220) oklch(74% .07 240)
  - orchard: 60% 45% 75% 25% oklch(88% .1 350) | 90% 60% 20% 85% oklch(62% .13 145) | 160deg oklch(84% .09 10) oklch(58% .12 150)
- Phone: width 150, `aspect-ratio: 9/18`, grid, `align-content: start`, `justify-items: center`, padding-top 28, `border: 5px solid oklch(.12 0 0)`, radius 28, white text, `text-shadow: 0 1px 8px oklch(0 0 0/.3)`, shadow `0 16px 34px oklch(0 0 0/.4)`, `aria-hidden`. Time: `600 38px/1 system-ui`, tabular numbers, letter-spacing -.02em, margin 0. Date: 11px, weight 500, margin `4px 0 0`.
- Heading h2: 17px, weight 650, letter-spacing -.01em, margin 0; sub 13px, opacity .65, margin-top 2; head margin-bottom 14.
- Select (inside `@supports (appearance: base-select)`; `appearance: base-select` on `select` and `select::picker(select)`): flex, align center, gap 10, width 100%, min-height 52, padding `6px 12px 6px 6px`, `border: 1px solid oklch(1 0 0/.14)`, radius 14, background `oklch(1 0 0/.06)`, hover `oklch(1 0 0/.1)`, weight 600, font and colour inherited, cursor pointer. Focus-visible: `outline: 2px solid oklch(.85 .1 250); outline-offset: 2px`. `select > button { display: contents }`. `::picker-icon { content: '›'; margin-inline-start: auto; font-size: 20px; opacity: .6; rotate: 90deg; transition: rotate 250ms }`, `:open` rotate 270deg. `selectedcontent`: flex, gap 10, align center; its swatch 26x38, radius 6.
- Picker: `--w: min(560px, calc(100vw - 24px))`; `position-area: block-end`; `position-try-fallbacks: none`; `box-sizing: border-box; inline-size: var(--w)`; `margin-block: 10px`; `padding: 16px calc((var(--w) - 112px) / 2)`; `scroll-padding-inline` the same value; `overflow: auto hidden`; `overscroll-behavior: contain`; `scroll-snap-type: x mandatory`; `scrollbar-width: none`; `perspective: 700px`; `border: 1px solid oklch(1 0 0/.12)`; radius 22; `background: oklch(.15 .012 265/.92)`; `backdrop-filter: blur(16px)`; `box-shadow: 0 24px 60px oklch(0 0 0/.55)`; `transition: opacity 220ms, translate 320ms cubic-bezier(.2,1.1,.4,1)`; `:open` gets `display: flex`; `@starting-style` opacity 0 and `translate: 0 -10px`.
- Option: grid, `justify-items: center`, gap 8, `flex: 0 0 auto`, width 112, padding `4px 0`, 13px, weight 600, no background, no outline, `scroll-snap-align: center`, `::checkmark` hidden, cursor pointer. Swatch (`i`): 96x140, radius 12, shadow `0 10px 22px oklch(0 0 0/.45)`, `outline: 2px solid transparent; outline-offset: 3px`, `transition: translate 200ms, outline-color 200ms`. Hover/focus-visible: `translate: 0 -5px`. Checked: outline colour white.
- Cover-flow tilt: option `animation: coverflow linear both; animation-timeline: view(inline 0px)`; keyframes 0% `transform: rotateY(58deg) scale(.8); opacity: .45`, 50% `transform: none; opacity: 1`, 100% `transform: rotateY(-58deg) scale(.8); opacity: .45`.
- Hint: absolute in the right column, `inset: calc(100% + 26px) 6px auto auto`, font `400 clamp(21px, 3.2vmin, 26px)/1 'Gochi Hand', 'Comic Sans MS', cursive`, colour `oklch(75% .02 265)`, label inline-block `rotate: -4deg`, `pointer-events: none`, `aria-hidden`, `transition: opacity 500ms, translate 500ms`. Arrow svg: height 22, absolute `inset: -26px 10px auto auto`, `rotate: -20deg`, `overflow: visible`, no fill, `stroke: currentcolor`, width 2.2, round caps and joins, non-scaling stroke, animation `2.4s ease-in-out infinite` moving `translate` to `0 -4px` at 50%.

## Install

`pnpm add @reactivecss/core` (0.10.0, MIT). Create a client helper `ReactiveRuntime` that runs `import('@reactivecss/core').then(m => m.start())` once in `useEffect`. Render it inside the card with `<style>{rules}</style>`. Keep the rules in a TS string (not a `.css` file), whitespace-only formatting.

## Props (all content is data; the component holds none)

```ts
type WallpaperArt = { w1: string; h1: string; x1: string; y1: string; c1: string; w2: string; h2: string; x2: string; y2: string; c2: string; ang: string; c3: string; c4: string };
type WallpaperCover = { value: string; label: string; art: WallpaperArt };
type WallpaperProps = {
    title: string; subtitle: string; covers: WallpaperCover[]; hint: string; label: string;
    locale?: string;        // default 'en-GB', set as lang on the card
    timePattern?: string;   // default 'HH:mm'
    datePattern?: string;   // default 'EEEE d MMMM'
    name?: string; defaultValue?: string; onValueChange?: (c: WallpaperCover) => void;
};
```

Test data for the demo only: title "Wallpaper", subtitle "Swipe the covers, tap one to use it.", hint "open it and swipe", label "Wallpaper", default cover ember. Covers (order): dune, tide, ember, moss, dusk, frost, orchard. Take the 13 art values of each from the reference screenshots of the source: two light spots (w1 h1 x1 y1 c1, w2 h2 x2 y2 c2) over a diagonal gradient (ang, c3, c4), for example ember = w1 60%, h1 45%, x1 70%, y1 25%, c1 oklch(82% .17 60), w2 90%, h2 70%, x2 20%, y2 90%, c2 oklch(36% .15 10), ang 160deg, c3 oklch(62% .2 35), c4 oklch(26% .09 330).

## Behaviour (Reactive CSS rules, generated from the props)

The select is uncontrolled (`defaultValue`). Do not put the art values inline on the lock screen (inline wins over rules); the swatches in the options keep inline values.

```css
[data-wallpaper] {
    --cover: state("ember");
    --tried: state(false);
    --now: live(time(), 1s);
    --clock-time: format(--now, "HH:mm");
    --clock-date: format(--now, "EEEE d MMMM");
    --attr-data-tried: when(--tried, "yes", "no");
}
[data-wallpaper] select { bind: --cover; }
[data-wallpaper] select:on(change) { --tried: set(true); }
[data-wallpaper] [data-part='time'] { text: var(--clock-time); }
[data-wallpaper] [data-part='date'] { text: var(--clock-date); }
[data-wallpaper] [data-part='lock'] { /* the 13 values of the first cover */ }
/* per cover: */
[data-wallpaper]:when(--cover == "dune") [data-part='lock'] {
    --wallpaper-w1: 70%; /* ... the other 12 values */
}
```

- Lock screen follows the chosen cover. Register the 13 values with `@property` (`inherits: false`; colours `<color>`, positions and sizes `<percentage>`, angle `<angle>`) and transition them on the phone: 700 ms, `c1` with `cubic-bezier(.4,0,.2,1)`, the others default easing.
- Clock text: server renders `--:--` and an empty date; the runtime writes the visitor's time and date every second.
- On change the hint fades out for good: plain CSS on `[data-tried='yes'] [data-part='hint']` (opacity 0, translateY 6px).

## Implementation rules

- Real `<select>`, uncontrolled (no React state); option content is swatch `i` plus a `span` with the name.
- HYDRATION: `<button><selectedcontent/></button>` only after hydration (`useSyncExternalStore(() => () => {}, () => true, () => false)`).
- Every base-select rule inside `@supports`; write `select:open::picker(select)`; style by data attributes.
- Fallback: plain native select with the same border and radius, listing cover names.

## Tokens (CSS variables on the root, with defaults)

`--wallpaper-bg` oklch(0.24 0.02 265); `-fg` oklch(0.95 0.005 265); `-border` oklch(1 0 0 / 0.08); `-field` oklch(1 0 0 / 0.06); `-field-hover` oklch(1 0 0 / 0.1); `-field-border` oklch(1 0 0 / 0.14); `-focus` oklch(0.85 0.1 250); `-picker-bg` oklch(0.15 0.012 265 / 0.92); `-picker-border` oklch(1 0 0 / 0.12); `-hint` oklch(75% 0.02 265); `-radius` 20px; `-radius-field` 14px; `-radius-picker` 22px; `-font-hint` 'Gochi Hand'; `-swap-duration` 700ms; `-open-duration` 320ms; `-open-ease` cubic-bezier(0.2,1.1,0.4,1); `-phone-width` 150px.

## Assets

- `components/forms/select/wallpaper/assets/hint-arrow.svg` (viewBox `0 0 50 100`, path `M2 98 C 1 60, 18 24, 48 3 M33 5 L49 2 L45 19`). Inline the path in JSX to use `currentColor`.
- `components/forms/select/_assets/fonts/fonts.css` and `gochi-hand.woff2` (family `Gochi Hand`).

## Browser support and fallback

Chromium: base-select 135+, `animation-timeline: view()` 115+. Elsewhere: plain select, the phone still follows the choice.

## Accessibility

`aria-label="Wallpaper"`, option names as text, decorative phone and hint `aria-hidden`, visible focus ring, 52 px control, forced-colors (`Highlight` outline on the checked cover), `prefers-reduced-motion` removes repaint transition, tilt, lift, bob and fades.

## Verification checklist

1. Closed card matches the reference (phone gradient, time, select with swatch).
2. Open: cover-flow centred on the chosen cover, side covers tilted and faded, checked cover outlined white.
3. Swipe/scroll snaps; hover lifts a cover; keyboard arrows and Enter select.
4. Choosing covers repaints the phone smoothly (700 ms) and hides the hint.
5. Clock shows the real time; no hydration warning.
6. 375 px: stacked layout, picker fits (`100vw - 24px`).
7. Reduced motion: no tilt, no repaint transition.
8. Non-Chromium: plain select, phone still follows.
