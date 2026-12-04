type Input = {
    /** Sanitised unique id of the card. Makes the derived property names unique per instance. */
    uid: string;
    days: number;
    defaultValue: number;
    dateFormat: string;
    labels: { today: string; tomorrow: string };
};

const DAY_SECONDS = 86400;
const summaryName = (k: number) => {
    if (k < 2) return `on${k}`;
    return `wl${k}`;
};
const q = (text: string) => JSON.stringify(text);

/**
 * Reactive CSS rules for the Table booking card (`@reactivecss/core`). Rendered in a `<style>` tag.
 * The chosen day is one state on the card. The dates come from `time()` and `format()`:
 * `--now` is a live clock, and each offset gets a derived value for its weekday, day number and date.
 * Derived names can be declared once per page, so they carry the card's `uid`.
 */
export const buildReactiveCss = ({ uid, days, defaultValue, dateFormat, labels }: Input) => {
    const scope = `[data-table-booking="${uid}"]`;
    const n = (name: string) => `--tb${uid}-${name}`;
    const offsets = Array.from({ length: days }, (_, k) => k);
    const at = (k: number) => `${n('now')} + ${k * DAY_SECONDS}s`;

    const derived = offsets
        .map((k) => {
            const lines = [
                `    ${n(`dn${k}`)}: format(${at(k)}, "d");`,
                `    ${n(`dt${k}`)}: format(${at(k)}, ${q(dateFormat)});`,
            ];
            if (k >= 2) {
                lines.push(`    ${n(`wd${k}`)}: format(${at(k)}, "EEE");`);
                lines.push(`    ${n(`wl${k}`)}: format(${at(k)}, "EEEE");`);
            }
            return lines.join('\n');
        })
        .join('\n');

    const tiles = offsets
        .map(
            (k) => `
${scope} [data-part='dn'][data-k='${k}'] {
    content: var(${n(`dn${k}`)});
}
${
    k >= 2
        ? `
${scope} [data-part='wd'][data-k='${k}'] {
    content: var(${n(`wd${k}`)});
}
`
        : ''
}
${scope}:when(--day == ${k}) [data-part='on'] {
    content: var(${n(summaryName(k))});
}

${scope}:when(--day == ${k}) [data-part='date'] {
    content: var(${n(`dt${k}`)});
}`,
        )
        .join('\n');

    return `
${scope} {
    --day: state(${defaultValue});
    ${n('on0')}: state(${q(labels.today)});
    ${n('on1')}: state(${q(labels.tomorrow)});
    ${n('now')}: live(time(), 30s);
${derived}
}

${scope} [data-part='week']:on(change) {
    --day: set(event(value-as-number));
}
${tiles}

@media (prefers-reduced-motion: no-preference) {
    ${scope}:changed(--day) :is([data-part='booked'], selectedcontent) {
        animation: table-booking-swap-in 320ms var(--tb-ease, cubic-bezier(0.2, 0.7, 0.3, 1)) 1;
    }
}
`;
};
