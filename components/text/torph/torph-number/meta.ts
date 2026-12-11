import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: number typing',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'text', 'morph', 'number', 'currency', 'caret', 'input', 'animation'],
    features: [
        'a script of typed, inserted and deleted characters loops',
        'Torph matches digits by caret position (cursorIndex)',
        'blinking caret that slides to the edit position',
        'inserting in the middle shifts digits and adds a thousands separator',
        'holds the first step under reduced motion',
    ],
    tokens: ['color-foreground', 'color-surface', 'color-surface-raised', 'color-border', 'font-sans', 'radius-panel', 'radius-card'],
    sourceUrl: 'https://torph.lochie.me/examples',
    entry: 'torph-text-morphing',
    dependencies: ['torph@0.2.0'],
});
