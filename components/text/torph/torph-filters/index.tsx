'use client';

import { type ReactElement } from 'react';
import { TextMorph } from 'torph/react';
import { cn } from '@/styles/utils';

/**
 * Filters: a filter pill whose label morphs as the count in it changes.
 * The library `torph` owns the morph. This wrapper owns layout and style.
 * Content comes in through props.
 */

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
