'use client';

import { useEffect, useRef, useState } from 'react';
import type { AddStage } from '@/app/add/actions';
import { ShelfSteps } from '@/components/shelf-steps';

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
    /** Set on a status toast: shows the three steps and is never dropped while pending. */
    stage?: Exclude<AddStage, 'failed'>;
};

const EVENT = 'inspo:toast';
const LIMIT = 6;
const STORE = 'inspo:toasts';

/** Toasts survive a reload: kept in localStorage, restored on mount, removed when dismissed. */
const load = (): Toast[] => {
    try {
        const list = JSON.parse(localStorage.getItem(STORE) ?? '[]');
        return Array.isArray(list) ? list.filter((t) => t && typeof t.id === 'string' && typeof t.title === 'string').slice(0, LIMIT) : [];
    } catch {
        return [];
    }
};

/** Pass an id to update that toast in place (one toast per link); without one a new toast opens. */
export const showToast = (t: Omit<Toast, 'id'> & { id?: string }) =>
    window.dispatchEvent(new CustomEvent<Toast>(EVENT, { detail: { ...t, id: t.id ?? `${Date.now()}-${Math.random()}` } }));

const pending = (t: Toast) => t.stage !== undefined && t.stage !== 'live';

/** Same id: replace in place. Otherwise newest first; over the limit, drop the oldest finished toast. */
const merge = (list: Toast[], next: Toast) => {
    if (list.some((t) => t.id === next.id)) return list.map((t) => (t.id === next.id ? next : t));
    const out = [next, ...list];
    while (out.length > LIMIT) {
        let i = out.length - 1;
        while (i > 0 && pending(out[i])) i--;
        out.splice(i, 1);
    }
    return out;
};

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
    const restored = useRef(false);

    // Restore after the first render (not during it), so the server and client markup match.
    useEffect(() => {
        const saved = load();
        restored.current = true;
        // eslint-disable-next-line react-hooks/set-state-in-effect -- reads browser storage once on mount
        if (saved.length) setToasts((list) => saved.reduceRight((acc, t) => (acc.some((x) => x.id === t.id) ? acc : [...acc, t]), list));
    }, []);

    useEffect(() => {
        if (!restored.current) return;
        try {
            localStorage.setItem(STORE, JSON.stringify(toasts));
        } catch {
            // Storage blocked: the toast just will not survive a reload.
        }
    }, [toasts]);

    useEffect(() => {
        const onToast = (e: Event) => setToasts((list) => merge(list, (e as CustomEvent<Toast>).detail));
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
                            {t.stage ? <ShelfSteps stage={t.stage} /> : null}
                            {t.action ? <ToastAction action={t.action} onFollow={() => close(t.id)} /> : null}
                        </div>
                        <button
                            type="button"
                            onClick={() => close(t.id)}
                            aria-label={`Dismiss: ${t.title}`}
                            data-chat-close=""
                            className="inline-flex size-11 shrink-0 items-center justify-center rounded-round"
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
