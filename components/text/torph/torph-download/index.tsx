'use client';

import './torph-download.css';
import { useEffect, useState, useSyncExternalStore, type ReactElement } from 'react';
import { TextMorph } from 'torph/react';
import { odometer } from 'torph/plugins/odometer';
import { cn } from '@/styles/utils';

/**
 * Download: a pill label that rolls from "Download" through 0% to 100% to "Downloaded",
 * with a thin progress track under it. The library `torph` and its odometer plugin own
 * the morph. This wrapper owns layout, style and the looping progress timeline.
 */

// One instance, so the plugin list keeps a stable identity between renders.
const ROLL = [odometer()];

const REDUCED = '(prefers-reduced-motion: reduce)';

const subscribeReduced = (onChange: () => void): (() => void) => {
    const query = window.matchMedia(REDUCED);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
};

const usePrefersReducedMotion = (): boolean =>
    useSyncExternalStore(
        subscribeReduced,
        () => window.matchMedia(REDUCED).matches,
        () => false,
    );

const easeInQuad = (t: number): number => t * t;

type Phase = 'idle' | 'downloading' | 'done';

export type DownloadProps = {
    /** Label before a run. */
    idleLabel: string;
    /** Label after a run. */
    doneLabel: string;
    /** Accessible name of the progress track. */
    progressLabel: string;
    /** Length of one run in ms. Default 2000. */
    runDuration?: number;
    /** Progress sampling step in ms. Default 100. */
    tick?: number;
    /** Pause on the idle label before a run starts, in ms. Default 900. */
    idleDelay?: number;
    /** Pause on the done label before it resets, in ms. Default 1600. */
    doneDelay?: number;
    /** Morph length in ms. Default 300. */
    morphDuration?: number;
    /** Morph easing. Default is the source cubic-bezier. */
    morphEase?: string;
    className?: string;
};

export function Download({
    idleLabel,
    doneLabel,
    progressLabel,
    runDuration = 2000,
    tick = 100,
    idleDelay = 900,
    doneDelay = 1600,
    morphDuration = 300,
    morphEase = 'cubic-bezier(0.41, 1.03, 0.6, 1.03)',
    className,
}: DownloadProps): ReactElement {
    const [phase, setPhase] = useState<Phase>('idle');
    const [progress, setProgress] = useState(0);
    const reducedMotion = usePrefersReducedMotion();

    useEffect(() => {
        // Reduced motion holds the idle label, so the timeline never runs.
        if (reducedMotion) return;

        if (phase !== 'downloading') {
            const next: Phase = phase === 'idle' ? 'downloading' : 'idle';
            const delay = phase === 'idle' ? idleDelay : doneDelay;
            const timer = window.setTimeout(() => {
                if (next === 'idle') setProgress(0);
                setPhase(next);
            }, delay);
            return () => window.clearTimeout(timer);
        }

        const started = Date.now();
        const id = window.setInterval(() => {
            const t = Math.min(1, (Date.now() - started) / runDuration);
            setProgress(easeInQuad(t) * 100);
            if (t === 1) setPhase('done');
        }, tick);
        return () => window.clearInterval(id);
    }, [phase, reducedMotion, runDuration, tick, idleDelay, doneDelay]);

    const label =
        phase === 'idle' ? idleLabel : phase === 'done' ? doneLabel : `${Math.round(progress)}%`;

    const filled = phase === 'done' ? 100 : phase === 'downloading' ? progress : 0;

    return (
        <div data-torph-download="" data-phase={phase} className={cn(className)}>
            <div data-part="chip">
                <TextMorph duration={morphDuration} ease={morphEase} plugins={ROLL}>
                    {label}
                </TextMorph>
            </div>

            <div
                data-part="track"
                role="progressbar"
                aria-label={progressLabel}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(filled)}
            >
                <div
                    data-part="fill"
                    style={{
                        width: `${filled}%`,
                        // Emptying for the next run is instant, not a drain backwards.
                        transitionDuration: phase === 'downloading' ? `${tick}ms` : '0ms',
                    }}
                />
            </div>
        </div>
    );
}
