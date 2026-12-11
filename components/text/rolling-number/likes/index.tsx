'use client';

import '@kitlangton/rolling-number/styles.css';
import { RollingNumber } from '@kitlangton/rolling-number/react';
import { useEffect, useId, useRef, useState, useSyncExternalStore, type ReactElement } from 'react';
import { cn } from '@/styles/utils';
import { springEasing } from '../_shared/spring';

const QUERY = '(prefers-reduced-motion: reduce)';

function subscribe(cb: () => void): () => void {
    const media = matchMedia(QUERY);
    media.addEventListener('change', cb);
    return () => media.removeEventListener('change', cb);
}

export interface LikesLabels {
    /** Accessible name of the heart button. */
    like: string;
    /** Hint while idle. */
    idle: string;
    /** Hint while the hold is charging. */
    charging: string;
    /** Hint once the hold is ready to release. */
    ready: string;
    /** Hint after a super like; receives the amount added. */
    superLike: (amount: number) => string;
}

export interface LikesProps {
    /** Heading shown in the card. */
    title: string;
    /** Starting like count. */
    initialValue: number;
    labels: LikesLabels;
    /** Hold time in ms before a super like is armed. Default 900. */
    chargeMs?: number;
    /** Inclusive range of likes a super like adds. Default [200, 500]. */
    superRange?: readonly [number, number];
    /** Roll duration in ms. Default 500. */
    duration?: number;
    /** Vertical motion blur on the rolling digits and the heart. Default true. */
    motionBlur?: boolean;
    /** Number format locale. */
    locales?: string;
    /** Called after every like with the new total and the amount added. */
    onLike?: (total: number, added: number) => void;
    className?: string;
}

type Phase = 'idle' | 'charging' | 'ready';

