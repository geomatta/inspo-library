'use client';

import { StayRating } from './index';

// Test data: the stay, the rating words, the other guests and every sentence.
// The component only draws them.
const words: [string, string, string, string, string] = ['Poor', 'Fair', 'Good', 'Great', 'Loved it'];
const distribution: [number, number, number, number, number] = [2, 5, 12, 38, 71];
const countLabel = (total: number, yours: boolean) =>
    yours ? `${total} reviews, yours included` : `${total} reviews`;
const barLabel = (count: number) => `${count} reviews`;

const Demo = () => (
    <div className="rounded-card border border-border bg-surface-raised p-6">
        <div className="mx-auto w-full max-w-[27.75rem]">
            <StayRating
                title="How was your stay?"
                subtitle="Harbour Rooms, 3 nights"
                label="Your rating"
                words={words}
                emptyLabel="Tap to rate"
                distribution={distribution}
                reviewCount={128}
                guestsLabel="Other guests"
                countLabel={countLabel}
                barLabel={barLabel}
            />
        </div>
    </div>
);

export default Demo;
