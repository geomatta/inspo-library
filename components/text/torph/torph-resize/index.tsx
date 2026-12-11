'use client';

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactElement } from 'react';
import { TextMorph } from 'torph/react';
import { cn } from '@/styles/utils';

/**
 * Resize: drag the handle and the sentence rewraps. Each width has its own line breaks, and
 * the library `torph` morphs the words between them. The library owns the morph. This wrapper
 * owns the frame, the drag and the wrapping. Content comes in through props.
 */

const clamp = (value: number, min: number, max: number): number => Math.min(Math.max(value, min), max);

const subscribeReducedMotion = (onChange: () => void): (() => void) => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
};

const usePrefersReducedMotion = (): boolean =>
    useSyncExternalStore(
        subscribeReducedMotion,
        () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        () => false,
    );

// The morph root is `white-space: nowrap`, so line breaks have to be explicit.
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

export type ResizeProps = {
    /** The sentence that rewraps. */
    text: string;
    /** Narrowest content width in px. Default 68. */
    min?: number;
    /** Widest content width in px. Default 208. */
    max?: number;
    /** Widths the idle loop visits, in px. Default: max, 140, min, 140. Empty array turns the loop off. */
    stops?: number[];
    /** Time between idle moves in ms. Default 1900. */
    interval?: number;
    /** Pixels per arrow key press. Default 16. */
    keyStep?: number;
    /** Accessible name of the handle. */
    label: string;
    className?: string;
};

const textClass = 'text-xs font-medium leading-[1.55] text-left text-foreground';

export function Resize({
    text,
    min = 68,
    max = 208,
    stops,
    interval = 1900,
    keyStep = 16,
    label,
    className,
}: ResizeProps): ReactElement {
    const path = stops ?? [max, 140, min, 140];
    const [width, setWidth] = useState(max);
    const [taken, setTaken] = useState(false);
    const [charWidth, setCharWidth] = useState(6.6);
    const reducedMotion = usePrefersReducedMotion();

    const rulerRef = useRef<HTMLSpanElement>(null);
    const dragRef = useRef({ grabbed: false, from: 0 });

    // Measured, so the wrap stays conservative enough never to outrun the box.
    useLayoutEffect(() => {
        const ruler = rulerRef.current;
        if (ruler) setCharWidth(ruler.getBoundingClientRect().width / text.length);
    }, [text]);

    const pathKey = path.join(',');
    useEffect(() => {
        if (taken || reducedMotion || path.length === 0) return;
        let step = 0;
        const id = window.setInterval(() => {
            step += 1;
            setWidth(path[step % path.length]!);
        }, interval);
        return () => window.clearInterval(id);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [taken, reducedMotion, pathKey, interval]);

    const resizeTo = (next: number): void => setWidth(Math.round(clamp(next, min, max)));
    const maxChars = Math.max(8, Math.floor(width / charWidth));

    return (
        <div className={cn('flex h-auto items-stretch', className)}>
            <div
                style={{
                    width,
                    // Held off while dragging or when motion is reduced, or the frame lags the pointer.
                    transition: `width ${taken || reducedMotion ? 0 : 400}ms cubic-bezier(0.19, 1, 0.22, 1)`,
                }}
                className="relative box-content overflow-hidden rounded-l-panel border border-r-0 border-border bg-surface-sunken px-3.5 py-3"
            >
                <TextMorph className={textClass}>{wrap(text, maxChars)}</TextMorph>

                {/* Off-flow copy of the same string in the same font, measured once. */}
                <span
                    ref={rulerRef}
                    aria-hidden
                    className={cn(textClass, 'pointer-events-none invisible absolute whitespace-pre')}
                >
                    {text}
                </span>
            </div>

            <span
                role="slider"
                tabIndex={0}
                aria-label={label}
                aria-orientation="horizontal"
                aria-valuemin={min}
                aria-valuemax={max}
                aria-valuenow={width}
                aria-valuetext={`${width} pixels`}
                className="relative w-3 flex-none cursor-ew-resize touch-none rounded-r-panel bg-border outline-offset-2 before:absolute before:inset-y-0 before:-inset-x-4 before:content-[''] after:absolute after:top-1/2 after:left-1/2 after:h-4 after:w-0.5 after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-pill after:bg-muted after:content-[''] focus-visible:outline-2 focus-visible:outline-accent"
                onKeyDown={(event) => {
                    const delta = event.key === 'ArrowLeft' ? -keyStep : event.key === 'ArrowRight' ? keyStep : 0;
                    if (!delta) return;
                    event.preventDefault();
                    setTaken(true);
                    resizeTo(width + delta);
                }}
                onPointerDown={(event) => {
                    event.currentTarget.setPointerCapture(event.pointerId);
                    setTaken(true);
                    dragRef.current = { grabbed: true, from: event.clientX - width };
                }}
                onPointerMove={(event) => {
                    if (!dragRef.current.grabbed) return;
                    resizeTo(event.clientX - dragRef.current.from);
                }}
                onPointerUp={() => {
                    dragRef.current.grabbed = false;
                }}
                onPointerCancel={() => {
                    dragRef.current.grabbed = false;
                }}
            />
        </div>
    );
}
