/**
 * Reactive CSS rules for Week tasks (runtime: `@reactivecss/core`, see ../_shared).
 * Kept in a string, not a .css file, so Next's CSS pipeline never sees `:on()`, `:when()` or `:changed()`.
 *
 * State lives on each task row (`[data-part='task']`). Everything inside the row reads it.
 *   --wt-st   the task status, read once from data-initial, set when the select changes
 * The row's data-st attribute is written from the state, so the plain CSS colours follow it.
 */
export const reactiveCss = `
[data-week-tasks] [data-part='task'] {
    --wt-st: state(attr(data-initial, "todo"));
    --attr-data-st: var(--wt-st);
}

[data-week-tasks] [data-part='task'] [data-part='status']:on(change) {
    --wt-st: set(event(value));
}

[data-week-tasks] [data-part='task']:when(--wt-st == "done") {
    order: 1;
}

[data-week-tasks] [data-part='task']:when(--wt-st == "done") [data-part='title'] {
    color: var(--wt-done-ink);
    text-decoration-color: currentcolor;
}

[data-week-tasks] [data-part='task']:changed(--wt-st) {
    animation: week-tasks-settle 460ms cubic-bezier(0.2, 0.9, 0.3, 1) 1;
}

[data-week-tasks] [data-part='task']:changed(--wt-st) selectedcontent {
    animation: week-tasks-hop 320ms cubic-bezier(0.2, 0.7, 0.3, 1) 1;
}
`;
