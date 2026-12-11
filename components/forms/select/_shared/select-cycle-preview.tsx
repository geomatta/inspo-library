'use client';

import { useRef, type ReactNode, type ReactElement } from 'react';
import { useScenario } from '../../../_shared/preview-scenario';

type SelectCyclePreviewProps = {
    /** The demo whose `<select>` is driven. */
    children: ReactNode;
    /** Milliseconds to wait before the first pick. */
    first: number;
    /** Values to pick in order, each with the milliseconds to wait after it. End on the starting value so the loop repeats cleanly. */
    picks: ReadonlyArray<readonly [value: string, wait: number]>;
    /** Selector of the `<select>` inside the demo. Default `select`. */
    selector?: string;
};

/**
 * Gallery card only. Cycles a native `<select>` through a list of values, firing the events a
 * pick fires, so the card shows the component reacting. Used by the select previews that only
 * need a sequence of picks.
 */
export function SelectCyclePreview({
    children,
    first,
    picks,
    selector = 'select',
}: SelectCyclePreviewProps): ReactElement {
    const ref = useRef<HTMLDivElement>(null);
    useScenario(ref, async (s) => {
        await s.wait(first);
        for (const [value, wait] of picks) {
            await s.select(selector, value);
            await s.wait(wait);
        }
    });
    return <div ref={ref}>{children}</div>;
}
