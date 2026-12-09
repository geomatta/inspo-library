'use client';

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

type Tab = { id: string; label: string; content: ReactNode };

/** ARIA tabs: arrow keys, Home and End move focus and selection. */
export function Tabs({ tabs, label }: { tabs: Tab[]; label: string }) {
    const uid = useId();
    const [active, setActive] = useState(tabs[0]?.id);
    const refs = useRef<Record<string, HTMLButtonElement | null>>({});

    const move = (e: KeyboardEvent, index: number) => {
        const last = tabs.length - 1;
        const next =
            e.key === 'ArrowRight'
                ? (index + 1) % tabs.length
                : e.key === 'ArrowLeft'
                  ? (index - 1 + tabs.length) % tabs.length
                  : e.key === 'Home'
                    ? 0
                    : e.key === 'End'
                      ? last
                      : -1;
        if (next < 0) return;
        e.preventDefault();
        setActive(tabs[next].id);
        refs.current[tabs[next].id]?.focus();
    };

    return (
        <div>
            <div role="tablist" aria-label={label} data-tablist="">
                {tabs.map((t, i) => (
                    <button
                        key={t.id}
                        ref={(el) => {
                            refs.current[t.id] = el;
                        }}
                        type="button"
                        role="tab"
                        id={`${uid}-tab-${t.id}`}
                        aria-selected={active === t.id}
                        aria-controls={`${uid}-panel-${t.id}`}
                        tabIndex={active === t.id ? 0 : -1}
                        onClick={() => setActive(t.id)}
                        onKeyDown={(e) => move(e, i)}
                        data-tab=""
                    >
                        {t.label}
                    </button>
                ))}
            </div>
            <div data-tabpanels="">
            {tabs.map((t) => (
                <div
                    key={t.id}
                    data-tabpanel=""
                    role="tabpanel"
                    id={`${uid}-panel-${t.id}`}
                    aria-labelledby={`${uid}-tab-${t.id}`}
                    hidden={active !== t.id}
                    tabIndex={0}
                    className="pt-5"
                >
                    {t.content}
                </div>
            ))}
            </div>
        </div>
    );
}
