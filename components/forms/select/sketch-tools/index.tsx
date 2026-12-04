'use client';

import {
    createElement,
    useId,
    useSyncExternalStore,
    type ChangeEvent,
    type CSSProperties,
} from 'react';

import { cn } from '@/styles/utils';

import { ReactiveRuntime } from '../_shared/reactive-runtime';

import { reactiveCss } from './reactive';
import './sketch-tools.css';

export type SketchTool = {
    /** Stable id: letters, digits, `-` and `_` only. */
    value: string;
    label: string;
    /** Any CSS colour. */
    color: string;
    /** Stroke width in the stroke's 300 x 110 view box. */
    width: number;
    opacity?: number;
    /** Stroke dash array, for example `0.5 8`. */
    dash?: string;
    cap?: 'round' | 'butt' | 'square';
};

export type SketchToolsProps = {
    tools: SketchTool[];
    title: string;
    subtitle: string;
    /** Id of the tool selected at the start. Must match one tool value. */
    defaultValue: string;
    /** Accessible name of the tool select. */
    toolLabel?: string;
    onChange?: (tool: string) => void;
    name?: string;
    className?: string;
};

const noopSubscribe = () => () => {};

/** Keeps a value safe inside a generated CSS declaration. */
const safe = (value: string | number) => String(value).replace(/[;{}<>\\"']/g, '');
const safeId = (value: string) => value.replace(/[^\w-]/g, '');

/** One plain CSS rule per tool, scoped to this instance. The tools prop is the source. */
const toolCss = (scope: string, tools: SketchTool[]) =>
    tools
        .map((tool) => {
            const lines = [`--sk-sc: ${safe(tool.color)}`, `--sk-sw: ${safe(tool.width)}`];
            if (tool.opacity !== undefined) lines.push(`--sk-so: ${safe(tool.opacity)}`);
            if (tool.dash !== undefined) lines.push(`--sk-sd: ${safe(tool.dash)}`);
            if (tool.cap !== undefined) lines.push(`--sk-cap: ${safe(tool.cap)}`);
            return `[data-sk-id="${safe(scope)}"] [data-tool="${safeId(tool.value)}"] { ${lines.join('; ')}; }`;
        })
        .join('\n');

const Nib = ({ tool }: { tool: SketchTool }) => (
    <svg
        data-part="nib"
        data-tool={safeId(tool.value)}
        viewBox="0 0 40 24"
        aria-hidden="true"
        focusable="false"
    >
        <path d="M4 17 C 12 4, 24 22, 36 7" />
    </svg>
);

export const SketchTools = ({
    tools,
    title,
    subtitle,
    defaultValue,
    toolLabel = 'Tool',
    onChange,
    name = 'sketch-tool',
    className,
}: SketchToolsProps) => {
    const uid = useId();
    const hydrated = useSyncExternalStore(
        noopSubscribe,
        () => true,
        () => false,
    );
    const initial = safeId(defaultValue);

    // The stroke look, the redraw and the selected tool are Reactive CSS rules
    // (see reactive.ts). React renders the markup and forwards onChange.
    const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
        onChange?.(event.target.value);
    };

    return (
        <article
            data-sketch-tools=""
            data-sk-id={uid}
            data-initial={initial}
            aria-labelledby={`${uid}-title`}
            className={cn(className)}
        >
            <ReactiveRuntime />
            <style>{reactiveCss}</style>
            <style>{toolCss(uid, tools)}</style>
            <header data-part="head">
                <h2 id={`${uid}-title`}>{title}</h2>
                <p data-part="sub">{subtitle}</p>
            </header>
            <div data-part="paper">
                <svg
                    data-part="stroke"
                    data-tool={initial}
                    viewBox="0 0 300 110"
                    aria-hidden="true"
                    focusable="false"
                >
                    <path d="M14 78 C 52 12, 104 10, 134 56 S 212 116, 286 34" />
                </svg>
            </div>
            <div data-part="tools">
                <select
                    data-part="fan"
                    name={name}
                    aria-label={toolLabel}
                    defaultValue={defaultValue}
                    onChange={handleChange}
                    style={{ '--sk-n': tools.length } as CSSProperties}
                >
                    {hydrated && <button type="button">{createElement('selectedcontent')}</button>}
                    {tools.map((tool, index) => (
                        <option
                            key={tool.value}
                            value={tool.value}
                            style={{ '--sk-i': index } as CSSProperties}
                        >
                            <Nib tool={tool} />
                            <span>{tool.label}</span>
                        </option>
                    ))}
                </select>
            </div>
        </article>
    );
};
