# Who's awake? time zone select: AI spec

Exact specification of the instance in `components/forms/select/whos-awake/`. Source look: card of the pen https://codepen.io/Maseone/pen/01a22332-7bc9-7302-aea6-b860cb87e6f9. The card is driven by Reactive CSS rules (see Reactive rules).

## Install and use
1. `pnpm add @reactivecss/core` (0.10.0, MIT).
2. Copy `components/forms/select/_shared/reactive-runtime.tsx` (a client component that calls `start()` once) or inline it.
3. Render `<ReactiveRuntime />` and `<style>{reactiveCss}</style>` inside the component root. The rules live in a TS string (`reactive.ts`), not in a `.css` file, because Next's CSS pipeline can drop `:on()` and `:when()`. Do not minify them.
4. Pass the data as props. Example:

```tsx
<WhosAwake
  title="Who's awake?" subtitle="Pick a teammate." selectLabel="Teammate"
  awakeText="Awake." asleepText="Probably asleep."
  defaultValue="Europe/Lisbon"
  teammates={[{ zone: 'Europe/Lisbon', name: 'Ana Costa', place: 'Lisbon', initials: 'AC', hue: 30 }]}
/>
```

## Component and test data
Component: the card, the teammate select with a live time per row, the large clock, the day line, the awake/asleep line, the night palette. Test data (only in `demo.tsx`): teammate names, places, initials, hues and zones, titles and both status lines.

## Props
```ts
type WhosAwakeTeammate = { zone: string; name: string; place: string; initials: string; hue: number };
type WhosAwakeProps = {
  title: string; subtitle: string; selectLabel: string; awakeText: string; asleepText: string;
  teammates: WhosAwakeTeammate[];
  defaultValue?: string; onValueChange?: (zone: string) => void; name?: string;
  awakeFrom?: number; awakeUntil?: number; lang?: string;
  className?: string; style?: CSSProperties;
};
```

## Reactive rules (`reactive.ts`)
State belongs to the element that declares it. Descendants read it. Every selector is scoped under `[data-whos-awake]`.

| State or rule | Declared as | Changed by | Used for |
|---|---|---|---|
| `--wa-zone` on the card | `state(attr(data-zone))` | select `change`: `set(event(value))` | All times of the face |
| `--wa-from`, `--wa-until` | `state(attr(data-from, 7))`, `state(attr(data-until, 22))` | - | Awake window |
| `--wa-now` (computed) | `live(time(), 1s)` | ticks every second | Input of every time value |
| `--wa-hm`, `--wa-ss`, `--wa-day`, `--wa-hr` (computed) | `format(timezone(--wa-now, --wa-zone), ...)` | - | `content: var(...)` on `hm`, `seconds`, `day`; hour for the night condition |
| `--wa-tz` on each `txt` and `aside` | `state(attr(data-tz))` | - | Zone of that row (also inside the `selectedcontent` clone) |
| row time and hour (inline in the rule) | `format(timezone(--wa-now, --wa-tz), "HH:mm" or "H")` | - | `text:` of `aside` and the row asleep condition. Not stored as a custom property: the select clones row content, and a cloned inline value blocks the runtime. |
| night | - | `:when(--wa-hr < --wa-from or --wa-hr >= --wa-until)` | Night palette, asleep text, amber dot |
| row asleep | - | `:when(format(timezone(--wa-now, --wa-tz), "H") < --wa-from or ... >= --wa-until)` | Dim name, moon after the time |
| hop | - | `:changed(--wa-zone)` | Closed-control animation |

Plain CSS: layout, the customizable select, the night colour mix (`@property --whos-awake-night`), keyframes, reduced motion, forced colors. React: the hydration pattern for `<button><selectedcontent>`, the `onValueChange` callback and the markup.

```css
@reactivecss/core`).
 * Kept in a TS string on purpose: Next's CSS pipeline can drop `:on()` and `:when()`.
 * Render it as `<style>{reactiveCss}</style>` next to `<ReactiveRuntime />`.
 * Do not minify: an empty rule can be meaningful to the runtime.
 */
