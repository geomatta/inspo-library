'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Small toast system for the gallery (no library). Call showToast() from anywhere in the browser;
 * <Toaster /> in the root layout renders the stack.
 * - Lives in the top layer (popover="manual"), so it also shows above an open modal dialog.
 * - Stays until closed (WCAG 2.2.1): the reader decides when it goes. Esc closes the newest.
 * - A separate always-present role="status" line announces each new toast politely.
 */

export type Toast = {
    id: string;
    title: string;
    text: string;
    action?: { label: string; href: string; external?: boolean };
};

const EVENT = 'inspo:toast';

export const showToast = (t: Omit<Toast, 'id'>) =>
    window.dispatchEvent(new CustomEvent<Toast>(EVENT, { detail: { ...t, id: `${Date.now()}-${Math.random()}` } }));

const ACTION = 'mt-2 inline-flex min-h-11 items-center text-sm font-medium';

function ToastAction({ action, onFollow }: { action: NonNullable<Toast['action']>; onFollow: () => void }) {
    if (action.external) {
        return (
            <a href={action.href} target="_blank" rel="noopener noreferrer" data-link="" className={ACTION}>
                {action.label}
                <span className="sr-only"> (opens in a new tab)</span>
            </a>
        );
    }
    // A plain <a> (full load), so /library#<slug> scrolls to the card and :target highlights it.
    return (
        <a href={action.href} onClick={onFollow} data-link="" className={ACTION}>
            {action.label}
        </a>
    );
}

export function Toaster() {
    const [toasts, setToasts] = useState<Toast[]>([]);
    const region = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const onToast = (e: Event) => setToasts((list) => [(e as CustomEvent<Toast>).detail, ...list].slice(0, 4));
        window.addEventListener(EVENT, onToast);
        return () => window.removeEventListener(EVENT, onToast);
    }, []);

    // Re-open the popover on each change so it sits above anything opened later (a modal dialog).
    useEffect(() => {
        const el = region.current;
        if (!el?.showPopover) return;
        if (el.matches(':popover-open')) el.hidePopover();
        if (toasts.length) el.showPopover();
    }, [toasts]);

    const close = (id: string) => setToasts((list) => list.filter((t) => t.id !== id));

    useEffect(() => {
        if (!toasts.length) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && region.current?.contains(document.activeElement)) close(toasts[0].id);
        };
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [toasts]);

    return (
        <>
        {/* Always in the DOM, so screen readers announce a new toast even while the popover was closed. */}
        <p role="status" aria-live="polite" className="sr-only">
            {toasts[0] ? `${toasts[0].title}. ${toasts[0].text}` : ''}
        </p>
        <div ref={region} popover="manual" data-toaster="" aria-label="Notifications">
            <ol className="flex flex-col gap-3">
                {toasts.map((t) => (
                    <li
                        key={t.id}
                        data-toast=""
                        data-glass="strong"
                        className="flex items-start gap-3 rounded-card border border-border bg-surface-raised p-4 text-left shadow-card"
                    >
                        <div className="min-w-0 flex-1">
                            <p className="font-semibold">{t.title}</p>
                            <p className="mt-1 text-sm text-muted">{t.text}</p>
                            {t.action ? <ToastAction action={t.action} onFollow={() => close(t.id)} /> : null}
                        </div>
                        <button
                            type="button"
                            onClick={() => close(t.id)}
                            aria-label={`Dismiss: ${t.title}`}
                            data-chat-close=""
                            className="inline-flex size-11 shrink-0 items-center justify-center rounded-pill"
                        >
                            <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                <path d="M6 6l12 12M18 6L6 18" />
                            </svg>
                        </button>
                    </li>
                ))}
            </ol>
        </div>
        </>
    );
}
