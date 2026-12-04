/**
 * Reactive CSS rules of Terminal (runtime: `@reactivecss/core` 0.10.0).
 * Rendered as `<style>{createReactiveCss(...)}</style>`, never imported as a `.css` file,
 * because Next's CSS pipeline can reject `:on()` / `:when()` selectors. Do not minify it.
 *
 * State lives on the window: `--env` (bound to the select), `--step` (deploy progress,
 * 3 = finished) and `--tried` (the user changed the select once).
 */

export type ReactiveTerminalInput = {
    /** Value of the option selected at first. */
    initial: string;
    /** Time each deploy line stays in progress. */
    stepMs: number;
    environments: { value: string; label: string; host: string; danger?: boolean }[];
};

const str = (value: string) => JSON.stringify(value);

export const createReactiveCss = ({ initial, stepMs, environments }: ReactiveTerminalInput) => {
    const first = environments.find((e) => e.value === initial) ?? environments[0];
    const tone = environments
        .filter((e) => e.danger)
        .reduceRight((rest, e) => `when(--env == ${str(e.value)}, "danger", ${rest})`, '"normal"');
    const perEnv = environments
        .map(
            (e) => `[data-terminal]:when(--env == ${str(e.value)}) {
    --tm-chars: ${[...e.label].length};
}

[data-terminal]:when(--env == ${str(e.value)}) [data-slot='host'] {
    text: ${str(e.host)};
}

[data-terminal]:when(--env == ${str(e.value)}) [data-slot='url'] {
    text: ${str(`https://${e.host}`)};
}`,
        )
        .join('\n\n');

    return `
[data-terminal] {
    --env: state(${str(first?.value ?? '')});
    --step: state(3);
    --tried: state(false);
    --tm-chars: ${[...(first?.label ?? '')].length};
    --attr-data-step: var(--step);
    --attr-data-tried: when(--tried, "yes", "no");
    --attr-data-tone: ${tone};
}

[data-terminal] select {
    bind: --env;
}

[data-terminal] select:on(change) {
    --tried: set(true);
    --step: set(1);
}

[data-terminal]:when(--step == 1):on(after(${stepMs}ms)) {
    --step: set(2);
}

[data-terminal]:when(--step == 2):on(after(${stepMs}ms)) {
    --step: set(3);
}

[data-terminal]:changed(--env) selectedcontent {
    animation: terminal-type var(--tm-type-duration) steps(var(--tm-chars));
}

${perEnv}
`;
};
