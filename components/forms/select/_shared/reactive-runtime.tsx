'use client';

import { useEffect } from 'react';

let started = false;

/**
 * Starts the Reactive CSS runtime (`@reactivecss/core`) once per page.
 * It reads the page's stylesheets (including `<style>` tags added by React) and wires up
 * the reactive rules: `state()`, `:on()`, `:when()`, `:changed()`, `live()`, `bind()` and so on.
 * Render it next to any `<style>{reactiveCss}</style>` that uses those rules.
 */
export function ReactiveRuntime() {
    useEffect(() => {
        if (started) return;
        started = true;
        void import('@reactivecss/core').then((m) => m.start());
    }, []);
    return null;
}
