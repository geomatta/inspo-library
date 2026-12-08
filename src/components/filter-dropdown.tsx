'use client';

import { useEffect, useId, useState } from 'react';

export type FilterOption = { value: string; label: string };

/** One open dropdown at a time. It closes on an outside press or Escape. */
export function useOpenMenu<T extends string>() {
    const [open, setOpen] = useState<T | null>(null);
    useEffect(() => {
        if (!open) return;
        const away = (e: PointerEvent) => {
            if (!(e.target as Element | null)?.closest?.('[data-dropdown]')) setOpen(null);
        };
        const esc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setOpen(null);
        };
        document.addEventListener('pointerdown', away);
        document.addEventListener('keydown', esc);
        return () => {
            document.removeEventListener('pointerdown', away);
            document.removeEventListener('keydown', esc);
        };
    }, [open]);
    return [open, setOpen] as const;
}

/** A multi-select dropdown: a button that opens a checkbox list under it. */
export function FilterDropdown({
    label,
    options,
    picked,
    countOf,
    open,
    onOpen,
    onToggle,
    onClear,
}: {
    label: string;
    options: FilterOption[];
    picked: string[];
    countOf: (value: string) => number;
    open: boolean;
    onOpen: (open: boolean) => void;
    onToggle: (value: string) => void;
    onClear: () => void;
}) {
    const panel = useId();
    return (
        <div data-dropdown="" className="tablet:relative">
            <button
                type="button"
                aria-expanded={open}
                aria-controls={panel}
                onClick={() => onOpen(!open)}
                data-pill=""
                aria-pressed={picked.length > 0}
                className="flex min-h-11 items-center gap-2 rounded-pill pr-3 pl-4 text-sm"
            >
                {label}
                {picked.length > 0 && <span data-menu-count="">{picked.length}</span>}
                <svg
                    data-chevron=""
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    width="16"
                    height="16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="m4 6 4 4 4-4" />
                </svg>
            </button>
            <div
                id={panel}
                role="group"
                aria-label={`Filter by ${label.toLowerCase()}`}
                data-menu=""
                data-open={open}
                className="absolute top-full right-0 left-0 z-10 mt-2 max-h-80 overflow-y-auto rounded-card border border-border bg-surface-raised p-2 tablet:right-auto tablet:w-72"
            >
                <button
                    type="button"
                    onClick={onClear}
                    disabled={picked.length === 0}
                    data-link=""
                    className="flex min-h-11 w-full items-center rounded-control px-3 text-left text-sm disabled:opacity-50"
                >
                    Unselect all
                </button>
                {options.map((o) => (
                    <label
                        key={o.value}
                        data-option=""
                        className="flex min-h-11 cursor-pointer items-center gap-3 rounded-control px-3 text-sm"
                    >
                        <input
                            type="checkbox"
                            checked={picked.includes(o.value)}
                            onChange={() => onToggle(o.value)}
                            className="sr-only"
                        />
                        <span data-check="" aria-hidden="true">
                            <svg
                                viewBox="0 0 16 16"
                                width="12"
                                height="12"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.25"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="m3.5 8.5 3 3 6-7" />
                            </svg>
                        </span>
                        <span className="flex-1">{o.label}</span>
                        <span className="text-muted tabular-nums">{countOf(o.value)}</span>
                    </label>
                ))}
            </div>
        </div>
    );
}
