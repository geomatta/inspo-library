'use client';

import { createElement, useId, useMemo, useSyncExternalStore, type CSSProperties } from 'react';

import '../_assets/fonts/fonts.css';
import { ReactiveRuntime } from '../_shared/reactive-runtime';
import './terminal.css';
import { createReactiveCss } from './reactive';

export type TerminalEnvironment = {
    value: string;
    label: string;
    /** Grey text after the name in the list. */
    detail: string;
    /** Host printed by the "uploading" and "live" lines. */
    host: string;
    /** Red tone for the risky choice. */
    danger?: boolean;
};

export type TerminalProps = {
    /** Window title in the chrome bar. */
    title: string;
    prompt: string;
    /** Command text before the select. */
    command: string;
    environments: TerminalEnvironment[];
    /** Text in the first log line, after "building". */
    files: string;
    /** Handwritten hint. It fades after the first change. */
    hint: string;
    /** Accessible name of the select. */
    label: string;
    /** Header line inside the open list. */
    listTitle: string;
    listKeys: string;
    /** Words of the three log lines. */
    log: { building: string; uploading: string; live: string };
    name?: string;
    /** Value selected at first. Defaults to the first environment. */
    defaultValue?: string;
    onValueChange?: (environment: TerminalEnvironment) => void;
    /** Time each deploy line stays in progress, in ms. */
    stepMs?: number;
};

// Same path as assets/hint-arrow.svg (inline so it can use currentColor).
const ARROW_PATH = 'M165 142 C 186 80, 178 16, 12 12 M24 3 L10 12 L23 21';

const noopSubscribe = () => () => {};

export const Terminal = ({
    title,
    prompt,
    command,
    environments,
    files,
    hint,
    label,
    listTitle,
    listKeys,
    log,
    name,
    defaultValue,
    onValueChange,
    stepMs = 700,
}: TerminalProps) => {
    const hydrated = useSyncExternalStore(
        noopSubscribe,
        () => true,
        () => false,
    );
    const anchor = `--terminal-${useId().replace(/\W/g, '')}`;
    const env = environments.find((e) => e.value === defaultValue) ?? environments[0];

    const css = useMemo(
        () => createReactiveCss({ initial: env?.value ?? '', stepMs, environments }),
        [env?.value, stepMs, environments],
    );

    if (!env) return null;

    return (
        <article
            data-terminal=""
            data-step={3}
            data-tone={env.danger ? 'danger' : 'normal'}
            style={{ '--terminal-anchor': anchor } as CSSProperties}
        >
            <ReactiveRuntime />
            <style>{css}</style>
            <header data-part="chrome">
                <i />
                <i />
                <i />
                <span>{title}</span>
            </header>
            <div data-part="screen">
                <p data-part="cmd" data-anchor="">
                    <span data-part="ps">{prompt}</span> {command}{' '}
                    <select
                        data-part="env"
                        aria-label={label}
                        name={name}
                        defaultValue={env.value}
                        onChange={(event) => {
                            const next = environments.find((e) => e.value === event.target.value);
                            if (next) onValueChange?.(next);
                        }}
                    >
                        {/* Customizable select: the button mirrors the chosen option. */}
                        {hydrated && (
                            <button type="button">{createElement('selectedcontent')}</button>
                        )}
                        <optgroup label={listTitle.replace(/^\?\s*/, '')}>
                            <legend>
                                <span>{listTitle}</span>
                                <kbd>{listKeys}</kbd>
                            </legend>
                            {environments.map((e) => (
                                <option
                                    key={e.value}
                                    value={e.value}
                                    data-tone={e.danger ? 'danger' : undefined}
                                >
                                    <span data-part="txt">
                                        {e.label}
                                        <span data-part="sep"> - </span>
                                        <span data-part="desc">{e.detail}</span>
                                    </span>
                                </option>
                            ))}
                        </optgroup>
                    </select>
                </p>
                <p data-part="hint" aria-hidden="true">
                    <span data-part="hint-label">{hint}</span>
                    <svg viewBox="0 0 180 145">
                        <path d={ARROW_PATH} vectorEffect="non-scaling-stroke" />
                    </svg>
                </p>
                <ol data-part="log" aria-live="polite">
                    <li data-line="1">
                        {log.building} <span data-part="n">{files}</span>
                    </li>
                    <li data-line="2">
                        {log.uploading} <b data-slot="host">{env.host}</b>
                    </li>
                    <li data-line="3">
                        {log.live} <b data-slot="url">{`https://${env.host}`}</b>
                    </li>
                </ol>
                <p data-part="cmd" data-next="">
                    <span data-part="ps">{prompt}</span> <i data-part="caret" />
                </p>
            </div>
        </article>
    );
};
