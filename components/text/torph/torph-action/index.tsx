'use client';

import { useEffect, useState, useSyncExternalStore, type ReactElement } from 'react';
import { TextMorph } from 'torph/react';
import { cn } from '@/styles/utils';
import './torph-action.css';

/**
 * Action: a pill that swaps between "Processing Transaction" with a spinner and
 * "Transaction Safe" with a check. The label morphs with Torph, the icons cross-fade with a
 * sampled spring (CSS). Torph owns the morph. This wrapper owns layout, style, icons, the timer
 * and the pause control. Content comes in through props.
 */

// Copied from the source demo.
const EASE = 'cubic-bezier(0.41, 1.03, 0.6, 1.03)';

const subscribe = (notify: () => void): (() => void) => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    query.addEventListener('change', notify);
    return () => query.removeEventListener('change', notify);
};

function usePrefersReducedMotion(): boolean {
    return useSyncExternalStore(
        subscribe,
        () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        () => false,
    );
}

// Reduced motion holds at index 0, so the sequence always starts on a readable value.
function useCycle(length: number, interval: number, paused: boolean): number {
    const [index, setIndex] = useState(0);
    const reducedMotion = usePrefersReducedMotion();

    useEffect(() => {
        if (reducedMotion || paused || length < 2) return;
        const id = window.setInterval(() => setIndex((i) => (i + 1) % length), interval);
        return () => window.clearInterval(id);
    }, [length, interval, reducedMotion, paused]);

    return index;
}

const spinner = (
    <svg
        data-part="torph-action-spin"
        width="23"
        height="23"
        viewBox="0 0 23 23"
        fill="none"
        aria-hidden="true"
    >
        <path
            d="M21.313 11.4062C21.313 16.8775 16.8777 21.3128 11.4065 21.3128"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
        />
        <path
            opacity="0.1"
            d="M11.4065 21.313C16.8777 21.313 21.313 16.8777 21.313 11.4065C21.313 5.93529 16.8777 1.5 11.4065 1.5C5.93529 1.5 1.5 5.93529 1.5 11.4065C1.5 16.8777 5.93529 21.313 11.4065 21.313Z"
            stroke="currentColor"
            strokeWidth="3"
        />
    </svg>
);

const check = (
    <svg width="21" height="21" viewBox="0 0 21 21" fill="none" aria-hidden="true">
        <path
            d="M20.9016 10.4508C20.9016 4.67899 16.2226 0 10.4508 0C4.67899 0 0 4.67899 0 10.4508C0 16.2226 4.67899 20.9016 10.4508 20.9016C16.2226 20.9016 20.9016 16.2226 20.9016 10.4508Z"
            fill="currentColor"
        />
        <path
            d="M6.09631 10.9828L8.83539 13.6439L14.8053 7.83789"
            stroke="var(--color-surface-raised)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

const icons = [spinner, check];

export type ActionProps = {
    /** Labels to step through. Index 0 shows the spinner, index 1 the check. */
    labels: [string, string];
    /** Time between states in ms. Default 2000. */
    interval?: number;
    /** Accessible names for the pause control. */
    pauseLabel: string;
    playLabel: string;
    className?: string;
};

export function Action({
    labels,
    interval = 2000,
    pauseLabel,
    playLabel,
    className,
}: ActionProps): ReactElement {
    const [paused, setPaused] = useState(false);
    const index = useCycle(labels.length, interval, paused);

    return (
        <div className={cn('flex min-w-0 flex-col items-center gap-3', className)}>
            <div className="flex items-center justify-center gap-2.5 overflow-hidden rounded-pill border border-border bg-surface-raised py-3 pl-[1.125rem] pr-6 text-center font-sans text-base font-medium leading-[1.5] text-foreground">
                <div className="relative size-6" aria-hidden="true">
                    {icons.map((icon, i) => (
                        <div
                            key={i}
                            data-part="torph-action-icon"
                            data-shown={i === index || undefined}
                        >
                            {icon}
                        </div>
                    ))}
                </div>
                <div data-part="torph-action-label">
                    <TextMorph duration={600} ease={EASE}>
                        {labels[index]!}
                    </TextMorph>
                </div>
            </div>
            <button
                type="button"
                aria-pressed={paused}
                onClick={() => setPaused((value) => !value)}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-control px-3 text-xs text-muted transition-colors hover:bg-surface-sunken hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
                {paused ? playLabel : pauseLabel}
            </button>
        </div>
    );
}
