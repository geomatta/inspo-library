'use client';

import { useState, type ReactElement } from 'react';
import { TextMorph } from 'torph/react';
import { cn } from '@/styles/utils';

/**
 * Hex colour: a hex code that morphs character by character as you pick a swatch,
 * and is painted in the colour it names. The library `torph` owns the morph.
 * This wrapper owns layout, style and the swatch picker. Colours come in through props.
 */

export type HexColourProps = {
    /** Hex codes such as `#FF0000`, one swatch each. */
    colours: readonly string[];
    /** Accessible name of the swatch group. */
    groupLabel: string;
    /** Accessible name of one swatch. Default: the hex code. */
    swatchLabel?: (colour: string, index: number) => string;
    /** Index of the colour shown first. Default 0. */
    initialIndex?: number;
    /** Swatch columns. Default 4. */
    columns?: number;
    onChange?: (colour: string, index: number) => void;
    className?: string;
};

export function HexColour({
    colours,
    groupLabel,
    swatchLabel = (colour) => colour,
    initialIndex = 0,
    columns = 4,
    onChange,
    className,
}: HexColourProps): ReactElement {
    const [index, setIndex] = useState(initialIndex);
    const value = colours[index] ?? colours[0] ?? '';

    const pick = (next: number): void => {
        setIndex(next);
        onChange?.(colours[next] ?? '', next);
    };

    return (
        <div className={cn('flex w-full flex-col items-center gap-5', className)}>
            <div
                className="flex items-center gap-3 font-mono text-[length:var(--torph-hex-colour-size,1.5rem)] font-regular leading-[1.35] transition-colors duration-100 motion-reduce:transition-none"
                style={{ color: value }}
            >
                <TextMorph>{value}</TextMorph>
            </div>
            <div
                role="group"
                aria-label={groupLabel}
                className="grid"
                style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
            >
                {colours.map((colour, i) => (
                    <button
                        key={colour}
                        type="button"
                        aria-label={swatchLabel(colour, i)}
                        aria-pressed={i === index}
                        onClick={() => pick(i)}
                        className="group inline-flex size-11 items-center justify-center rounded-control focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                        <span
                            aria-hidden="true"
                            data-active={i === index}
                            className="size-7 rounded-card outline-2 outline-offset-2 outline-transparent transition-[scale,outline-color] duration-100 ease-[cubic-bezier(0.19,1,0.22,1)] group-active:scale-[0.96] data-[active=true]:outline-foreground motion-reduce:transition-none"
                            style={{ background: colour }}
                        />
                    </button>
                ))}
            </div>
        </div>
    );
}