export const reactiveCss = `
[data-whos-awake] {
    --wa-zone: state(attr(data-zone));
    --wa-from: state(attr(data-from, 7));
    --wa-until: state(attr(data-until, 22));
    --wa-now: live(time(), 1s);
    --wa-hm: format(timezone(--wa-now, --wa-zone), "HH:mm");
    --wa-ss: format(timezone(--wa-now, --wa-zone), "ss");
    --wa-day: format(timezone(--wa-now, --wa-zone), "EEEE d MMMM");
    --wa-hr: format(timezone(--wa-now, --wa-zone), "H");
}

[data-whos-awake] [data-part="select"]:on(change) {
    --wa-zone: set(event(value));
}

[data-whos-awake] [data-part="hm"] {
    content: var(--wa-hm);
}

[data-whos-awake] [data-part="seconds"] {
    content: var(--wa-ss);
}

[data-whos-awake] [data-part="day"] {
    content: var(--wa-day);
}

[data-whos-awake]:when(--wa-hr < --wa-from or --wa-hr >= --wa-until) {
    --whos-awake-night: 1;
}

[data-whos-awake]:when(--wa-hr < --wa-from or --wa-hr >= --wa-until) [data-part="awake-text"] {
    display: none;
}

[data-whos-awake]:when(--wa-hr < --wa-from or --wa-hr >= --wa-until) [data-part="asleep-text"] {
    display: inline;
}

[data-whos-awake]:when(--wa-hr < --wa-from or --wa-hr >= --wa-until) [data-part="say"]::before {
    background: var(--whos-awake-asleep-dot);
    box-shadow: color-mix(in oklch, var(--whos-awake-asleep-dot) 20%, transparent) 0 0 0 4px;
}

[data-whos-awake] [data-part="txt"],
[data-whos-awake] [data-part="aside"] {
    --wa-tz: state(attr(data-tz));
}

[data-whos-awake] [data-part="aside"] {
    text: format(timezone(--wa-now, --wa-tz), "HH:mm");
}

[data-whos-awake] option [data-part="txt"]:when(format(timezone(--wa-now, --wa-tz), "H") < --wa-from or format(timezone(--wa-now, --wa-tz), "H") >= --wa-until) {
    opacity: var(--whos-awake-asleep-opacity);
}

[data-whos-awake] [data-part="aside"]:when(format(timezone(--wa-now, --wa-tz), "H") < --wa-from or format(timezone(--wa-now, --wa-tz), "H") >= --wa-until)::after {
    content: " \263E";
    opacity: 1;
}

[data-whos-awake]:changed(--wa-zone) selectedcontent {
    animation: whos-awake-hop var(--whos-awake-hop-duration) cubic-bezier(0.2, 0.7, 0.3, 1) 1;
}
```

## Anatomy
1. `article[data-whos-awake]` root with `data-zone`, `data-from`, `data-until` (inputs for the reactive rules). While the chosen teammate is asleep the card matches a `:when()` rule that sets `--whos-awake-night: 1`.
2. `header[data-part=head]` (`h2`, `p[data-part=sub]`).
3. `select[data-part=select]` full width. Each `option` has an inline `--i` (stagger index). Option content: `span[data-part=ico]` (initials, `--h` hue), `span[data-part=txt]` (name text plus `span[data-part=desc]` place), `span[data-part=aside]` (local time).
4. `div[data-part=face]`: `p[data-part=big]` (time plus `span[data-part=seconds]`), `p[data-part=day]`, `p[data-part=say]` (`aria-live="polite"`).

## Measured values
### Card
- Root element `<article data-whos-awake>`: padding 20px, border 1px `oklch(0.24 0.01 260 / 0.08)`, radius 18px, background white, shadow `oklch(0 0 0 / 0.04) 0 1px 2px, oklch(0.3 0.02 260 / 0.07) 0 12px 32px`.
- Text: `system-ui, -apple-system, 'Segoe UI', sans-serif`, 15px / 1.5, weight 400, ink `oklch(0.24 0.01 260)`, antialiased.
- Title `h2`: 17px, weight 650, letter-spacing -0.01em, margin 0. Sub line: 13px, `oklch(0.5 0.01 260)`, margin 2px 0 0.
- Header: flex, space-between, gap 12px, margin-bottom 16px.

