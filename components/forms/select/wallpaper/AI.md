# Wallpaper select: AI spec

## Anatomy

`article[data-wallpaper]` (grid `auto 1fr`, gap 20) > `div[data-part=lock][aria-hidden]` (phone: `p.time`, `p.date`) + `div[data-part=side]` (relative) > `header` (h2, `p.sub`), `select[data-part=cover]`, `p[data-part=hint]` (aria-hidden).
Select children: `button > selectedcontent` (after hydration only), `option`s each with `i[data-part=art]` and `span` (name). The lock and each art carry the 13 art values as inline custom properties `--wallpaper-w1 ... --wallpaper-c4`.

## Measured values

- Card: padding 20, radius 20, background `oklch(.24 .02 265)`, border `1px solid oklch(1 0 0/.08)`, colour `oklch(.95 .005 265)`, `color-scheme: dark`, font `400 15px/1.5` system-ui, align-items center.
- Phone: width 150, `aspect-ratio: 9/18`, padding-top 28, border `5px solid oklch(.12 0 0)`, radius 28, white text with `text-shadow 0 1px 8px oklch(0 0 0/.3)`, shadow `0 16px 34px oklch(0 0 0/.4)`. Time `600 38px/1` system-ui, tabular, letter-spacing -.02em. Date 11px weight 500, margin-top 4.
- Art recipe (lock and swatches): `radial-gradient(w1 h1 at x1 y1, c1, transparent), radial-gradient(w2 h2 at x2 y2, c2, transparent), linear-gradient(ang, c3, c4)`.
- Covers (w1 h1 x1 y1 c1 | w2 h2 x2 y2 c2 | ang c3 c4): see `DEFAULT_COVERS` in `index.tsx` (dune, tide, ember, moss, dusk, frost, orchard; default ember).
- Heading h2 17px/650, sub 13px opacity .65, head margin-bottom 14.
- Select: flex, gap 10, width 100%, min-height 52, padding `6px 12px 6px 6px`, border `1px solid oklch(1 0 0/.14)`, radius 14, background `oklch(1 0 0/.06)` (hover `/.1`), weight 600. Focus `2px solid oklch(.85 .1 250)`, offset 2. Icon `›` 20px, opacity .6, rotate 90deg (open 270deg), `rotate 250ms`. Selected swatch 26x38, radius 6, gap 10.
- Picker: `--w: min(560px, 100vw - 24px)`; `position-area: block-end`, no fallbacks; width `--w`; margin-block 10; padding `16px calc((w - 112px)/2)`; same `scroll-padding-inline`; `overflow: auto hidden`; `overscroll-behavior: contain`; `scroll-snap-type: x mandatory`; no scrollbar; `perspective: 700px`; border `1px solid oklch(1 0 0/.12)`; radius 22; background `oklch(.15 .012 265/.92)` + `blur(16px)`; shadow `0 24px 60px oklch(0 0 0/.55)`; `display: flex` when open.
- Option: grid, centred, gap 8, width 112, padding `4px 0`, 13px weight 600, no background or outline, `scroll-snap-align: center`, `flex: 0 0 auto`. Art 96x140, radius 12, shadow `0 10px 22px oklch(0 0 0/.45)`, outline `2px transparent`, offset 3. Hover/focus: `translate 0 -5px`. Checked: outline white.
- Hint: absolute in `side`, `inset: calc(100% + 26px) 6px auto auto`, `400 clamp(21px, 3.2vmin, 26px)/1 'Gochi Hand'`, colour `oklch(75% .02 265)`, label rotate -4deg; svg height 22, `inset: -26px 10px auto auto`, rotate -20deg, stroke 2.2, bob 2.4 s.
- Under 560 px viewport: one column, phone centred, side stretched.

## Timings and easing

- Lock repaint on change: 700 ms; `c1` uses `cubic-bezier(.4,0,.2,1)`, the other 12 values `ease`. Works because the 13 values are registered with `@property` (`inherits: false`).
- Picker enter (`@starting-style`): opacity 220 ms, translate from `0 -10px` 320 ms `cubic-bezier(.2,1.1,.4,1)`.
- Cover-flow: keyframes 0% `rotateY(58deg) scale(.8)` opacity .45; 50% rest, opacity 1; 100% `rotateY(-58deg) scale(.8)` opacity .45, `animation-timeline: view(inline 0px)`, linear, fill both. Driven by scroll position, no JS.
- Swatch lift 200 ms, outline colour 200 ms, hint fade 500 ms.

