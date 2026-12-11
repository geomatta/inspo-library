import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: currency swap',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'text', 'morph', 'currency', 'number', 'animation'],
    features: [
        'one price whose symbol morphs: $99.00, €99.00, £99.00, ¥99.00 every 1.4 s',
        'amount digits stay in place',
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
