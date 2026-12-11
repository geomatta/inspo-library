'use client';

import type { MouseEvent, ReactElement, ReactNode } from 'react';
import { cn } from '@/styles/utils';

/**
 * ShopPrice: the "Shop" card of the Rolling Number demo. A product row (art,
 * name, detail with price, Buy button) and a slot below it for a live number.
 * It does not import the rolling library: the number is passed in as children.
 * Content comes in through props; names and prices live in the demo.
 */

export type ShopPriceProps = {
    /** Card heading, for example "Shop". */
    heading: string;
    /** Product name. */
    name: string;
    /** Second line, for example "Washed black · $125". Plain text, quotable. */
    detail: string;
    /** Visible label of the Buy button. */
    buyLabel: string;
    /** Accessible name of the Buy button. Defaults to the visible label. */
    buyAriaLabel?: string;
    /** Product drawing or photo. Decorative: hidden from assistive tech. */
    art?: ReactNode;
    /**
     * Called on click. `pointer` is true for a mouse or touch click and false for
     * the keyboard (event.detail is 0), so the host can skip animation for keys.
     */
    onBuy?: (pointer: boolean) => void;
    /** Slot below the product, for example a label and a rolling number. */
    children?: ReactNode;
    className?: string;
};

export function ShopPrice({
    heading,
    name,
    detail,
    buyLabel,
    buyAriaLabel,
    art,
    onBuy,
    children,
    className,
}: ShopPriceProps): ReactElement {
    return (
        <article
            className={cn(
                'flex min-h-[15rem] w-full flex-col gap-3 rounded-panel border border-border bg-surface-raised p-5 text-foreground',
                'max-w-[var(--shop-price-width,28rem)]',
                className,
            )}
        >
            <h2 className="text-xs text-muted">{heading}</h2>
            <div className="flex items-center gap-4">
                <div
                    aria-hidden="true"
                    className="grid size-[6.125rem] flex-none place-items-center rounded-card bg-surface-sunken text-muted"
                >
                    {art}
                </div>
                <div className="flex flex-col items-start gap-2">
                    <strong className="text-sm font-medium">{name}</strong>
                    <span className="text-xs text-muted">{detail}</span>
                    <button
                        type="button"
                        aria-label={buyAriaLabel}
                        onClick={(event: MouseEvent<HTMLButtonElement>) => onBuy?.(event.detail > 0)}
                        className="mt-1 inline-flex min-h-11 min-w-11 items-center justify-center rounded-control bg-surface-sunken px-4 text-xs font-medium text-foreground transition-colors hover:bg-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:bg-border motion-reduce:transition-none"
                    >
                        {buyLabel}
                    </button>
                </div>
            </div>
            {children ? <div className="mt-auto">{children}</div> : null}
        </article>
    );
}
