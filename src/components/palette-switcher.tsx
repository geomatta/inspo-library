'use client';

import { useId, useRef, useSyncExternalStore } from 'react';
import { PALETTES } from '@/lib/palettes';

const read = () => document.documentElement.dataset.palette ?? '';
const subscribe = (notify: () => void) => {
    const watcher = new MutationObserver(notify);
    watcher.observe(document.documentElement, { attributes: true, attributeFilter: ['data-palette'] });
    return () => watcher.disconnect();
};

const apply = (next: string) => {
    if (next) document.documentElement.dataset.palette = next;
    else delete document.documentElement.dataset.palette;
    localStorage.setItem('palette', next);
};

/**
 * Review aid: an icon button in the header that opens a small list of palettes (a radio group in a
 * popover). Picking one sets data-palette on <html> and closes the list. Shown only in development.
 */
export function PaletteSwitcher() {
    const id = useId();
    const current = useSyncExternalStore(subscribe, read, () => '');
    const menu = useRef<HTMLDivElement>(null);
    const trigger = useRef<HTMLButtonElement>(null);

    const pick = (next: string) => {
        apply(next);
        menu.current?.hidePopover();
        trigger.current?.focus();
    };

    /** Places the list under the button, right-aligned with it. */
    const place = (e: React.ToggleEvent<HTMLDivElement>) => {
        if (e.newState !== 'open' || !trigger.current) return;
        const r = trigger.current.getBoundingClientRect();
        e.currentTarget.style.top = `${r.bottom + 8}px`;
        e.currentTarget.style.right = `${document.documentElement.clientWidth - r.right}px`;
        e.currentTarget.querySelector<HTMLInputElement>('input:checked')?.focus();
    };

    return (
        <>
            <button
                ref={trigger}
                type="button"
                popoverTarget={id}
                data-pill=""
                title="Colour palette"
                aria-label="Colour palette"
                className="inline-flex size-11 items-center justify-center rounded-control"
            >
                <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.8-.8 1.8-1.6 0-1.4-1.3-1.5-1.3-2.7 0-.8.6-1.4 1.5-1.4H17a4 4 0 0 0 4-4c0-4.4-4-8.3-9-8.3z" />
                    <circle cx="7.5" cy="11" r="1" fill="currentColor" />
                    <circle cx="11" cy="7.5" r="1" fill="currentColor" />
                    <circle cx="15.5" cy="8" r="1" fill="currentColor" />
                </svg>
            </button>
            <div
                ref={menu}
                id={id}
                popover="auto"
                onToggle={place}
                data-palette-menu=""
                className="m-0 rounded-card border border-border-strong bg-surface-raised p-2 text-sm text-foreground shadow-card"
            >
                <fieldset>
                    <legend className="px-3 pt-1 pb-2 text-xs text-muted">Colour palette</legend>
                    {PALETTES.map((p) => (
                        <label
                            key={p.id}
                            data-palette-option=""
                            className="flex min-h-11 cursor-pointer items-center gap-3 rounded-control px-3 has-focus-visible:outline-2"
                        >
                            <input type="radio" name={`${id}-palette`} checked={current === p.id} onChange={() => pick(p.id)} className="sr-only" />
                            <span aria-hidden="true" className="flex">
                                {p.dots.map((c) => (
                                    <i key={c} className="-ml-1 size-4 rounded-round border border-surface-raised first:ml-0" style={{ background: c }} />
                                ))}
                            </span>
                            <span className="flex-1">
                                {p.label}
                                <span className="block text-xs text-muted">{p.note}</span>
                            </span>
                            <span aria-hidden="true" className="w-4 text-accent">
                                {current === p.id ? '✓' : ''}
                            </span>
                        </label>
                    ))}
                </fieldset>
            </div>
        </>
    );
}
