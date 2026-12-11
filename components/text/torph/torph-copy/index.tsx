'use client';

import { useEffect, useRef, useState, useSyncExternalStore, type ReactElement } from 'react';
import { TextMorph } from 'torph/react';
import { blur } from 'torph/plugins/blur';
import { cn } from '@/styles/utils';

/**
 * Copy: a "Copy" button whose label blurs into "Copied" and back.
 * The library `torph` (blur plugin) owns the morph. This wrapper owns layout, style,
 * the auto cycle and the click behaviour. Labels come in through props.
 */

const PLUGINS = [blur()];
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

export type CopyProps = {
    copyLabel: string;
    copiedLabel: string;
    /** Time between the two labels while cycling on its own. Default 2000 ms. */
    intervalMs?: number;
    /** Cycle the labels without a click, as the source does. Stops at the first click. Default true. */
    autoCycle?: boolean;
    /** Text written to the clipboard on click. Optional. */
    textToCopy?: string;
    /** How long "Copied" stays after a click. Default 2000 ms. */
    copiedMs?: number;
    onCopy?: () => void;
    className?: string;
};

export function Copy({
    copyLabel,
    copiedLabel,
    intervalMs = 2000,
    autoCycle = true,
    textToCopy,
    copiedMs = 2000,
    onCopy,
    className,
}: CopyProps): ReactElement {
    const [copied, setCopied] = useState(false);
    const [taken, setTaken] = useState(false);
    const reducedMotion = usePrefersReducedMotion();
    const timer = useRef<number | undefined>(undefined);

    useEffect(() => {
        if (!autoCycle || taken || reducedMotion) return;
        const id = window.setInterval(() => setCopied((value) => !value), intervalMs);
        return () => window.clearInterval(id);
    }, [autoCycle, taken, reducedMotion, intervalMs]);

    useEffect(() => () => window.clearTimeout(timer.current), []);

    const click = (): void => {
        setTaken(true);
        setCopied(true);
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setCopied(false), copiedMs);
        if (textToCopy) void navigator.clipboard?.writeText(textToCopy);
        onCopy?.();
    };

    return (
        <button
            type="button"
            onClick={click}
            className={cn(
                'inline-flex min-h-11 min-w-11 items-center justify-center rounded-panel border border-border bg-surface-raised px-4 py-2.5 text-center text-[length:var(--torph-copy-size,1rem)] font-medium leading-[1.25] text-foreground transition-colors hover:bg-surface-sunken focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none',
                className,
            )}
        >
            <TextMorph plugins={PLUGINS}>{copied ? copiedLabel : copyLabel}</TextMorph>
        </button>
    );
}