### Select (customizable select, `appearance: base-select`)
- Closed control: inline-flex, gap 10px, min-height 42px (44px on `pointer: coarse`), padding 5px 12px 5px 7px, border 1px `oklch(0.24 0.01 260 / 0.16)`, radius 12px, white background, shadow `oklch(0 0 0 / 0.06) 0 1px 2px`, line-height 1.25, cursor pointer.
- Transitions: border-color 150ms, box-shadow 150ms, background-color 250ms, color 250ms.
- Hover: border colour mixed 25% towards currentcolor (oklch). Focus-visible: outline 2px `oklch(0.55 0.17 255)`, offset 2px. Open: ring `0 0 0 4px` of the focus colour at 18%.
- `<button>` inside the select is `display: contents`. `<selectedcontent>` is inline-flex, gap 9px, align center.
- Chevron (`::picker-icon`): 10x6px, `assets/chevron.svg` as a mask on `currentcolor`, opacity 0.5, margin-inline-start auto; rotates 180deg when open, 300ms `cubic-bezier(0.3, 1.5, 0.5, 1)`.
- Picker (`::picker(select)`): margin-block 6px, padding 5px, border 1px `oklch(0.24 0.01 260 / 0.1)`, radius 15px (control radius + 3), shadow `oklch(0.2 0.02 260 / 0.18) 0 14px 36px, oklch(0.2 0.02 260 / 0.08) 0 2px 6px`.
- Picker motion: closed = opacity 0, translate 0 -6px, scale 0.96, origin 50% 0. Open = 1, 0, 1. Transitions: opacity 160ms; translate and scale 260ms `cubic-bezier(0.2, 1.2, 0.4, 1)`; `display` and `overlay` 260ms allow-discrete. `@starting-style` repeats the closed values.
- Options: flex, gap 10px, min-height 40px, padding 6px 30px 6px 7px, radius 9px (control radius - 3), hover and focus background `oklch(0.24 0.01 260 / 0.06)`, background transition 120ms. Checked: weight 600. `::checkmark`: absolute, inset-inline-end 10px, focus colour, weight 700.
- Option entrance when the picker opens: 280ms `cubic-bezier(0.2, 0.9, 0.3, 1)`, `backwards`, from opacity 0 and translate 0 -4px, delay 24ms x option index (index set inline as `--i`, first option 0).
- Round badge `[data-part='ico']`: 28px circle, font `600 13px / 1 system-ui`. `desc` line: 12px, weight 400, opacity 0.6.
- Change feedback ("hop"): when the value changes the chosen content (`selectedcontent`) animates opacity 0.2 -> 1 and translate `0 7px` -> `0 0`, 320ms `cubic-bezier(0.2, 0.7, 0.3, 1)` (a Reactive CSS `:changed()` rule starts the keyframes; no animation under reduced motion).

### Who's awake specifics
- Select is full width (100%). `selectedcontent` is `flex: 1 1 0`.
- Badge: 28px, font-size 11px, background `oklch(90% 0.06 <hue>)`, text `oklch(42% 0.11 <hue>)`. Hues: Maya Ruiz 250, Inês Moura 30, Amani Otieno 140, Priya Nair 70, Haruto Sato 0, Liam Walsh 200.
- Row text: name (weight 400, 600 when checked) over the place (12px, opacity 0.6). Time (`aside`): tabular numbers, min-width 7ch, text-align end, margin-inline-start auto, padding-inline-start 14px, opacity 0.7, weight 400.
- Time zones and places: America/New_York "New York", Europe/Lisbon "Lisbon" (default), Africa/Nairobi "Nairobi", Asia/Kolkata "Bengaluru", Asia/Tokyo "Tokyo", Australia/Sydney "Sydney". Initials: MR, IM, AO, PN, HS, LW.
- Asleep rule: local hour < 7 or >= 22 (props `awakeFrom`, `awakeUntil`). The source pen shows 05:03 asleep and 21:03 awake, 07:00 to 21:59 is awake.
- Asleep rows in the list: the text block (`txt`) has opacity 0.55, and the time gets " ☾" (U+263E). Room for the moon is always reserved (opacity 0 when awake) so times do not shift. In the closed control the moon appears only while the chosen teammate is asleep.
- Clock face: grid, margin-top 22px. Big time: system-ui, `clamp(48px, 8vw, 64px)`, weight 650, line-height 1, letter-spacing -0.035em, tabular numbers. Seconds: 0.38em, margin-left 6px, letter-spacing 0, opacity 0.5. Date: margin-top 8px, opacity 0.65, "Thursday 3 December" (weekday, day, month, `en-GB`).
- Say line: flex, gap 8px, margin-top 16px, 14px. Dot 8px circle `oklch(0.68 0.16 150)` with a 4px halo at 20%. Asleep: dot `oklch(0.82 0.1 90)` (amber). Texts: "Awake. A good time to call." / "Probably asleep. Send a message instead."
- Night palette (mixed by the registered `--whos-awake-night`, 0 to 1, transition 900ms): card `oklch(100% 0 0)` -> `oklch(23% 0.05 272)`; control `oklch(100% 0 0)` -> `oklch(31% 0.05 272)`; picker -> `oklch(27% 0.05 272)`; ink `oklch(24% 0.01 260)` -> `oklch(94% 0.02 272)`; line `oklch(24% 0.01 260 / 0.16)` -> `oklch(94% 0.02 272 / 0.18)`; hover `oklch(24% 0.01 260 / 0.06)` -> `oklch(94% 0.02 272 / 0.1)`; sub text `oklch(50% 0.01 260)` -> `oklch(76% 0.03 272)`.

