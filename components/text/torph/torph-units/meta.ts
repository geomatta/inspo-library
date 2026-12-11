import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: units',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'text', 'morph', 'number', 'unit', 'animation'],
    features: [
        'two Torph morphs side by side: unit glued to the number and unit after a space',
        'values step through 819K to 19.4M and 910 KB to 1.25 GB every 1.6 s',
        'real Torph library does the morph',
        'pause and play button (44 px) for the auto cycle',
        'reduced motion holds the first value',
        'real text in the DOM (Torph keeps an accessible copy)',
    ],
    tokens: [
        'color-surface-raised',
        'color-surface-sunken',
        'color-border',
        'color-foreground',
        'color-muted',
        'color-accent',
        'radius-panel',
        'radius-control',
        'text-xs',
        'text-base',
        'font-sans',
        'font-weight-semibold',
    ],
    sourceUrl: 'https://torph.lochie.me/examples',
    entry: 'torph-text-morphing',
    dependencies: ['torph@0.2.0'],
});
