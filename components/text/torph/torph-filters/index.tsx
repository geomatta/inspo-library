'use client';

import { useSyncExternalStore, type ReactElement } from 'react';
import { TextMorph } from 'torph/react';
import { cn } from '@/styles/utils';

/**
 * Filters: a filter pill whose label morphs as the count in it changes.
 * The library `torph` owns the morph. This wrapper owns layout and style.
 * Content comes in through props.
 */

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

export function usePrefersReducedMotion(): boolean {
    return useSyncExternalStore(
        (notify) => {
            const query = window.matchMedia(REDUCED_MOTION);
            query.addEventListener('change', notify);
            return () => query.removeEventListener('change', notify);
        },
        () => window.matchMedia(REDUCED_MOTION).matches,
        () => false,
    );
}

export type FiltersProps = {
    /** The text shown in the pill. Change it and the characters morph. */
    label: string;
    className?: string;
};

export function Filters({ label, className }: FiltersProps): ReactElement {
    return (
        <div
            className={cn(
                'inline-flex items-center gap-2 rounded-pill bg-surface-sunken px-[1.125rem] py-2.5 text-base font-medium leading-[1.25] text-foreground',
                className,
            )}
        >
            <TextMorph>{label}</TextMorph>
        </div>
    );
}
