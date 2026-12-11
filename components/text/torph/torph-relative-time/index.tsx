'use client';

import { type ReactElement } from 'react';
import { TextMorph } from 'torph/react';
import { cn } from '@/styles/utils';
import { useCycle } from '../../_shared/use-cycle';

/**
 * Relative time: a static label followed by a time that morphs ("Edited 2 mins ago").
 * Most letters stay put, only the figure and the plural change.
 * The library `torph` owns the morph. This wrapper owns the line, the cycle timer
 * and the reduced motion fallback. Content comes in through props.
 */

export type RelativeTimeProps = {
    /** Static text before the morphing part, for example "Edited". */
    label: string;
    /** Relative times to cycle through, in order. */
    items: readonly string[];
    /** Time each value stays, in ms. Default 1600. */
    interval?: number;
    className?: string;
};

export function RelativeTime({
    label,
    items,
    interval = 1600,
    className,
}: RelativeTimeProps): ReactElement {
    const index = useCycle(items.length, interval);

    return (
        <span
            className={cn(
                'text-[length:var(--relative-time-size,1.125rem)] font-semibold leading-[1.35] text-foreground',
                className,
            )}
        >
            {label} <TextMorph>{items[index] ?? ''}</TextMorph>
        </span>
    );
}
