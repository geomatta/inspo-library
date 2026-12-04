# Prompt: build "Week tasks" (task list with customizable-select status pills)

Build a React + TypeScript + Tailwind client component `WeekTasks` (libraries: react and `@reactivecss/core`). A white card titled "This week" (sub line "Mark a task done and it moves down.") with five rows; each row has the task title on the left and a status pill (a real `<select>`) on the right. Footer: "1 of 5 done" and a green progress meter.

## Look (exact)

- Card: width up to 444px, padding 20px, border 1px `oklch(0.24 0.01 260 / 0.08)`, radius 18px, bg `oklch(1 0 0)`, shadow `0 1px 2px oklch(0 0 0 / .04), 0 12px 32px oklch(.3 .02 260 / .07)`. Font `system-ui, -apple-system, 'Segoe UI', sans-serif` 15px/1.5, colour `oklch(0.24 0.01 260)`.
- Head: h2 17px/650, letter-spacing -0.01em, margin 0; sub 13px `oklch(0.5 0.01 260)`, margin-top 2px; head margin-bottom 16px.
- List: flex column, gap 6px. Row: flex, space-between, align centre, gap 10px, padding `7px 7px 7px 13px`, radius 12px, bg `oklch(0.97 0.005 85)`.
- Title: `text-decoration: line-through transparent`, transition `color 300ms, text-decoration-color 300ms`. When done: colour `oklch(0.56 0.01 260)`, decoration colour currentcolor.
- Status pill (select): `appearance: base-select` (also on `::picker(select)`), inline-flex, gap 7px, min-height 32px, padding `3px 11px 3px 9px`, 1px transparent border, radius 999px, 13px/600, line-height 1.25, no shadow, cursor pointer, transition `border-color 150ms, background-color 250ms, color 250ms`. Colours by status (bg / ink / dot): todo `oklch(93% .005 260)` / `oklch(40% .01 260)` / `oklch(62% .01 260)`; doing `oklch(93% .045 255)` / `oklch(42% .14 258)` / `oklch(58% .17 255)`; review `oklch(94% .06 85)` / `oklch(46% .1 65)` / `oklch(70% .15 70)`; done `oklch(93% .06 150)` / `oklch(42% .11 150)` / `oklch(62% .15 150)`.
- Inside the pill: `<button><selectedcontent/></button>` (button `display: contents`); selectedcontent inline-flex gap 9px with an 8px round dot then the label; the description is hidden there. Chevron: `::picker-icon` content "", 10x6, `mask: url(assets/chevron-down.svg)` centre/contain, bg currentcolor, opacity .5, margin-inline-start auto, rotate 180deg when open, transition `rotate 300ms cubic-bezier(.3,1.5,.5,1)`.
- Picker: margin-block 6px, padding 5px, border 1px `oklch(.24 .01 260 / .1)`, radius 14px, bg white, text colour = the row's pill ink, shadow `oklch(.2 .02 260 / .18) 0 14px 36px, oklch(.2 .02 260 / .08) 0 2px 6px`. Closed state: opacity 0, translate `0 -6px`, scale .96, transform-origin `50% 0`; open: 1 / 0 / 1. Transition `opacity 160ms, translate 260ms cubic-bezier(.2,1.2,.4,1), scale 260ms cubic-bezier(.2,1.2,.4,1), display 260ms allow-discrete, overlay 260ms allow-discrete`, plus `@starting-style` for the closed state.
- Option: flex, gap 10px, min-height 40px, padding `6px 30px 6px 7px`, radius 9px, outline none, `position: relative`; hover and focus-visible bg `oklch(.24 .01 260 / .06)` (120ms); checked weight 600; `::checkmark` absolute, inset-inline-end 10px, colour `oklch(55% .17 255)`, weight 700. Content: 8px dot, then a grid with the label and a description line (12px, 400, opacity .6). Stagger when opened: animation 280ms `cubic-bezier(.2,.9,.3,1)` delay `0.024s * index`, backwards, from opacity 0 and translate `0 -4px`.
- Options: To do / Not started; In progress / Someone is on it; In review / Waiting for a look; Done / Finished. Tasks and start status: Draft the launch post (doing), Fix the date picker on Safari (review), Record the demo video (todo), Answer the support inbox (todo), Book the venue (done).
- Progress: flex, gap 12px, margin-top 14px, 13px `oklch(.5 .01 260)`: text "N of 5 done" + meter (flex 1, height 6px, radius 3px, bg `oklch(.24 .01 260 / .08)`, overflow hidden) with a fill `oklch(.62 .15 150)`, `scale: (done/total) 1`, origin left, transition `scale 500ms cubic-bezier(.2,.7,.3,1)`.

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

