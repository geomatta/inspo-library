import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: hex colour',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'text', 'morph', 'colour', 'hex', 'swatch', 'animation'],
    features: [
        'hex code morphs character by character as the swatch changes',
        'text is painted in the colour it names',
        'twelve swatches in a four column grid, 44 px tap targets',
        'swatches are toggle buttons with the hex code as name',
        'real text in the DOM (library keeps an accessible copy)',
        'respects reduced motion (library and colour transition)',
    ],
    tokens: [
        'color-foreground',
        'color-accent',
        'radius-control',
        'radius-card',
        'font-mono',
        'font-weight-regular',
    ],
    sourceUrl: 'https://torph.lochie.me/examples',
    entry: 'torph-text-morphing',
    dependencies: ['torph@0.2.0'],
});
