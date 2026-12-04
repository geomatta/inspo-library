'use client';

import { ShopSign, type ShopSignFace } from './index';

// Test data: everything below is sample content, not part of the component.
const faces: ShopSignFace[] = [
    { value: 'fraunces', label: 'Fraunces' },
    { value: 'bricolage', label: 'Bricolage' },
    { value: 'instrument', label: 'Instrument Serif' },
    { value: 'unbounded', label: 'Unbounded' },
    { value: 'caveat', label: 'Caveat' },
    { value: 'dmmono', label: 'DM Mono' },
];

const Demo = () => (
    <div className="rounded-card border border-border bg-surface-raised p-6">
        <div className="mx-auto w-full max-w-[27.75rem] pb-4">
            <ShopSign
                title="Shop sign"
                subtitle="Write it, then pick the lettering."
                inputLabel="Your words"
                defaultText="Fresh bread from seven"
                emptyText="Your words here"
                hintLabel="type your own"
                faces={faces}
                defaultFace="fraunces"
                textName="words"
                faceName="lettering"
            />
        </div>
    </div>
);

export default Demo;
