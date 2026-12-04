# Week tasks: AI spec

## Anatomy

`article[data-week-tasks]` > `header` (h2 title, `p` sub) > `ol` of `li[data-part=task][data-st][data-initial]` (span title + `select[data-part=status]`) > `footer[data-part=progress]` (count text + `span[role=progressbar]` > `i`).
Select children: `button > selectedcontent` (only after hydration), then `option`s containing `span[data-part=dot]` + `span[data-part=text]` (label, hidden ` - ` separator, `span[data-part=desc]`).

## Measured values

- Card: max 444 px, padding 20, 1px border `oklch(0.24 0.01 260 / 0.08)`, radius 18, white, shadow `0 1px 2px oklch(0 0 0/.04), 0 12px 32px oklch(.3 .02 260/.07)`. Font `system-ui` 15/1.5, ink `oklch(0.24 0.01 260)`.
- Head margin-bottom 16. h2 17/650, letter-spacing -0.01em. Sub 13px, `oklch(0.5 0.01 260)`, margin-top 2.
- List: flex column, gap 6. Row: flex, space-between, gap 10, padding `7 7 7 13`, radius 12, bg `oklch(0.97 0.005 85)`.
- Title: `text-decoration: line-through transparent`, transition color + decoration-color 300 ms. Done: color `oklch(0.56 0.01 260)`, decoration `currentcolor`.
- Pill: inline-flex, gap 7, min-height 32, padding `3px 11px 3px 9px`, border 1px transparent, radius 999, 13px/600, line-height 1.25, no shadow. Transition border-color 150, background and color 250. Colours per status in the README table (`bg`, `ink`, `dot`).
- selectedcontent: inline-flex, gap 9, description hidden. Dot 8px circle.
- Chevron: 10x6 mask (`assets/chevron-down.svg`), currentcolor, opacity .5, margin-inline-start auto, rotate 180deg when open (300 ms `cubic-bezier(0.3,1.5,0.5,1)`).
- Picker: margin-block 6, padding 5, border 1px `oklch(0.24 0.01 260 / 0.1)`, radius 14, bg white, text colour = the pill ink of that row, shadow `0 14px 36px oklch(.2 .02 260/.18), 0 2px 6px oklch(.2 .02 260/.08)`. Closed: opacity 0, translate `0 -6px`, scale .96, origin `50% 0`. Open transition: opacity 160, translate and scale 260 `cubic-bezier(0.2,1.2,0.4,1)`, display/overlay 260 allow-discrete. `@starting-style` mirrors the closed state.
- Option: flex, gap 10, min-height 40, padding `6px 30px 6px 7px`, radius 9, hover/focus-visible bg `oklch(0.24 0.01 260 / 0.06)` (120 ms), checked weight 600, checkmark absolute right 10, `oklch(55% 0.17 255)`, 700. Stagger on open: 280 ms `cubic-bezier(0.2,0.9,0.3,1)`, delay `0.024s * index`, from opacity 0, translate `0 -4px`. Desc 12px, weight 400, opacity .6.
- Progress: flex, gap 12, margin-top 14, 13px muted. Meter flex 1, 6px, radius 3, bg `oklch(0.24 0.01 260 / 0.08)`; fill `oklch(0.62 0.15 150)`, `scale: done/total 1`, origin left, transition 500 ms `cubic-bezier(0.2,0.7,0.3,1)`.

## Component and test data

- Component: layout, pill, open list, status colours, sink-and-strike, settle and hop, meter, hydration guard.
- Test data: lives in `demo.tsx` only. Task ids and titles, the four labels and descriptions, title, subtitle, progress template. `index.tsx` has no sample content.
- The four status values `todo`, `doing`, `review`, `done` are structural: CSS colours are keyed to them and `done` means "sinks and strikes".

