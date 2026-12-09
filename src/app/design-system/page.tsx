import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Design system · Inspo',
    description: 'The colours, type, shapes and controls of this site, as tokens.',
};

const SURFACES = [
    ['surface', 'bg-surface', 'Page background'],
    ['surface-raised', 'bg-surface-raised', 'Cards, dialogs, inputs'],
    ['surface-sunken', 'bg-surface-sunken', 'Wells, code, footer'],
    ['border', 'bg-border', 'Hairlines'],
    ['border-strong', 'bg-border-strong', 'Input and control edges'],
] as const;
const INK = [
    ['foreground', 'bg-foreground', 'Body text and headings'],
    ['muted', 'bg-muted', 'Secondary text'],
    ['accent', 'bg-accent', 'Links, focus, current state'],
    ['danger', 'bg-danger', 'Errors'],
] as const;
const STEPS = [
    ['step-reading', 'bg-step-reading', 'Status: reading'],
    ['step-shelving', 'bg-step-shelving', 'Status: shelving'],
    ['step-live', 'bg-step-live', 'Status: on the shelf'],
] as const;
const TYPE = [
    ['text-2xl', 'text-2xl font-display font-semibold', 'Page title'],
    ['text-xl', 'text-xl font-display font-semibold', 'Section title'],
    ['text-lg', 'text-lg font-display font-medium', 'Card title'],
    ['text-base', 'text-base', 'Body text'],
    ['text-sm', 'text-sm', 'Labels and meta'],
    ['text-xs', 'text-xs text-muted', 'Helper text'],
] as const;

function Swatches({ title, items }: { title: string; items: readonly (readonly [string, string, string])[] }) {
    return (
        <section aria-labelledby={`ds-${title}`} className="mt-10">
            <h2 id={`ds-${title}`} className="text-xl font-semibold tracking-tight">
                {title}
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-4 tablet:grid-cols-3 desktop:grid-cols-5">
                {items.map(([name, bg, use]) => (
                    <li key={name} className="overflow-hidden rounded-card border border-border bg-surface-raised">
                        <div className={`h-20 ${bg}`} />
                        <p className="p-3 text-sm">
                            <code className="font-mono">--color-{name}</code>
                            <span className="mt-1 block text-xs text-muted">{use}</span>
                        </p>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default function DesignSystemPage() {
    return (
        <>
            <h1 data-gradient-text="" className="w-fit text-2xl font-semibold tracking-tight">
                Design system
            </h1>
            <p className="mt-2 max-w-prose text-muted">
                Every value comes from a token in <code className="font-mono">theme.css</code>. Light and dark share
                the same names, so a palette change touches one file.
            </p>

            <Swatches title="Surfaces and lines" items={SURFACES} />
            <Swatches title="Ink and accent" items={INK} />
            <Swatches title="Status steps" items={STEPS} />

            <section aria-labelledby="ds-type" className="mt-10">
                <h2 id="ds-type" className="text-xl font-semibold tracking-tight">
                    Type
                </h2>
                <p className="mt-1 text-sm text-muted">
                    Headings: Clash Display. Body: Cabinet Grotesk. Code: Geist Mono. Only these sizes exist.
                </p>
                <ul className="mt-4 divide-y divide-border rounded-card border border-border bg-surface-raised">
                    {TYPE.map(([token, cls, use]) => (
                        <li key={token} className="flex flex-wrap items-baseline justify-between gap-2 p-4">
                            <span className={cls}>{use}</span>
                            <code className="font-mono text-xs text-muted">{token}</code>
                        </li>
                    ))}
                </ul>
            </section>

            <section aria-labelledby="ds-shape" className="mt-10">
                <h2 id="ds-shape" className="text-xl font-semibold tracking-tight">
                    Shape
                </h2>
                <div className="mt-4 flex flex-wrap gap-4">
                    {[
                        ['rounded-control', 'Controls: buttons, inputs'],
                        ['rounded-card', 'Cards and dialogs'],
                        ['rounded-pill', 'Pills and badges'],
                    ].map(([cls, use]) => (
                        <div key={cls} className={`flex h-24 w-56 flex-col justify-end border border-border-strong bg-surface-raised p-3 ${cls}`}>
                            <code className="font-mono text-sm">{cls}</code>
                            <span className="text-xs text-muted">{use}</span>
                        </div>
                    ))}
                </div>
            </section>

            <section aria-labelledby="ds-controls" className="mt-10">
                <h2 id="ds-controls" className="text-xl font-semibold tracking-tight">
                    Controls
                </h2>
                <p className="mt-1 text-sm text-muted">Tap targets are at least 44 px. Focus is always visible.</p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                    <button type="button" data-pill="" aria-pressed="false" className="min-h-11 rounded-control px-4 text-sm">
                        Filter
                    </button>
                    <button type="button" data-pill="" aria-pressed="true" className="min-h-11 rounded-control px-4 text-sm">
                        Selected filter
                    </button>
                    <a href="#ds-controls" data-link="" className="inline-flex min-h-11 items-center text-sm">
                        Text link
                    </a>
                    <label className="block">
                        <span className="sr-only">Example input</span>
                        <input
                            placeholder="Input"
                            className="min-h-11 rounded-control border border-border-strong bg-surface px-4 text-sm"
                        />
                    </label>
                    <span className="rounded-pill border border-border px-3 py-1 text-sm text-muted">Tag</span>
                </div>
                <div
                    data-card=""
                    data-glass=""
                    className="mt-6 max-w-md rounded-card border border-border bg-surface-raised p-6 shadow-card"
                >
                    <h3 className="text-lg font-medium tracking-tight">Card</h3>
                    <p className="mt-2 text-sm text-muted">A raised surface with a hairline and a soft shadow.</p>
                </div>
            </section>
        </>
    );
}
