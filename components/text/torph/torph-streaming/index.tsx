'use client';

import { useEffect, useState, useSyncExternalStore, type ReactElement } from 'react';
import { TextMorph } from 'torph/react';
import { mask } from 'torph/plugins/mask';
import { cn } from '@/styles/utils';
import './streaming.css';

/**
 * Streaming: a passage that grows word by word like a streamed AI answer, with the mask
 * plugin fading the new text in. The library `torph` owns the morph. This wrapper owns the
 * window, the word timing, the line wrap and the pause control. Text comes in through props.
 */

const PLUGINS = [mask()];
const QUERY = '(prefers-reduced-motion: reduce)';

const subscribe = (notify: () => void): (() => void) => {
    const media = window.matchMedia(QUERY);
    media.addEventListener('change', notify);
    return () => media.removeEventListener('change', notify);
};

const usePrefersReducedMotion = (): boolean =>
    useSyncExternalStore(
        subscribe,
        () => window.matchMedia(QUERY).matches,
        () => false,
    );

// TextMorph's root is `white-space: nowrap`, so line breaks have to be explicit.
const wrap = (text: string, maxChars: number): string => {
    const lines: string[] = [];
    let line = '';
    for (const word of text.split(' ')) {
        const next = line ? `${line} ${word}` : word;
        if (line && next.length > maxChars) {
            lines.push(line);
            line = word;
        } else {
            line = next;
        }
    }
    if (line) lines.push(line);
    return lines.join('\n');
};

export type StreamingProps = {
    /** The full passage. Words are shown one after another. */
    text: string;
    /** Time between words. Default 110 ms. */
    wordMs?: number;
    /** Pause on the finished passage before it starts over. Default 2400 ms. */
    holdMs?: number;
    /** Characters per line before an explicit break. Default 28. */
    maxChars?: number;
    /** Accessible names of the pause control. */
    pauseLabel: string;
    playLabel: string;
    className?: string;
};

export function Streaming({
    text,
    wordMs = 110,
    holdMs = 2400,
    maxChars = 28,
    pauseLabel,
    playLabel,
    className,
}: StreamingProps): ReactElement {
    const words = text.split(' ');
    const [count, setCount] = useState(1);
    const [paused, setPaused] = useState(false);
    const reducedMotion = usePrefersReducedMotion();
    const running = !reducedMotion && !paused;

    useEffect(() => {
        if (!running) return;
        const done = count >= words.length;
        const timer = window.setTimeout(
            () => setCount((n) => (done ? 1 : n + 1)),
            done ? holdMs : wordMs,
        );
        return () => window.clearTimeout(timer);
    }, [count, running, words.length, wordMs, holdMs]);

    const shown = reducedMotion ? words.length : count;

    return (
        <div className={cn('flex flex-col items-center gap-3', className)}>
            <div
                data-part="torph-streaming-window"
                className="text-left text-[length:var(--torph-streaming-size,0.9375rem)] font-medium leading-[1.6] text-foreground"
            >
                <TextMorph plugins={PLUGINS}>{wrap(words.slice(0, shown).join(' '), maxChars)}</TextMorph>
            </div>
            {reducedMotion ? null : (
                <button
                    type="button"
                    aria-pressed={paused}
                    onClick={() => setPaused((value) => !value)}
                    className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-control px-3 text-xs text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
                >
                    {paused ? playLabel : pauseLabel}
                </button>
            )}
        </div>
    );
}
