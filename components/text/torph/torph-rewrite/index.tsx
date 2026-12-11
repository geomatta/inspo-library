'use client';

import { useEffect, useState, useSyncExternalStore, type ReactElement } from 'react';
import { TextMorph } from 'torph/react';
import { mask } from 'torph/plugins/mask';
import { cn } from '@/styles/utils';
import './torph-rewrite.css';

/**
 * Rewrite: a chat bubble whose message is rewritten in another tone, with the tone
 * name morphing under it using the mask plugin. The library `torph` owns the morph.
 * This wrapper owns the bubble, the cycle and the layout. Content comes in through props.
 */

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)';

function subscribeReduced(onChange: () => void): () => void {
    const query = window.matchMedia(REDUCED_QUERY);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
}

function usePrefersReducedMotion(): boolean {
    return useSyncExternalStore(
        subscribeReduced,
        () => window.matchMedia(REDUCED_QUERY).matches,
        () => false,
    );
}

// Created once: the plugin list must keep the same identity between renders.
const MASK = [mask()];

export type RewriteMessage = { tone: string; body: string };

export type RewriteProps = {
    /** The rewrites, in order. Each has a tone name and the message text. */
    messages: readonly RewriteMessage[];
    /** Milliseconds between rewrites. Default 2400. */
    interval?: number;
    className?: string;
};

export function Rewrite({ messages, interval = 2400, className }: RewriteProps): ReactElement {
    const [index, setIndex] = useState(0);
    const reducedMotion = usePrefersReducedMotion();

    // Reduced motion holds on the first rewrite.
    useEffect(() => {
        if (reducedMotion || messages.length < 2) return;
        const id = window.setInterval(() => setIndex((i) => (i + 1) % messages.length), interval);
        return () => window.clearInterval(id);
    }, [reducedMotion, messages.length, interval]);

    const current = messages[index % messages.length]!;

    return (
        <div className={cn('flex h-[6.75rem] flex-col items-end justify-end gap-2', className)}>
            <div
                data-part="bubble"
                className="max-w-[16rem] rounded-panel px-3.5 py-2.5 text-[0.8125rem] font-medium leading-[1.4] text-foreground"
            >
                <TextMorph>{current.body}</TextMorph>
            </div>
            <div className="flex items-center gap-[0.3125rem] pl-0.5 text-[0.75rem] font-medium leading-[1.25] text-muted">
                <svg
                    width="11"
                    height="11"
                    viewBox="0 0 12 12"
                    fill="none"
                    aria-hidden="true"
                    className="text-[color:var(--torph-rewrite-icon,var(--color-accent))]"
                >
                    <path
                        d="M6 0.5L7.2 4.3L11 5.5L7.2 6.7L6 10.5L4.8 6.7L1 5.5L4.8 4.3L6 0.5Z"
                        fill="currentColor"
                    />
                </svg>
                <TextMorph plugins={MASK}>{current.tone}</TextMorph>
            </div>
        </div>
    );
}
