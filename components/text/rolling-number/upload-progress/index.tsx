'use client';

import { useState, type ReactElement } from 'react';
import { RollingNumber } from '@kitlangton/rolling-number/react';
import '@kitlangton/rolling-number/styles.css';
import { cn } from '@/styles/utils';
import { springEasing } from '../_shared/spring';

/**
 * UploadProgress: a file row with a rolling percent and a progress bar.
 * The library `@kitlangton/rolling-number` owns the rolling. This wrapper owns layout,
 * style and the chunk/restart state. Content comes in through props.
 */

const percent: Intl.NumberFormatOptions = { style: 'percent', maximumFractionDigits: 0 };

export type UploadProgressProps = {
    title: string;
    fileName: string;
    /** Secondary text under the file name, such as the size. */
    fileMeta: string;
    /** Start progress, 0 to 1. */
    initialProgress?: number;
    /** Progress added per click, 0 to 1. Default 0.1. */
    chunk?: number;
    chunkLabel: string;
    doneLabel: string;
    restartLabel: string;
    restartAriaLabel?: string;
    duration?: number;
    motionBlur?: boolean;
    locales?: string;
    onProgress?: (progress: number) => void;
    className?: string;
};

export function UploadProgress({
    title,
    fileName,
    fileMeta,
    initialProgress = 0,
    chunk = 0.1,
    chunkLabel,
    doneLabel,
    restartLabel,
    restartAriaLabel,
    duration = 500,
    motionBlur = true,
    locales = 'en-US',
    onProgress,
    className,
}: UploadProgressProps): ReactElement {
    const [state, setState] = useState({ value: initialProgress, animated: true });
    const done = state.value >= 1;

    // Click has detail > 0 and animates. Keyboard activation has detail 0 and jumps.
    const set = (value: number, detail: number): void => {
        setState({ value, animated: detail > 0 });
        onProgress?.(value);
    };

    return (
        <article
            className={cn(
                'relative flex min-h-[11.5rem] min-w-0 flex-col gap-3 rounded-panel border border-border bg-surface-raised p-5 text-foreground',
                className,
            )}
        >
            <h2 className="text-xs text-muted">{title}</h2>
            <div className="mt-2 flex items-center gap-3">
                <svg
                    viewBox="0 0 96 112"
                    aria-hidden="true"
                    className="h-11 w-9 flex-none text-muted"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M20 9h39l20 20v72H20Z" />
                    <path d="M59 9v20h20" />
                    <path d="m43 47 18 11-18 11Z" />
                </svg>
                <div className="flex flex-col gap-1.5">
                    <strong className="text-sm font-medium">{fileName}</strong>
                    <span className="text-xs text-muted">{fileMeta}</span>
                </div>
                <div className="ml-auto text-[length:var(--upload-progress-number-size,2rem)] font-medium leading-[1.25] tracking-tight tabular-nums">
                    <RollingNumber
                        locales={locales}
                        duration={duration}
                        motionBlur={motionBlur}
                        value={state.value}
                        format={percent}
                        animated={state.animated}
                    />
                </div>
            </div>
            <div
                aria-hidden="true"
                className="h-[3px] overflow-hidden rounded-pill bg-surface-sunken"
            >
                <span
                    className="block h-full w-full origin-left bg-accent motion-reduce:transition-none"
                    style={{
                        transform: `scaleX(${state.value})`,
                        transition: state.animated
                            ? `transform ${duration}ms ${springEasing(duration)}`
                            : 'none',
                    }}
                />
            </div>
            <div className="mt-auto flex items-center gap-[1.125rem]">
                <button
                    type="button"
                    disabled={done}
                    onClick={(event) => set(Math.min(1, state.value + chunk), event.detail)}
                    className="inline-flex min-h-11 items-center justify-center rounded-control bg-surface-sunken px-3 text-xs text-foreground transition-colors hover:bg-border disabled:opacity-40 disabled:hover:bg-surface-sunken focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                    {done ? doneLabel : chunkLabel}
                </button>
                <button
                    type="button"
                    aria-label={restartAriaLabel}
                    onClick={(event) => set(0, event.detail)}
                    className="inline-flex min-h-11 items-center rounded-control px-1 text-xs text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                    {restartLabel}
                </button>
            </div>
        </article>
    );
}
