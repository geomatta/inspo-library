import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Odometer scrub',
    category: 'text',
    subCategory: 'rolling-number',
    tags: ['motion', 'number', 'slider', 'continuous-input', 'odometer', 'intl', 'micro-interaction'],
    features: [
        'rolling number driven by a range slider',
        'wheels retarget from their current speed on every input',
        'pointer drag animates, keyboard steps jump',
        'unit format through Intl (kilometer)',
        'motion blur on the wheels',
        'real text in the DOM (screen reader layer)',
        'reduced motion fallback',
        'content through typed props',
    ],
    tokens: [
        'color-foreground',
        'color-muted',
        'color-accent',
        'text-xs',
        'font-weight-regular',
    ],
    sourceUrl: 'https://rolling.kitlangton.dev/',
    entry: 'rolling-number',
    dependencies: ['@kitlangton/rolling-number@0.4.1'],
});
