'use client';

import { useEffect, useState, useSyncExternalStore, type ReactElement } from 'react';
import { TextMorph, type TextMorphProps } from 'torph/react';
import { cn } from '@/styles/utils';

/**
 * Install: a shell-style line that cycles through commands and morphs between them.
 * The library `torph` (TextMorph) owns the morph. This wrapper owns the layout, the
 * prompt, the cycling timer and the reduced-motion fallback. Content comes in through props.
 */

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)';

function usePrefersReducedMotion(): boolean {
    return useSyncExternalStore(
        (notify) => {
            const media = window.matchMedia(REDUCED_QUERY);
            media.addEventListener('change', notify);
            return () => media.removeEventListener('change', notify);
        },
        () => window.matchMedia(REDUCED_QUERY).matches,
        () => false,
    );
}

export type InstallProps = {
    /** The lines to cycle through. The first one is shown at rest. */
    commands: readonly string[];
    /** Time each line stays, in ms. Default 1600. */
    interval?: number;
    /** Text before the line. Default `$ `. Decorative, hidden from assistive tech. */
    prompt?: string;
    /** Set false to hold on the first line. Default true. Reduced motion always holds. */
    autoplay?: boolean;
    /** Morph timing, forwarded to Torph. */
    duration?: TextMorphProps['duration'];
    ease?: TextMorphProps['ease'];
    className?: string;
};

export function Install({
    commands,
    interval = 1600,
    prompt = '$ ',
    autoplay = true,
    duration,
    ease,
    className,
}: InstallProps): ReactElement {
    const [index, setIndex] = useState(0);
    const reducedMotion = usePrefersReducedMotion();
    const count = commands.length;

    useEffect(() => {
        if (reducedMotion || !autoplay || count < 2) return;
        const id = window.setInterval(() => setIndex((i) => (i + 1) % count), interval);
        return () => window.clearInterval(id);
    }, [reducedMotion, autoplay, count, interval]);

    const line = commands[index % Math.max(count, 1)] ?? '';

    return (
        <div
            className={cn(
                'inline-flex items-baseline font-mono text-[length:var(--torph-install-size,1.125rem)] font-regular leading-[1.35] text-foreground',
                className,
            )}
        >
            <span aria-hidden="true" className="select-none text-muted whitespace-pre">
                {prompt}
            </span>
            <TextMorph duration={duration} ease={ease}>
                {line}
            </TextMorph>
        </div>
    );
}
