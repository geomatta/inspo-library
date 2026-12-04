'use client';

import { Terminal, type TerminalEnvironment } from './index';

/** Test data. The component itself holds no content. */
const environments: TerminalEnvironment[] = [
    {
        value: 'preview',
        label: 'preview',
        detail: 'a fresh link for this branch',
        host: 'preview-7f3a.example.test',
    },
    {
        value: 'staging',
        label: 'staging',
        detail: "the team's test copy",
        host: 'staging.example.test',
    },
    {
        value: 'production',
        label: 'production',
        detail: 'the real shop, careful',
        host: 'shop.example.test',
        danger: true,
    },
];

const Demo = () => (
    <div className="rounded-card border border-border bg-surface-raised p-6">
        <div className="mx-auto w-full max-w-[27.75rem]">
            <Terminal
                name="environment"
                title="deploy — zsh"
                prompt="~/shop $"
                command="deploy --to"
                environments={environments}
                files="142 files"
                hint="change where it goes"
                label="Environment"
                listTitle="? deploy to"
                listKeys="↑↓ enter"
                log={{ building: 'building', uploading: 'uploading to', live: 'live at' }}
            />
        </div>
    </div>
);

export default Demo;