export function Likes({
    title,
    initialValue,
    labels,
    chargeMs = 900,
    superRange = [200, 500],
    duration = 500,
    motionBlur = true,
    locales,
    onLike,
    className,
}: LikesProps): ReactElement {
    const hintId = useId();
    const reduced = useSyncExternalStore(subscribe, () => matchMedia(QUERY).matches, () => false);
    const [likes, setLikes] = useState({ value: initialValue, animated: true });
    const [phase, setPhase] = useState<Phase>('idle');
    const [burst, setBurst] = useState(0);
    const heart = useRef<SVGSVGElement>(null);
    const started = useRef<number | undefined>(undefined);
    const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    const effect = useRef<Animation | undefined>(undefined);
    const handled = useRef(false);
    const total = useRef(initialValue);
    const canAnimate = (): boolean => !reduced && !matchMedia(QUERY).matches;

    function stop(): void {
        if (started.current !== undefined) handled.current = true;
        clearTimeout(timer.current);
        timer.current = undefined;
        effect.current?.cancel();
        effect.current = undefined;
        started.current = undefined;
    }
    function cancel(): void {
        stop();
        setPhase('idle');
    }
    function start(animated = true): void {
        if (started.current !== undefined) return;
        stop();
        handled.current = false;
        setBurst(0);
        setPhase('charging');
        started.current = performance.now();
        if (animated && canAnimate() && heart.current) {
            effect.current = heart.current.animate(
                Array.from({ length: 31 }, (_, i) => ({
                    transform: `translateX(${i % 2 ? -i / 8 : i / 8}px) rotate(${i % 2 ? -i / 12 : i / 12}deg) scale(${1 + i / 100})`,
                    filter: `blur(${motionBlur ? i / 45 : 0}px)`,
                })),
                { duration: chargeMs, fill: 'forwards' },
            );
        }
        timer.current = setTimeout(() => {
            setPhase('ready');
            effect.current?.cancel();
            if (animated && canAnimate() && heart.current) {
                const blur = motionBlur ? 'blur(.65px)' : 'none';
                effect.current = heart.current.animate(
                    [
                        { transform: 'translateX(-3px) rotate(-3deg) scale(1.3)', filter: blur },
                        { transform: 'translateX(3px) rotate(3deg) scale(1.3)', filter: blur },
                    ],
                    { duration: 65, iterations: Infinity, direction: 'alternate' },
                );
            }
        }, chargeMs);
    }
    function add(amount: number, animated: boolean): void {
        stop();
        setPhase('idle');
        setBurst(amount > 1 ? amount : 0);
        total.current += amount;
        setLikes({ value: total.current, animated });
        onLike?.(total.current, amount);
        if (animated && heart.current) {
            effect.current = heart.current.animate(
                [
                    { transform: `scale(${amount > 1 ? 1.4 : 0.72})`, filter: 'blur(0px)' },
                    { transform: 'scale(1)', filter: 'blur(0px)' },
                ],
                { duration, easing: springEasing(duration) },
            );
        }
    }
    function release(animated: boolean): void {
        const since = started.current;
        if (since === undefined) return;
        handled.current = true;
        const [min, max] = superRange;
        const armed = performance.now() - since >= chargeMs;
        add(armed ? min + Math.floor(Math.random() * (max - min + 1)) : 1, animated);
    }

    useEffect(() => {
        const changed = (): void => {
            if (matchMedia(QUERY).matches || document.hidden) cancel();
        };
        // Resets a charge in progress when the motion preference or blur setting changes.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        cancel();
        document.addEventListener('visibilitychange', changed);
        return () => {
            stop();
            document.removeEventListener('visibilitychange', changed);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [reduced, motionBlur]);

    const hint =
        phase === 'ready' ? labels.ready : phase === 'charging' ? labels.charging : burst ? labels.superLike(burst) : labels.idle;

    return (
        <article
            data-charge={phase}
            className={cn(
                'flex min-h-[15rem] min-w-0 flex-col gap-3 rounded-panel border border-border bg-surface-sunken p-5 text-foreground',
                className,
            )}
        >
            <h2 className="text-xs text-muted">{title}</h2>
            <div className="flex flex-1 flex-col items-center justify-center gap-1.5">
                <button
                    type="button"
                    data-charge={phase}
                    aria-label={labels.like}
                    aria-describedby={hintId}
                    className="grid size-14 min-h-11 min-w-11 touch-none select-none place-items-center rounded-round border border-border bg-surface-raised text-foreground outline-offset-2 focus-visible:outline-2 focus-visible:outline-accent data-[charge=ready]:text-[var(--likes-ready-color,var(--color-danger))] forced-colors:border-[ButtonText]"
                    onPointerDown={(event) => {
                        if (event.button === 0) {
                            event.currentTarget.setPointerCapture(event.pointerId);
                            start();
                        }
                    }}
                    onPointerUp={(event) => {
                        const box = event.currentTarget.getBoundingClientRect();
                        if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) {
                            handled.current = true;
                            cancel();
                        } else release(canAnimate());
                    }}
                    onPointerCancel={() => {
                        handled.current = true;
                        cancel();
                    }}
                    onLostPointerCapture={() => {
                        if (started.current !== undefined) cancel();
                    }}
                    onBlur={cancel}
                    onKeyDown={(event) => {
                        if (event.key === ' ') {
                            event.preventDefault();
                            if (!event.repeat) start(false);
                        }
                        if (event.key === 'Escape') cancel();
                    }}
                    onKeyUp={(event) => {
                        if (event.key === ' ') {
                            event.preventDefault();
                            release(false);
                            handled.current = false;
                        }
                    }}
                    onClick={(event) => {
                        if (handled.current) {
                            handled.current = false;
                            return;
                        }
                        add(1, canAnimate() && event.detail > 0);
                    }}
                >
                    <svg ref={heart} viewBox="0 0 24 24" aria-hidden="true" className="size-6 origin-center fill-current">
                        <path d="M12 20.5s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 8a4.2 4.2 0 0 1 7.5 2.5c0 5.4-7.5 10-7.5 10Z" />
                    </svg>
                </button>
                <div className="max-w-full text-[length:var(--likes-number-size,2.25rem)] leading-[1.25] font-medium tracking-[-0.055em] tabular-nums">
                    <RollingNumber
                        id={`${hintId}-count`}
                        locales={locales}
                        duration={duration}
                        motionBlur={motionBlur}
                        value={likes.value}
                        animated={!reduced && likes.animated}
                    />
                </div>
            </div>
            <span id={hintId} role="status" className="text-center text-xs text-muted">
                {hint}
            </span>
        </article>
    );
}
