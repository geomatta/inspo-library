# Remind me: AI spec

## Anatomy

`article[data-remind-me]` > `header` (h2, `p[data-part=sub]`), `select[data-part=drum]` (`button > selectedcontent` after hydration, then 11 plain-text `option`s), `p[data-part=hint][aria-hidden]` (label + svg arrow), `p[data-part=when]` ("At" + `b[data-part=at]` + `span[data-part=day]`).

## Measured values

- Card: max 444 px, padding 20, radius 18, bg `radial-gradient(120% 100% at 15% 0%, oklch(.38 .1 276), oklch(.19 .04 272) 70%)`, colour `oklch(.96 .01 270)`, shadow `0 18px 40px oklch(.2 .06 272 / .35)`, font system-ui 15/1.5. h2 17/650 (-0.01em); sub 13px `oklch(.8 .04 272)`, margin-top 2; head margin-bottom 16.
- Select: flex, align centre, width 100%, min-height 54, padding `0 16`, 1px `oklch(1 0 0 / .16)`, radius 14, bg `oklch(1 0 0 / .07)` (hover `/ .11`, 150 ms), 19px/600. Focus ring 2px `oklch(.84 .12 85)`, offset 2. Chevron: 10x16 mask (`assets/chevrons-updown.svg`), opacity .6, margin-inline-start auto.
- Picker: `position-area: center` over the select, no fallbacks, width = anchor width, height 236, padding `98px 0`, `scroll-padding-block: 97px`, `overflow: hidden auto`, `overscroll-behavior: contain`, `scroll-snap-type: y mandatory`, no scrollbar, 1px `oklch(1 0 0 / .16)`, radius 18, shadow `0 24px 60px oklch(.1 .05 272 / .55)`, `perspective: 380px`. Background (3 layers): centre band 42px high (1px `oklch(1 0 0 /.2)` lines, fill `/.07`), vertical fade `oklch(.17 .04 272)` to transparent at 32% and 68% and back, base `oklch(.23 .05 272)`. Open: opacity 0 to 1 (180 ms), `scale: 1 .4` to 1 (320 ms `cubic-bezier(.2,1.2,.4,1)`), display/overlay 320 allow-discrete, `@starting-style`.
- Option: flex centre, height 40, padding `0 12`, 18px, no radius or bg, `scroll-snap-align: center`, colour transition 150 ms. Scroll-driven animation `drum` (`animation-timeline: view(0)`, linear, both): 0% `rotate: x 72deg; opacity .15`, 50% `rotate: x 0; opacity 1`, 100% `rotate: x -72deg; opacity .15`. Checked: colour `oklch(.86 .13 85)`, 650, `scroll-initial-target: nearest`. Hover/focus on unchecked: colour white. Check mark hidden.
- Result: margin-top 22, grid, colour `oklch(.8 .04 272)`; "At" 15px; time `b`: 44px/1.05, 650, tabular-nums, letter-spacing -0.03em, `oklch(.97 .01 270)`, system-ui, normal style; day line 15px.
- Hint: absolute, top 26 right 18, z 2, Gochi Hand 21-26px (`clamp(21px, 3.2vmin, 26px)`), colour `oklch(84% .05 272)`, nowrap, no pointer events; label rotated -4deg. Arrow svg (`viewBox 0 0 50 100`, stroke 2.2, round, `vector-effect: non-scaling-stroke`, height 22, rotate 160deg, inset `calc(100% + 2px) 10px auto auto`) bobs: 2.4 s ease-in-out infinite, `translate: 0 -4px` at 50%. After first use: opacity 0, translate `0 -6px` (500 ms).

## Component and test data

- Component: drum picker and scroll snap, clock logic, result block, figure animation, hint behaviour, hydration guard.
- Test data: in `demo.tsx` only. Option labels and minute values, title, subtitle, "At", hint text, start value (15), locale. `index.tsx` has no sample content; the only built-in strings are the placeholder `--:--` (before the runtime writes the time) and the default aria-label `When`.

