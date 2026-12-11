'use client';

import type { ReactElement } from 'react';
import { Audience } from './index';

// Test data: title, label, the two follower counts and the button copy. The component takes them through props.
export default function AudienceDemo(): ReactElement {
    return (
        <div className="mx-auto w-full max-w-[22rem] text-foreground">
            <Audience
                title="Audience"
                label="Followers"
                baseValue={23}
                viralValue={5823823}
                viralLabel="Go viral"
                resetLabel="Reset audience"
            />
        </div>
    );
}
