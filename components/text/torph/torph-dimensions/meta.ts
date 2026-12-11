import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: dimensions',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'text', 'morph', 'number', 'tabular', 'animation'],
    features: [
        'screen size morphs between 320 x 240 and 1920 x 1080 every 1.6 s',
        'spring ease (stiffness 150, damping 19, mass 1.2) and tabular figures',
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