```tsx
type RemindMeOption = { value: number /* minutes */; label: string };

<RemindMe
    options={[{ value: 15, label: 'in 15 minutes' }, { value: 60, label: 'in 1 hour' }]}
    title="Remind me"
    subtitle="Call the plumber back"
    atLabel="At"
    hint="open it and scroll"
    defaultValue={15}
    locale="en-GB"
    drumLabel="When"
    onChange={(minutes) => {}}
/>
```

## Behaviour (Reactive CSS, `reactive.ts`)

Runtime: `@reactivecss/core` 0.10.0, started by `<ReactiveRuntime />`. Rules are a TS string rendered in `<style>`. State lives on the card.

| Rule | Feature | What it does |
|---|---|---|
| `--rm-mins: state(attr(data-initial, 15))` | `state()`, `attr()` | Chosen minutes, read once from `data-initial`. |
| `--rm-due: state(time())` | `time()` | The reminder time, a datetime. |
| `card:on(every(1s, 20ms)) { --rm-due: set(time() + var(--rm-mins) * 60s) }` | `:on(every())` | The clock: now + minutes, refreshed every second. |
| `drum:on(change) { --rm-mins: set(event(value-as-number)); --rm-due: set(time() + event(value-as-number) * 60s); --rm-tried: set(true) }` | `:on()`, `event()` | A choice updates minutes and time at once. |
| `drum:on(pointerdown)`, `drum:on(keydown)` | `:on()` | Set `--rm-tried`. |
| `[data-part=at] { text: format(--rm-due, "HH:mm") }` | `text:`, `format()` | The time figure. |
| `[data-part=day] { text: format(--rm-due, "EEEE d MMMM") }` | `text:`, `format()` | The date. Language from the `lang` attribute of the span (`locale` prop). |
| `card:changed(--rm-mins) [data-part=at]` | `:changed()` | Figure animation (320 ms). Clock ticks do not animate. |
| `card:when(--rm-tried) [data-part=hint]` | `:when()` | Hint fades out after first use. |

Plain CSS: card, select, drum picker (scroll-driven `drum` keyframes), hint look and transition, keyframes `remind-me-figure` and `remind-me-bob`, reduced motion, forced colors.

Stays React: only `onChange` forwarding and the hydration guard. Nothing else; no React state. The server renders `--:--` and a space; the runtime writes the time after hydration.

- The select is uncontrolled (`defaultValue`), so a controlled `value` prop is not offered.
- Hydration: `<button><selectedcontent/></button>` after hydration only (`useSyncExternalStore`).
- Estimated: the original `figure-in` and hint-hide triggers are inferred from the markup; the timing values are the source's.

## A11y contract

Real select with `aria-label="When"` and `aria-describedby` pointing to the result paragraph. Hint is decorative (`aria-hidden`). 2px focus ring. Keyboard: native select (Space/Enter open, arrows, Enter choose, Escape close). Reduced motion: removes transitions and the drum tilt animation (all options fully visible). Forced colors: borders `CanvasText`, checked `Highlight`.

## Mobile / touch

Field is 54 px tall (above 44). Drum scrolls by touch (`overscroll-behavior: contain`). Hint is not interactive.

## SEO / GEO / performance

Real text for the option labels, time and day. Plain sentence structure ("At 11:19 Thursday 3 December"). Reserved height avoids layout shift. One interval per instance (1 s, light), cleaned on unmount. No dependency.

## Edge cases

SSR/JS off: native select, `--:--` time. Device clock in another timezone: uses the local timezone. `defaultValue` outside `options`: select shows the first option. Date rolls over midnight correctly (computed from the timestamp). Hint hidden when `hint=""`.

## Do not change

Hydration guard, `select:open::picker(select)`, `@supports` wrapper, `data-part` hooks, real options, `position-try-fallbacks: none` (keeps the drum centred on the field).

## Tokens

`--remind-me-*` (22 tokens, see `meta.ts` and the README table), aliased on the root as `--rm-*`.

## Extra functionality (documented, not built)

- Custom minutes input beside the drum.
- Add a second drum for days; show a full date.
- Fire a Notification at the chosen time (needs permission flow and persistence).
- 12 h clock option via `Intl.DateTimeFormat` with `hour12`.