```tsx
type WeekTask = { id: string; title: string; status?: 'todo' | 'doing' | 'review' | 'done' };
type WeekTaskOption = { value: WeekTask['status']; label: string; description: string };

<WeekTasks
    tasks={[{ id: 'a', title: 'Write the brief', status: 'doing' }]}
    statusOptions={[{ value: 'doing', label: 'In progress', description: 'Someone is on it' } /* ...all four */]}
    title="This week"
    subtitle="Mark a task done and it moves down."
    progressLabel="{done} of {total} done"
    statusLabel="Status"
    onStatusChange={(id, status) => {}}
/>
```

## Behaviour (Reactive CSS, `reactive.ts`)

Runtime: `@reactivecss/core` 0.10.0, started by `<ReactiveRuntime />`. Rules are a TS string rendered in `<style>`.

| Rule | Feature | What it does |
|---|---|---|
| `[data-part=task] { --wt-st: state(attr(data-initial, "todo")) }` | `state()`, `attr()` | Each row owns its status, read once from `data-initial`. |
| `[data-part=status]:on(change) { --wt-st: set(event(value)) }` | `:on()`, `event()` | The select writes the row's state. |
| `[data-part=task] { --attr-data-st: var(--wt-st) }` | `--attr-*` | Writes `data-st` so the plain CSS status colours follow the state. |
| `task:when(--wt-st == "done")` | `:when()` | `order: 1` (row moves down) and struck grey title. |
| `task:changed(--wt-st)` | `:changed()` | Row settle animation (460 ms). |
| `task:changed(--wt-st) selectedcontent` | `:changed()` | Chosen content hop (320 ms). |

Plain CSS: card, row, pill, picker, options, colours per `data-st`, keyframes `week-tasks-settle` and `week-tasks-hop`, reduced motion (`animation: none !important`), forced colors.

Stays React: the progress line and meter (`done` count, `--wt-ratio`). Reactive CSS has no aggregate over sibling states, so one `onChange` on the `<ol>` counts the selects set to `done`. It also calls `onStatusChange`.

- Selects are uncontrolled (`defaultValue`). The server HTML shows the initial status through `data-st`, so it is right before the runtime starts.
- Hydration: `<button><selectedcontent/></button>` renders after hydration only (`useSyncExternalStore`).
- Estimated, not copied exactly: the original keyframes of "hop" and "settle" were not available; the values above approximate them.

## A11y contract

Real `<select>` with `aria-label="Status: <task>"`. Progress text in `aria-live=polite`; meter has `role=progressbar` with value now/max. Focus ring 2px accent, offset 2. Dots are decorative (`aria-hidden`) and the label always carries the meaning (never colour alone). Forced colors: borders `CanvasText`, dot `CanvasText`, checked `Highlight`.

## Mobile / touch

`@media (pointer: coarse)`: pill min-height 44 px. No hover-only function. The picker is the browser's own and handles touch.

## SEO / GEO / performance

Semantic list, real text for titles, statuses and progress. Plain factual copy ("1 of 5 done") that machines can quote. No layout shift: pill sizes are fixed by padding and min-height. Small client island, no dependency, no per-frame work (CSS transitions plus two short WAAPI animations).

## Edge cases

Zero tasks: ratio 0, "0 of 0 done". Long titles: `min-inline-size: 0`, wrap. No JS: native select. Browser without base-select: native select with "label - description" text.

## Do not change

Hydration guard, `select:open::picker(select)` form (not `:popover-open`), `@supports (appearance: base-select)` wrapper, `data-part` hooks (ESLint forbids invented class names), real options inside the select.

## Tokens

All listed in `meta.ts` (`--week-tasks-*`, 31 tokens); defaults in the README table. Each token is read on the root into a short `--wt-*` alias with the default.

## Extra functionality (documented, not built)

- Persist statuses (localStorage or server action) in `onStatusChange`.
- Add a fifth status "Blocked": add an option, a `data-st` colour block and a dot colour.
- Sort done rows to the end in the DOM (not only visually) by sorting `tasks` before render, so reading order matches.
- Day grouping ("week" view): wrap rows in `<section>` per weekday with its own heading.
