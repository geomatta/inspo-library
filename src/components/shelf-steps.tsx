'use client';

import { useEffect, useState } from 'react';
import type { AddStage } from '@/app/add/actions';

type Stage = Exclude<AddStage, 'failed'>;

const STEPS: { stage: Stage; label: string }[] = [
    { stage: 'cataloguing', label: 'Cataloguing' },
    { stage: 'shelving', label: 'Shelving' },
    { stage: 'live', label: 'On the shelf' },
];

const LABEL = Object.fromEntries(STEPS.map((s) => [s.stage, s.label])) as Record<Stage, string>;

/** One short, library-themed line per step. */
export const STAGE_TEXT: Record<Stage, string> = {
    cataloguing: 'The librarian is reading it and writing the catalogue card.',
    shelving: 'Card done. Finding it a shelf.',
    live: 'Catalogued, stamped and ready to browse.',
};

/**
 * Check-in progress as one status that changes in place: the word slides out downward and the
 * next one drops in from above, and the dot fades to the new step's colour. A thin three-part
 * track under it shows how far along the link is; parts not reached yet are dimmed.
 */
export function ShelfSteps({ stage }: { stage: Stage }) {
    const [seen, setSeen] = useState<{ cur: Stage; prev: Stage | null }>({ cur: stage, prev: null });
    // Adjust during render when the stage changes (no effect needed); the leaving word is kept briefly.
    if (seen.cur !== stage) setSeen({ cur: stage, prev: seen.cur });

    useEffect(() => {
        if (!seen.prev) return;
        const t = window.setTimeout(() => setSeen((s) => ({ ...s, prev: null })), 320);
        return () => window.clearTimeout(t);
    }, [seen.prev]);

    const at = STEPS.findIndex((s) => s.stage === stage);
    const live = stage === 'live';
    return (
        <span data-shelf-steps="" className="mt-3 flex flex-col gap-3 text-sm">
            <span
                data-step={live ? 'done' : 'now'}
                data-stage={stage}
                data-step-last={live ? '' : undefined}
                className="inline-flex min-h-8 w-fit items-center gap-2"
            >
                <span aria-hidden="true" data-step-dot="" className="size-2 rounded-round" />
                <span data-label-window="">
                    <span key={stage} data-label={seen.prev ? 'in' : undefined}>
                        {LABEL[stage]}
                    </span>
                    {seen.prev ? (
                        <span aria-hidden="true" data-label="out">
                            {LABEL[seen.prev]}
                        </span>
                    ) : null}
                </span>
            </span>
            <span aria-hidden="true" data-track="" style={{ '--p': `${((at + 1) / STEPS.length) * 100}%` } as React.CSSProperties}>
                <i data-fill="" />
            </span>
            <span className="sr-only">
                Step {at + 1} of {STEPS.length}
            </span>
        </span>
    );
}
