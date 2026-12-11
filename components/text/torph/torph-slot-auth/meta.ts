import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: sign-in code (slot)',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'text', 'morph', 'slot', 'otp', 'code', 'digits', 'animation'],
    features: [
        'six cells, each turns to its new digit through a slot window',
        'cells turn one after another with a 70 ms stagger',
        'codes cycle every 2.27 s with a draining timeout ring',
        'digits read in two groups of three',
        'scales with its container (design units)',
        'real text in the DOM, holds the first code under reduced motion',
    ],
    tokens: [
        'color-surface',
        'color-surface-raised',
        'color-surface-sunken',
        'color-border',
        'color-foreground',
        'color-muted',
        'color-accent',
        'font-mono',
        'radius-panel',
    ],
    sourceUrl: 'https://torph.lochie.me/examples',
    entry: 'torph-text-morphing',
    dependencies: ['torph@0.2.0'],
});
