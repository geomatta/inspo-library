'use client';

import type { ReactElement } from 'react';
import { Likes } from './index';

// Test data: title, starting count and all copy. The component takes them through props.
export default function LikesDemo(): ReactElement {
    return (
        <div className="mx-auto w-full max-w-[16rem] text-foreground">
            <Likes
                title="Likes"
                initialValue={1204}
                labels={{
                    like: 'Like',
                    idle: 'Tap to like. Hold for a SUPER LIKE.',
                    charging: 'Charging…',
                    ready: 'Release for a SUPER LIKE',
                    superLike: (amount) => `SUPER LIKE +${amount}`,
                }}
            />
        </div>
    );
}
