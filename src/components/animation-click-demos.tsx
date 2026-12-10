'use client';

import { useState } from 'react';

const BTN =
    'inline-flex min-h-11 items-center justify-center rounded-control border border-border-strong bg-surface-raised px-4 text-sm font-medium';

export function PressDemo() {
    return (
        <button type="button" data-anim="press" className={BTN}>
            Press me
        </button>
    );
}

export function StampDemo() {
    const [n, setN] = useState(0);
    return (
        <button
            type="button"
            data-anim="stamp"
            data-stamped={n % 2 === 1 ? '' : undefined}
            key={n}
            onClick={() => setN((v) => v + 1)}
            className="inline-flex min-h-11 items-center justify-center rounded-control bg-accent px-4 text-sm font-medium text-accent-foreground"
        >
            Check out
        </button>
    );
}

export function SwitchDemo() {
    const [on, setOn] = useState(false);
    return (
        <button
            type="button"
            role="switch"
            aria-checked={on}
            aria-label="Reading lamp"
            data-anim="switch"
            onClick={() => setOn((v) => !v)}
            className="min-h-11"
        >
            <span />
        </button>
    );
}

export function BookmarkDemo() {
    const [on, setOn] = useState(false);
    const [bounce, setBounce] = useState(false);
    return (
        <button
            type="button"
            aria-pressed={on}
            aria-label="Keep this entry"
            data-anim="bookmark"
            data-bounce={bounce ? '' : undefined}
            onClick={() => {
                setOn((v) => !v);
                setBounce(true);
            }}
            onAnimationEnd={() => setBounce(false)}
            className="inline-flex size-11 items-center justify-center"
        >
            <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
                <path d="M6 3h12v18l-6-4-6 4z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                <path data-fill="" d="M6 3h12v18l-6-4-6 4z" fill="var(--color-accent)" />
            </svg>
        </button>
    );
}

export function DrawerDemo() {
    const [open, setOpen] = useState(false);
    return (
        <div data-anim="drawer" data-open={open ? '' : undefined} className="w-full max-w-72">
            <button
                type="button"
                aria-expanded={open}
                aria-controls="drawer-demo"
                onClick={() => setOpen((v) => !v)}
                className={`${BTN} w-full justify-between`}
            >
                Catalogue drawer
                <span aria-hidden="true">{open ? '−' : '+'}</span>
            </button>
            <div id="drawer-demo" data-drawer-body="">
                <div>
                    <p className="pt-3 text-sm text-muted">Cards are filed by shelf, then by date added.</p>
                </div>
            </div>
        </div>
    );
}
