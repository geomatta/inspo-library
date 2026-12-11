import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: boarding pass (flap)',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'text', 'morph', 'flap', 'departure-board', 'ticket', 'animation'],
    features: [
        'gate, time, seat and origin flip like a departure board',
        'ticket with notched stub and dashed perforation (CSS mask)',
        'timeline of changes loops every 7.5 s',
        'scales with its container (design units)',
        'real text in the DOM, holds the first values under reduced motion',
    ],
    tokens: [
        'color-surface',
        'color-surface-raised',
        'color-border-strong',
        'color-foreground',
        'color-muted',
        'color-accent',
        'font-mono',
        'font-sans',
        'radius-panel',
    ],
    sourceUrl: 'https://torph.lochie.me/examples',
    entry: 'torph-text-morphing',
    dependencies: ['torph@0.2.0'],
});
