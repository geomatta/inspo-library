/**
 * Reactive CSS rules for the "Who's awake?" card (runtime: `@reactivecss/core`).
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
    content: " \\263E";
    opacity: 1;
}

[data-whos-awake]:changed(--wa-zone) selectedcontent {
    animation: whos-awake-hop var(--whos-awake-hop-duration) cubic-bezier(0.2, 0.7, 0.3, 1) 1;
}
`;
