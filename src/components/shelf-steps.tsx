import type { AddStage } from '@/app/add/actions';

const STEPS: { stage: AddStage; label: string }[] = [
    { stage: 'cataloguing', label: 'Cataloguing' },
    { stage: 'shelving', label: 'Shelving' },
    { stage: 'live', label: 'On the shelf' },
];

const stepState = (i: number, at: number) => {
    if (i < at) return 'done';
    return i === at ? 'now' : 'next';
};

/** One short, library-themed line per step. */
export const STAGE_TEXT: Record<Exclude<AddStage, 'failed'>, string> = {
    cataloguing: 'The librarian is reading it and writing the catalogue card.',
    shelving: 'Card done. Finding it a shelf.',
    live: 'Catalogued, stamped and ready to browse.',
};

/**
 * Three-step progress: Cataloguing, Shelving, On the shelf. The current step pulses
 * (see gallery.css); a finished last step flashes once.
 */
export function ShelfSteps({ stage }: { stage: Exclude<AddStage, 'failed'> }) {
    const at = STEPS.findIndex((s) => s.stage === stage);
    return (
        <span role="list" aria-label="Progress" data-shelf-steps="" className="mt-3 flex flex-wrap gap-2 text-sm">
            {STEPS.map((s, i) => {
                // The last step has no "now": when reached, it is done.
                const state = stage === 'live' && i === at ? 'done' : stepState(i, at);
                return (
                    <span
                        key={s.stage}
                        role="listitem"
                        aria-current={i === at && stage !== 'live' ? 'step' : undefined}
                        data-step={state}
                        data-stage={s.stage}
                        data-step-last={i === STEPS.length - 1 ? '' : undefined}
                        className="inline-flex min-h-8 items-center gap-2 rounded-pill border border-border px-3"
                    >
                        <span aria-hidden="true" data-step-dot="" className="size-2 rounded-pill" />
                        {s.label}
                    </span>
                );
            })}
        </span>
    );
}
