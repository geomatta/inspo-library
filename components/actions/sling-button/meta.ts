import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Sling Button',
    category: 'actions',
    subCategory: 'react-bits',
    tags: ['interaction', 'micro-interaction', 'button', 'drag', 'gesture', 'mobile', 'spring', 'particles'],
    features: [
        'pull back and release to send',
        'tap, Enter and Space also send',
        'power arc and band tension while pulling',
        'spring snap-back with launch particles',
        'free, horizontal or vertical axis',
        'pointer events with pointer capture, touch-ready',
        'reduced motion fallback',
        'install from React Bits, not copied from this gallery',
    ],
    tokens: ['color-accent', 'color-accent-foreground', 'color-surface-sunken', 'color-border-strong'],
    sourceUrl: 'https://reactbits.dev/micro/sling-button?strokeWidth=5&launchSpeed=3000',
    entry: 'sling-button-react-micro-interaction-react-bits',
    // Nine static examples in a grid: too small to read on a card, and nothing animates by itself.
    preview: false,
    dependencies: ['motion@12.23.12', '@hugeicons/react@1.1.10', '@hugeicons/core-free-icons@4.3.3'],
});
