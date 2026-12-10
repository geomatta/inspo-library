'use client';

import { useState, type ReactElement } from 'react';
import { SlingButton, type SlingButtonProps } from './index';

// Test data: every example below is the original component with different props.
type Example = { id: string; title: string; hint: string; props: Partial<SlingButtonProps> };

const EXAMPLES: Example[] = [
    { id: 'default', title: 'Default', hint: 'Pull in any direction, release past the ring.', props: {} },
    {
        id: 'source-link',
        title: 'Stroke 5, speed 3000',
        hint: 'The settings in the source link.',
        props: { strokeWidth: 5, launchSpeed: 3000 },
    },
    { id: 'horizontal', title: 'Horizontal', hint: 'One axis, with a little give across it.', props: { axis: 'horizontal' } },
    { id: 'vertical', title: 'Vertical', hint: 'Pull straight down or up.', props: { axis: 'vertical' } },
    { id: 'large', title: 'Large', hint: 'Bigger pad, longer pull.', props: { size: 80, armAt: 72, maxPull: 200, particles: 20 } },
    { id: 'drag-only', title: 'Drag only', hint: 'A plain tap does not send. Enter and Space do.', props: { tapSends: false } },
    { id: 'no-particles', title: 'No particles', hint: 'The launch without the burst.', props: { particles: 0, recoil: 0.4 } },
    {
        id: 'themed',
        title: 'Theme colours',
        hint: 'Colours from the project tokens.',
        props: {
            padColor: 'var(--color-accent)',
            iconColor: 'var(--color-accent-foreground)',
            accentColor: 'var(--color-accent)',
            wellColor: 'var(--color-surface-sunken)',
            bandColor: 'var(--color-border-strong)',
        },
    },
    { id: 'disabled', title: 'Disabled', hint: 'Dimmed, ignores input.', props: { disabled: true } },
];

function Cell({ example }: { example: Example }): ReactElement {
    const [sent, setSent] = useState(0);
    return (
        <li className="flex flex-col items-center gap-3 rounded-panel border border-border bg-surface-raised p-6 text-center">
            <div className="flex h-[10rem] w-full items-center justify-center">
                <SlingButton {...example.props} onSend={() => setSent((n) => n + 1)} />
            </div>
            <h3 className="text-sm font-semibold text-foreground">{example.title}</h3>
            <p className="text-xs text-muted">{example.hint}</p>
            <p className="text-xs text-foreground" aria-live="polite">
                Sent: {sent}
            </p>
        </li>
    );
}

export default function SlingButtonDemo(): ReactElement {
    return (
        <ul className="grid w-full list-none grid-cols-1 gap-4 p-0 tablet:grid-cols-3">
            {EXAMPLES.map((example) => (
                <Cell key={example.id} example={example} />
            ))}
        </ul>
    );
}
