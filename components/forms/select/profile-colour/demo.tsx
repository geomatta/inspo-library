'use client';

import { ProfileColourSelect, type ProfileColour, type ProfileColourPerson } from './index';

// Test data: the component only lays out and styles what it is given.
const colours: ProfileColour[] = [
    'Rose',
    'Coral',
    'Orange',
    'Gold',
    'Lime',
    'Green',
    'Teal',
    'Lagoon',
    'Sky',
    'Indigo',
    'Violet',
    'Orchid',
].map((name, index) => ({ name, hue: index * 30 }));

const person: ProfileColourPerson = {
    initials: 'RH',
    name: 'Rowan Hale',
    handle: '@rowan',
    replies: 312,
    repliesLabel: 'replies',
    badge: 'Maintainer',
    reply: 'Merged, thanks. I moved the colour into the theme file.',
};

const Demo = () => (
    <div className="rounded-card border border-border bg-surface-raised p-6">
        <div className="mx-auto w-full max-w-[444px]">
            <ProfileColourSelect
                name="colour"
                title="Profile colour"
                subtitle="On your card, your replies and your badge."
                selectLabel="Colour"
                rollLabel="Pick a colour for me"
                hint="or let it choose"
                colours={colours}
                person={person}
                defaultHue={180}
            />
        </div>
    </div>
);

export default Demo;