## Behaviour
- Live clock: `--wa-now: live(time(), 1s)` on the card (Reactive CSS). Times are `format(timezone(--wa-now, zone), "HH:mm")`, written into the DOM with `content: var(--...)`. Server HTML shows `--:--` and `--` until the runtime starts, so there is no hydration mismatch.
- The clone inside `<selectedcontent>` is browser-owned; an effect keeps its time text equal to the option's, so the closed control ticks too.
- Choosing a teammate: hop on the closed control, clock face, date and say line switch to that zone; night fades in or out over 900ms.
- Seconds are read from the chosen zone (all zones share seconds).

## States
| State | Look |
|---|---|
| Rest | White control, shadow `0 1px 2px`. |
| Hover | Border mixes 25% towards the text colour. |
| Focus-visible | 2px focus outline, offset 2px. |
| Open | 4px ring (focus colour 18%), chevron up, picker animates in, options stagger. |
| Option hover/focus | Hover background. |
| Option checked | Weight 600, check mark (grid variant: tinted row). |
| Unsupported browser | Plain native select, same options. |

## Accessibility contract
- Real `<select>` with real `<option>` elements: label (`aria-label`), keyboard (arrows, Home/End, type-ahead, Enter, Space, Escape), forms (`name`, `value`, `FormData`) and screen readers work as with any native select.
- Card is an `<article>` labelled by its `<h2>`. Decorative badges, dots and hints are `aria-hidden`; the real text stays in the option content.
- Focus is always visible (2px outline, offset 2px, 3:1 against the card). Hover is never the only way to reach anything.
- `prefers-reduced-motion: reduce`: no picker, chevron, option, hint or colour transitions, and no hop animation.
- `forced-colors: active`: system colours for card border, control, picker and the checked row; swatches keep their colour (`forced-color-adjust: none`).
- Tap targets: control min-height 44px on touch devices; options are 40px tall inside a picker that the browser lays out for touch.

## Mobile and touch
- Control min-height 44px on `(pointer: coarse)`. No hover-only behaviour. The picker is the browser's own popover (light dismiss, Escape).
- Width follows the container (the demo uses 444px, the original card width); it works at 375px.

## SEO, GEO, optimization
- Dependencies: React and `@reactivecss/core@0.10.0`. One small client island; CSS file scoped by `[data-whos-awake]`.
- No per-frame JS. All motion is CSS (`transform`-like properties: `translate`, `scale`, `rotate`, `opacity`) or a Reactive CSS rule that starts a keyframe animation on change.
- Hydration: the browser fills `<selectedcontent>` before React hydrates, so the `<button><selectedcontent/></button>` pair renders after hydration only (`useSyncExternalStore`). Server HTML and non-Chromium browsers get a plain native select with the same options.
- SEO: semantic `article`, `h2`, `ul`/`li` and real text in the DOM (also in non-selected options). No layout shift: the card has fixed paddings and the clock/price slots keep their size.
- GEO: plain factual text, one `h2` per card, stable option values. No JSON-LD hook (no schema.org type fits).

## Edge cases
- Half-hour zones (Kolkata +5:30) work; the hour is read from the formatted parts.
- Midnight shows `00:xx` (pattern `HH`). Daylight saving comes from the browser time zone data.
- Unknown zone: the runtime reports it and shows nothing; pass valid IANA names.
- There is no fixed-time prop: the clock is always live.

