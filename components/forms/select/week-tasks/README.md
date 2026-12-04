# Week tasks

A task list where every row has a status pill built from a real `<select>`. The pill uses the customizable select (`appearance: base-select`): coloured dot, label and a second line in the open list. Mark a task done and the row moves to the bottom, the title is struck through, and the progress line and meter update.

Instance of the "select with Reactive CSS" pen (card "This week"). Own implementation. The behaviour is written as Reactive CSS rules (`@reactivecss/core` 0.10.0); only the progress line uses a little React state.

## Features

- One native `<select>` per task (forms and keyboard work, `name="status-<id>"`).
- Pill colour follows the status: To do (grey), In progress (blue), In review (amber), Done (green).
- Open list: dot, label, description line, check on the chosen option, staggered fade-in.
- Done rows: `order: 1` (move down), strike-through fade (300 ms), green meter grows (500 ms).
- Chosen content hops once and the row settles on change (Reactive CSS `:changed()`).
- Reduced motion, forced colors, 44 px pills on touch.

## Install and use

```bash
pnpm add @reactivecss/core
```

Copy the `_shared/reactive-runtime.tsx` helper (it starts the runtime once), or call `start()` from `@reactivecss/core` yourself. The component renders `<ReactiveRuntime />` and `<style>{reactiveCss}</style>` for you. The rules live in `reactive.ts` as a string, not in a `.css` file, because a bundler's CSS pipeline can drop `:on()` and `:when()` selectors. Do not minify that string.

```tsx
import { WeekTasks, type WeekTask, type WeekTaskOption } from '@/components/forms/select/week-tasks';

const tasks: WeekTask[] = [
    { id: 'a', title: 'Write the brief', status: 'doing' },
    { id: 'b', title: 'Send the invoice', status: 'done' },
];
const statusOptions: WeekTaskOption[] = [
    { value: 'todo', label: 'To do', description: 'Not started' },
    { value: 'doing', label: 'In progress', description: 'Someone is on it' },
    { value: 'review', label: 'In review', description: 'Waiting for a look' },
    { value: 'done', label: 'Done', description: 'Finished' },
];

<WeekTasks
    tasks={tasks}
    statusOptions={statusOptions}
    title="This week"
    subtitle="Mark a task done and it moves down."
    progressLabel="{done} of {total} done"
    onStatusChange={(id, status) => save(id, status)}
/>;
```

## Component and test data

| Part | What it is |
|---|---|
| Component | Row layout, status pill, open list, colours per status (`todo`, `doing`, `review`, `done`), sink-and-strike for done rows, settle and hop animations, progress meter, hydration guard. |
| Test data (only in `demo.tsx`) | Task titles and ids, the four labels and descriptions, the card title and subtitle, the progress template. |

## Props

| Prop | Type | Required |
|---|---|---|
| `tasks` | `{ id, title, status? }[]` | yes |
| `statusOptions` | `{ value, label, description }[]` (values `todo`, `doing`, `review`, `done`) | yes |
| `title` | `string` | yes |
| `subtitle` | `string` | yes |
| `progressLabel` | `string` template with `{done}` and `{total}` | yes |
| `statusLabel` | `string`, start of each select name (default `Status`) | no |
| `onStatusChange` | `(id, status) => void` | no |
| `className` | `string` | no |

## Customising

Set any `--week-tasks-*` variable on the component or an ancestor.

| Token | Default |
|---|---|
| `--week-tasks-font` | `system-ui, -apple-system, 'Segoe UI', sans-serif` |
| `--week-tasks-ink` / `-muted` | `oklch(0.24 0.01 260)` / `oklch(0.5 0.01 260)` |
| `--week-tasks-card-bg` / `-card-border` / `-card-radius` | `oklch(1 0 0)` / `oklch(0.24 0.01 260 / 0.08)` / `18px` |
| `--week-tasks-card-shadow` | `0 1px 2px oklch(0 0 0 / 0.04), 0 12px 32px oklch(0.3 0.02 260 / 0.07)` |
| `--week-tasks-row-bg` / `-row-radius` | `oklch(0.97 0.005 85)` / `12px` |
| `--week-tasks-done-ink` | `oklch(0.56 0.01 260)` |
| `--week-tasks-picker-bg` / `-picker-border` / `-picker-hover` | `oklch(1 0 0)` / `oklch(0.24 0.01 260 / 0.1)` / `oklch(0.24 0.01 260 / 0.06)` |
| `--week-tasks-accent` | `oklch(55% 0.17 255)` (check, focus ring) |
| `--week-tasks-meter-bg` / `-meter-fill` | `oklch(0.24 0.01 260 / 0.08)` / `oklch(0.62 0.15 150)` |
| `--week-tasks-ease` | `cubic-bezier(0.2, 0.7, 0.3, 1)` |
| `--week-tasks-picker-ease` / `-picker-duration` | `cubic-bezier(0.2, 1.2, 0.4, 1)` / `260ms` |
| `--week-tasks-todo-bg` / `-todo-ink` / `-todo-dot` | `oklch(93% 0.005 260)` / `oklch(40% 0.01 260)` / `oklch(62% 0.01 260)` |
| `--week-tasks-doing-bg` / `-doing-ink` / `-doing-dot` | `oklch(93% 0.045 255)` / `oklch(42% 0.14 258)` / `oklch(58% 0.17 255)` |
| `--week-tasks-review-bg` / `-review-ink` / `-review-dot` | `oklch(94% 0.06 85)` / `oklch(46% 0.1 65)` / `oklch(70% 0.15 70)` |
| `--week-tasks-done-bg` / `-done-status-ink` / `-done-dot` | `oklch(93% 0.06 150)` / `oklch(42% 0.11 150)` / `oklch(62% 0.15 150)` |

## Browser support

`appearance: base-select` works in Chromium (Chrome, Edge 135+). Other browsers show a plain native select with the label, a ` - ` separator and the description in each option. Nothing breaks.

## Assets

| File | Origin | Licence |
|---|---|---|
| `assets/chevron-down.svg` | Drawn in the source CSS (data-URI mask), https://codepen.io/Maseone/pen/01a22332-7bc9-7302-aea6-b860cb87e6f9 | not stated |

No fonts: the card uses the system font stack.

## Credit

Design and idea: the pen "select with Reactive CSS" (https://codepen.io/Maseone/pen/01a22332-7bc9-7302-aea6-b860cb87e6f9), author credit on the page: @troshkin_pavel. This is an own implementation; values were measured from the original.
