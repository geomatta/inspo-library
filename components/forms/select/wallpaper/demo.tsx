'use client';

import { Wallpaper, type WallpaperCover } from './index';

/** Test data. The component itself holds no content. */
const covers: WallpaperCover[] = [
    {
        value: 'dune',
        label: 'Dune',
        art: { w1: '70%', h1: '50%', x1: '30%', y1: '20%', c1: 'oklch(92% 0.07 85)', w2: '80%', h2: '60%', x2: '80%', y2: '85%', c2: 'oklch(58% 0.15 40)', ang: '165deg', c3: 'oklch(80% 0.1 72)', c4: 'oklch(50% 0.12 38)' },
    },
    {
        value: 'tide',
        label: 'Tide',
        art: { w1: '70%', h1: '50%', x1: '25%', y1: '15%', c1: 'oklch(90% 0.08 200)', w2: '90%', h2: '60%', x2: '75%', y2: '90%', c2: 'oklch(38% 0.12 255)', ang: '170deg', c3: 'oklch(70% 0.12 220)', c4: 'oklch(36% 0.1 250)' },
    },
    {
        value: 'ember',
        label: 'Ember',
        art: { w1: '60%', h1: '45%', x1: '70%', y1: '25%', c1: 'oklch(82% 0.17 60)', w2: '90%', h2: '70%', x2: '20%', y2: '90%', c2: 'oklch(36% 0.15 10)', ang: '160deg', c3: 'oklch(62% 0.2 35)', c4: 'oklch(26% 0.09 330)' },
    },
    {
        value: 'moss',
        label: 'Moss',
        art: { w1: '70%', h1: '50%', x1: '70%', y1: '20%', c1: 'oklch(88% 0.12 120)', w2: '90%', h2: '60%', x2: '20%', y2: '85%', c2: 'oklch(34% 0.08 160)', ang: '170deg', c3: 'oklch(66% 0.13 140)', c4: 'oklch(30% 0.06 170)' },
    },
    {
        value: 'dusk',
        label: 'Dusk',
        art: { w1: '70%', h1: '50%', x1: '25%', y1: '75%', c1: 'oklch(78% 0.14 20)', w2: '80%', h2: '60%', x2: '75%', y2: '15%', c2: 'oklch(40% 0.14 295)', ang: '180deg', c3: 'oklch(42% 0.14 290)', c4: 'oklch(70% 0.15 350)' },
    },
    {
        value: 'frost',
        label: 'Frost',
        art: { w1: '70%', h1: '50%', x1: '30%', y1: '25%', c1: 'oklch(99% 0.01 230)', w2: '90%', h2: '60%', x2: '80%', y2: '90%', c2: 'oklch(72% 0.08 235)', ang: '165deg', c3: 'oklch(93% 0.03 220)', c4: 'oklch(74% 0.07 240)' },
    },
    {
        value: 'orchard',
        label: 'Orchard',
        art: { w1: '60%', h1: '45%', x1: '75%', y1: '25%', c1: 'oklch(88% 0.1 350)', w2: '90%', h2: '60%', x2: '20%', y2: '85%', c2: 'oklch(62% 0.13 145)', ang: '160deg', c3: 'oklch(84% 0.09 10)', c4: 'oklch(58% 0.12 150)' },
    },
];

const Demo = () => (
    <div className="rounded-card border border-border bg-surface-raised p-6">
        <div className="mx-auto w-full max-w-[27.75rem] pb-16">
            <Wallpaper
                name="wallpaper"
                title="Wallpaper"
                subtitle="Swipe the covers, tap one to use it."
                covers={covers}
                defaultValue="ember"
                hint="open it and swipe"
                label="Wallpaper"
            />
        </div>
    </div>
);

export default Demo;
