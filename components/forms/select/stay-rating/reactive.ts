const STARS = [1, 2, 3, 4, 5] as const;

type Input = {
    defaultValue: number;
    distribution: number[];
    reviewCount: number;
    countLabel: (total: number, yours: boolean) => string;
    barLabel: (count: number) => string;
};

const q = (text: string) => JSON.stringify(text);

/**
 * Reactive CSS rules for the Stay rating card (`@reactivecss/core`). Rendered in a `<style>` tag.
 * The rating is one state on the card. Pips, bars, bar text and the count all react to it.
 */
export const buildReactiveCss = ({
    defaultValue,
    distribution,
    reviewCount,
    countLabel,
    barLabel,
}: Input) => {
    const pips = STARS.map(
        (n) => `
[data-stay-rating]:when(--rating >= ${n}) [data-part='pip']:nth-child(${n}) {
    background: var(--sr-amber);
}`,
    ).join('\n');

    const bars = STARS.map((n) => {
        const base = distribution[n - 1] ?? 0;
        return `
[data-stay-rating]:when(--rating == ${n}) [data-part='bars'] li[data-n='${n}'] i {
    --stay-rating-n: ${base + 1};
    background: var(--sr-amber);
}

[data-stay-rating] [data-part='bars'] li[data-n='${n}'] [data-part='bar-text'] {
    content: when(--rating == ${n}, ${q(barLabel(base + 1))}, ${q(barLabel(base))});
}`;
    }).join('\n');

    const forced = STARS.map(
        (n) => `
    [data-stay-rating]:when(--rating >= ${n}) [data-part='pip']:nth-child(${n}) {
        background: Highlight;
    }

    [data-stay-rating]:when(--rating == ${n}) [data-part='bars'] li[data-n='${n}'] i {
        background: Highlight;
    }`,
    ).join('\n');

    return `
[data-stay-rating] {
    --rating: state(${Number.isFinite(defaultValue) ? defaultValue : 0});
}

[data-stay-rating] [data-part='stars']:on(change) {
    --rating: set(event(value-as-number));
}
${pips}
${bars}

[data-stay-rating] [data-part='count'] {
    content: when(--rating > 0, ${q(countLabel(reviewCount + 1, true))}, ${q(countLabel(reviewCount, false))});
}

@media (forced-colors: active) {${forced}
}
`;
};