The component is the layout, style and behaviour. The content is test data passed as props, never hard-coded in the component.

```ts
type WeekTask = { id: string; title: string; status?: 'todo' | 'doing' | 'review' | 'done' };
type WeekTaskOption = { value: 'todo' | 'doing' | 'review' | 'done'; label: string; description: string };
type Props = {
    tasks: WeekTask[]; statusOptions: WeekTaskOption[];
    title: string; subtitle: string;
    progressLabel: string; // "{done} of {total} done"
    statusLabel?: string; // default "Status"
    onStatusChange?: (id: string, status: WeekTask['status']) => void;
    className?: string;
};
```

Test data for the demo: tasks Draft the launch post (doing), Fix the date picker on Safari (review), Record the demo video (todo), Answer the support inbox (todo), Book the venue (done); options To do / Not started, In progress / Someone is on it, In review / Waiting for a look, Done / Finished; title "This week"; subtitle "Mark a task done and it moves down."; progress "{done} of {total} done".

## Behaviour (Reactive CSS rules, exact)

Each `li[data-part=task]` renders `data-st` and `data-initial` with the start status. Each select is uncontrolled (`defaultValue`) and has `data-part="status"`.

```css
[data-week-tasks] [data-part='task'] {
    --wt-st: state(attr(data-initial, "todo"));
    --attr-data-st: var(--wt-st);
}
[data-week-tasks] [data-part='task'] [data-part='status']:on(change) { --wt-st: set(event(value)); }
[data-week-tasks] [data-part='task']:when(--wt-st == "done") { order: 1; }
[data-week-tasks] [data-part='task']:when(--wt-st == "done") [data-part='title'] {
    color: var(--wt-done-ink);
    text-decoration-color: currentcolor;
}
[data-week-tasks] [data-part='task']:changed(--wt-st) { animation: week-tasks-settle 460ms cubic-bezier(0.2, 0.9, 0.3, 1) 1; }
[data-week-tasks] [data-part='task']:changed(--wt-st) selectedcontent { animation: week-tasks-hop 320ms cubic-bezier(0.2, 0.7, 0.3, 1) 1; }
```

Plain CSS keyframes: `week-tasks-settle` (from opacity .55, translate `0 -0.25rem`), `week-tasks-hop` (40%: translate `0 -0.375rem`, scale 1.03). Plain CSS status colours key on the row's `data-st` (`--wt-sel-bg`, `--wt-sel-ink`). Under reduced motion set `animation: none !important` on rows and selectedcontent.

React keeps only the progress line: one `onChange` on the `<ol>` counts selects whose value is `done`, sets the count text and `--wt-ratio` (done/total), and calls `onStatusChange`.

Hydration: render `<button><selectedcontent/></button>` only after hydration (`useSyncExternalStore(()=>()=>{},()=>true,()=>false)`).

Style custom parts with `data-part` attributes (ESLint forbids invented class names). Write `select:open::picker(select)`, never `:popover-open`. Wrap base-select rules in `@supports (appearance: base-select)`.

## Tokens

`--week-tasks-*` on the root, each default as above: font, ink, muted, card-bg, card-border, card-radius, card-shadow, row-bg, row-radius, done-ink, picker-bg, picker-border, picker-hover, accent, meter-bg, meter-fill, ease, picker-ease, picker-duration, and per status (`todo`, `doing`, `review`, `done`): `-bg`, `-ink`, `-dot` (done ink is `--week-tasks-done-status-ink`).

## Assets

`components/forms/select/week-tasks/assets/chevron-down.svg` (use as CSS mask, `viewBox 0 0 10 6`, black stroke 1.6). No fonts.

## Fallback and a11y

Browsers without base-select show a native select (options render "Label - description" using a visible separator that base-select hides). `aria-label="Status: <task>"` on each select, progress text in `aria-live="polite"`, meter with `role="progressbar"`, 2px accent focus ring (offset 2), pill min-height 44px under `pointer: coarse`, `prefers-reduced-motion` removes transitions and the animations, forced-colors uses `CanvasText`/`Highlight`.

## Verify

1. Rest state: five rows, "1 of 5 done", meter at 20%.
2. Open a pill: picker slides and scales in, rows stagger, check on current option, text colour matches the pill.
3. Pick Done on a row: strike-through fades, row moves down, pill turns green, count and meter update.
4. Keyboard: Tab to a pill, Space/Enter opens, arrows move, Enter chooses, Escape closes.
5. 375px width: card fits, pills 44px tall on touch.
6. Reduced motion: no animation. Compare with the reference screenshot of the original.
