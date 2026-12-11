'use client';

import type { ReactElement } from 'react';
import { Weather } from './index';

// Test data: city, start temperature and button names.
export default function WeatherDemo(): ReactElement {
    return (
        <div className="mx-auto w-full max-w-[18rem]">
            <Weather
                title="Weather"
                city="Reykjavík"
                initialValue={-4.5}
                controlsLabel="Adjust temperature"
                coolLabel="Cool down"
                warmLabel="Warm up"
            />
        </div>
    );
}