## Component and test data

- Component: lock screen preview, cover-flow picker, morph, clock, hint, reactive rules (`index.tsx`, `wallpaper.css`, `reactive.ts`).
- Test data (only in `demo.tsx`): "Wallpaper", the subtitle, the seven covers (dune, tide, ember, moss, dusk, frost, orchard) with their 13 art values, hint "open it and swipe", label.
- Required props: `title`, `subtitle`, `covers`, `hint`, `label`. Optional: `locale`, `timePattern`, `datePattern`, `name`, `defaultValue`, `onValueChange`.

```ts
type WallpaperArt = { w1: string; h1: string; x1: string; y1: string; c1: string; w2: string; h2: string; x2: string; y2: string; c2: string; ang: string; c3: string; c4: string };
type WallpaperCover = { value: string; label: string; art: WallpaperArt };
```

## Reactive CSS (`@reactivecss/core` 0.10.0)

Rules live in `reactive.ts` (`createReactiveCss`, built from the props) and render as `<style>` next to `<ReactiveRuntime />`.

| Feature | Rule |
|---|---|
| State on the card | `--cover: state("ember")`, `--tried: state(false)` |
| Select to state | `select { bind: --cover; }` |
| Event | `select:on(change) { --tried: set(true); }` |
| Hint fade | `--attr-data-tried: when(--tried, "yes", "no")`; plain CSS fades `[data-tried='yes'] [data-part=hint]` |
| Clock | `--now: live(time(), 1s)`; `--clock-time: format(--now, "HH:mm")`; `--clock-date: format(--now, "EEEE d MMMM")`; `[data-part=time] { text: var(--clock-time) }`, same for date |
| Lock repaint | per cover: `:when(--cover == "x") [data-part=lock] { --wallpaper-w1: ...; (13 values) }`; a base rule sets the first cover |

Stays plain CSS: all look, the `@property` registrations and the 700 ms transition (the morph), cover-flow scroll-driven animation, hint arrow, forced colours, reduced motion.
Stays React: the hydration gate for `button > selectedcontent`, the `onValueChange` callback, the swatch art on each option (inline custom properties), the placeholder clock text (`--:--`, empty date) that the runtime overwrites.

Behaviour: native selection (tap, Enter, arrows). Swipe or scroll the picker, snap centres a cover. The lock screen is `aria-hidden` (decorative preview). No controlled `value` prop: the state is owned by CSS.

## Accessibility

Native select with `aria-label` "Wallpaper"; option text = cover name (swatch is decorative, `i` has no text). Visible 2px focus ring. Control 52 px, covers 112 px wide. Forced colours: checked outline `Highlight`. Reduced motion: no repaint transition, no tilt animation, no hover lift, no arrow bob, no hint fade (cover-flow tilt is also off, covers show flat).

## Mobile and touch

Horizontal swipe with `overscroll-behavior: contain` and mandatory snap; picker width `min(560px, 100vw - 24px)`; card stacks under 560 px; touch targets above 44 px.

## SEO, GEO and optimization

Heading h2 and sub line are real text; option names are real text. No images, so no layout shift; the phone has a fixed aspect ratio. Small client island, no dependency; all motion is CSS (scroll-driven and registered-property transitions); clock tick is one interval. Cover colours are data, so a sitemap of themes can be derived from `covers`.

## Edge cases

Unknown `value` falls back to the first cover. Fewer than 3 covers: edge covers still centre thanks to the large inline padding. Without `animation-timeline` support covers are flat (no tilt) but work. Hydration gate for `selectedcontent` as in the other instances.

## Do not change

Hydration gate; `@supports` wrapper; `select:open::picker(select)`; the 13 `@property` registrations (without them the lock jumps instead of morphing); data-attribute styling.

## Dependencies

`@reactivecss/core@0.10.0` (MIT). Install with `pnpm add @reactivecss/core`; helper `_shared/reactive-runtime.tsx`.

## Tokens

`--wallpaper-*` listed in `meta.ts` and the README; cover colours via the `art` prop.

## Extra-functionality variations (document only)

- Image covers: replace the gradient `i` with `<img width height alt>` and set the lock background to the same image.
- Per-cover apply button and persistence in `localStorage`.
- Dark/light lock text colour by cover luminance.
