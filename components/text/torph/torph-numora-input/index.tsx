'use client';

import { useCallback, useEffect, useRef, useState, type ReactElement } from 'react';
import { FormatOn, NumoraInput } from 'numora';
import { TextMorph } from 'torph/react';
import { cn } from '@/styles/utils';
import './numora-input.css';
import { usePrefersReducedMotion } from '../../_shared/use-prefers-reduced-motion';

/**
 * Numora input: an amount field whose digits morph as numora formats them. The real
 * `<input>` is transparent and sits over a `TextMorph` that renders its value. The library
 * `numora` owns the formatting, `torph` owns the morph. This wrapper owns the layering, the
 * caret hand-off and the optional typing script. Content comes in through props.
 */

export type NumoraFieldProps = {
    /** Accessible name of the input. */
    label: string;
    /** Raw digits typed one by one until the user takes over, e.g. `1234567.89`. Optional. */
    script?: string;
    /** Time per typed character. Default 220 ms. */
    typeMs?: number;
    /** Pause on the finished value before the script clears and restarts. Default 1800 ms. */
    holdMs?: number;
    /** Most decimal places numora accepts. Default 2. */
    decimalMaxLength?: number;
    /** Text shown (dimmed) while the field is empty. Default "0". */
    emptyText?: string;
    className?: string;
};

export function NumoraField({
    label,
    script = '',
    typeMs = 220,
    holdMs = 1800,
    decimalMaxLength = 2,
    emptyText = '0',
    className,
}: NumoraFieldProps): ReactElement {
    const hostRef = useRef<HTMLDivElement>(null);
    const numoraRef = useRef<NumoraInput | null>(null);
    const [value, setValue] = useState('');
    const [caret, setCaret] = useState<number>();
    const [typed, setTyped] = useState(0);
    const [taken, setTaken] = useState(script === '');
    const reducedMotion = usePrefersReducedMotion();

    const sync = useCallback((input: HTMLInputElement) => {
        setValue(input.value);
        setCaret(input.selectionStart ?? undefined);
    }, []);

    // Typing in the field takes it over from the demo script. A listener on the host, not a JSX handler:
    // the host is a plain container, and the typing happens in the input Numora puts inside it.
    useEffect(() => {
        const host = hostRef.current;
        if (!host) return;
        const take = () => setTaken(true);
        host.addEventListener('keydown', take);
        return () => host.removeEventListener('keydown', take);
    }, []);

    useEffect(() => {
        const host = hostRef.current;
        if (!host) return;

        const numora = new NumoraInput(host, {
            formatOn: FormatOn.Change,
            decimalMaxLength,
            locale: true,
            onValueChange: () => sync(numora.element),
        });

        const input = numora.element;
        input.setAttribute('aria-label', label);
        input.setAttribute('inputmode', 'decimal');
        numoraRef.current = numora;

        return () => {
            numora.destroy();
            input.remove();
            numoraRef.current = null;
        };
    }, [sync, label, decimalMaxLength]);

    const shown = reducedMotion ? script : script.slice(0, typed);

    useEffect(() => {
        const numora = numoraRef.current;
        if (!numora || taken) return;
        numora.setValue(shown);
        sync(numora.element);
    }, [shown, taken, sync]);

    useEffect(() => {
        if (taken || reducedMotion) return;
        const done = typed >= script.length;
        const timer = window.setTimeout(() => setTyped(done ? 0 : typed + 1), done ? holdMs : typeMs);
        return () => window.clearTimeout(timer);
    }, [typed, taken, reducedMotion, script.length, typeMs, holdMs]);

    return (
        <label
            data-part="torph-numora-input-field"
            onPointerDown={() => setTaken(true)}
            className={cn(
                'relative inline-flex w-full cursor-text items-center text-[length:var(--torph-numora-input-size,1.75rem)] font-semibold leading-[1.35] text-foreground',
                className,
            )}
        >
            {/* A rendering of the field's own value; reading it back would double it. */}
            <TextMorph
                data-part="torph-numora-input-display"
                cursorIndex={caret}
                // Numora's `locale: true` is the runtime's locale; torph assumes "en".
                locale={Intl.NumberFormat().resolvedOptions().locale}
                aria-hidden
                style={{ opacity: value ? 1 : 0.5 }}
            >
                {value || emptyText}
            </TextMorph>

            <div
                data-part="torph-numora-input-host"
                ref={hostRef}
            />
        </label>
    );
}
