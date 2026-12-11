'use client';

import { useMemo, useSyncExternalStore, type ReactElement } from 'react';
import { TextMorph } from 'torph/react';
import { trend } from 'torph/plugins/trend';
import { cn } from '@/styles/utils';

/**
 * Delta: a percentage badge. Changed characters flash up or down as the figure
 * rises or falls, then fade back. The library `torph` and its `trend` plugin own
 * the morph and the flash. This wrapper owns layout and style. Content comes in
 * through props.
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

/** The source spring, copied exactly. */
const SPRING = { stiffness: 150, damping: 19, mass: 1.2 };

export type DeltaProps = {
    /** The signed figure, for example "+2.4%". Use U+2212 for the minus sign: it is as wide as the plus. */
    value: string;
    /** Flash colour as the figure rises. Default: the library's own. */
    upColor?: string;
    /** Flash colour as the figure falls. Default: the library's own. */
    downColor?: string;
    /** Spring for the morph. Default is the source spring. */
    ease?: { stiffness?: number; damping?: number; mass?: number } | string;
    className?: string;
};

export function Delta({ value, upColor, downColor, ease = SPRING, className }: DeltaProps): ReactElement {
    const plugins = useMemo(() => [trend({ up: upColor, down: downColor })], [upColor, downColor]);

    return (
        <div
            className={cn(
                'inline-flex items-center rounded-pill bg-surface-sunken px-3.5 py-1.5 text-[1.375rem] font-semibold leading-[1.25] text-foreground',
                className,
            )}
        >
            <TextMorph plugins={plugins} ease={ease}>
                {value}
            </TextMorph>
        </div>
    );
}
