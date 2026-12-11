import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: ticker',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'text', 'morph', 'number', 'sparkline', 'live', 'svg', 'animation', 'torph'],
    features: [
        'scrolling sparkline sampled every 420 ms, drawn straight on SVG attributes (no React state per frame)',
        'two figures morph as samples land: compact count and signed percent',
        'percent uses the source spring (stiffness 150, damping 19, mass 1.2)',
        'line and wash tint follow the trend, mixed from project colour tokens',
        'real text in the DOM, library keeps an accessible copy',
        'reduced motion freezes the line and the figures',
    ],
    tokens: [
        'color-foreground',
        'color-muted',
        'color-step-live',
        'color-danger',
        'text-xl',
        'font-weight-semibold',
    ],
    sourceUrl: 'https://torph.lochie.me/examples',
    entry: 'torph-text-morphing',
    dependencies: ['torph@0.2.0'],
});