## Do not change
- Keep real `<option>` elements inside the `<select>` (the picker content is those options).
- Render `<button><selectedcontent/></button>` after hydration only.
- Write `select:open::picker(select)`, not `::picker(select):popover-open` (Next's CSS parser rejects it). Keep base-select rules inside `@supports (appearance: base-select)`.
- Style custom parts through `data-part` / `data-*` attributes, not invented class names.

## Tokens
Defined on `[data-whos-awake]` (the CSS file is the source of truth):
- `--whos-awake-font`: `system-ui, -apple-system, 'Segoe UI', sans-serif`
- `--whos-awake-card-border`: `oklch(0.24 0.01 260 / 0.08)`
- `--whos-awake-card-radius`: `18px`
- `--whos-awake-card-padding`: `20px`
- `--whos-awake-card-shadow`: `oklch(0 0 0 / 0.04) 0 1px 2px, oklch(0.3 0.02 260 / 0.07) 0 12px 32px`
- `--whos-awake-control-radius`: `12px`
- `--whos-awake-control-height`: `42px`
- `--whos-awake-focus`: `oklch(0.55 0.17 255)`
- `--whos-awake-ico-bg-day`: `oklch(0.24 0.01 260 / 0.07)`
- `--whos-awake-avatar-bg`: `90% 0.06`
- `--whos-awake-avatar-ink`: `42% 0.11`
- `--whos-awake-awake-dot`: `oklch(0.68 0.16 150)`
- `--whos-awake-asleep-dot`: `oklch(0.82 0.1 90)`
- `--whos-awake-asleep-opacity`: `0.55`
- `--whos-awake-card-bg-day`: `oklch(100% 0 0)`
- `--whos-awake-card-bg-night`: `oklch(23% 0.05 272)`
- `--whos-awake-control-bg-day`: `oklch(100% 0 0)`
- `--whos-awake-control-bg-night`: `oklch(31% 0.05 272)`
- `--whos-awake-picker-bg-day`: `oklch(100% 0 0)`
- `--whos-awake-picker-bg-night`: `oklch(27% 0.05 272)`
- `--whos-awake-ink-day`: `oklch(24% 0.01 260)`
- `--whos-awake-ink-night`: `oklch(94% 0.02 272)`
- `--whos-awake-line-day`: `oklch(24% 0.01 260 / 0.16)`
- `--whos-awake-line-night`: `oklch(94% 0.02 272 / 0.18)`
- `--whos-awake-hover-day`: `oklch(24% 0.01 260 / 0.06)`
- `--whos-awake-hover-night`: `oklch(94% 0.02 272 / 0.1)`
- `--whos-awake-muted-day`: `oklch(50% 0.01 260)`
- `--whos-awake-muted-night`: `oklch(76% 0.03 272)`
- `--whos-awake-night-duration`: `900ms`
- `--whos-awake-hop-duration`: `320ms`
- `--whos-awake-card-bg`: `color-mix( in oklch, var(--whos-awake-card-bg-day), var(--whos-awake-card-bg-night) calc(var(--whos-awake-night) * 100%) )`
- `--whos-awake-control-bg`: `color-mix( in oklch, var(--whos-awake-control-bg-day), var(--whos-awake-control-bg-night) calc(var(--whos-awake-night) * 100%) )`
- `--whos-awake-picker-bg`: `color-mix( in oklch, var(--whos-awake-picker-bg-day), var(--whos-awake-picker-bg-night) calc(var(--whos-awake-night) * 100%) )`
- `--whos-awake-ink`: `color-mix( in oklch, var(--whos-awake-ink-day), var(--whos-awake-ink-night) calc(var(--whos-awake-night) * 100%) )`
- `--whos-awake-control-line`: `color-mix( in oklch, var(--whos-awake-line-day), var(--whos-awake-line-night) calc(var(--whos-awake-night) * 100%) )`
- `--whos-awake-hover`: `color-mix( in oklch, var(--whos-awake-hover-day), var(--whos-awake-hover-night) calc(var(--whos-awake-night) * 100%) )`
- `--whos-awake-muted`: `color-mix( in oklch, var(--whos-awake-muted-day), var(--whos-awake-muted-night) calc(var(--whos-awake-night) * 100%) )`
- `--whos-awake-ico-bg`: `var(--whos-awake-ico-bg-day)`

## Adding extra-functionality variations (documented, not built)
- 12-hour clock: switch `hourCycle` to `h12` and add `dayPeriod` text.
- Working hours per person: replace `awakeFrom/awakeUntil` with per-teammate windows and a third "busy" state (amber).
- Meeting planner: add a second select (time) and show which teammates are awake at that time.
- Sort by awake first: sort `teammates` by `isAwake` before rendering.
