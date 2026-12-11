import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: resize',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'text', 'morph', 'wrap', 'resize', 'drag', 'responsive', 'animation'],
    features: [
        'sentence rewraps as the frame width changes and the words morph between line breaks',
        'draggable handle with pointer capture',
        'keyboard: arrow keys resize by 16 px',
        'idle loop cycles through preset widths until touched',
        'wrap measured from the real font so it never outruns the box',
        'real text in the DOM (library keeps an accessible copy)',
        'respects reduced motion (idle loop and width transition off, library morph off)',
    ],
    tokens: [
        'color-surface-sunken',
        'color-surface-raised',
        'color-border',
        'color-foreground',
        'color-muted',
        'color-accent',
        'radius-panel',
        'radius-pill',
        'text-xs',
        'font-weight-medium',
    ],
    sourceUrl: 'https://torph.lochie.me/examples',
    entry: 'torph-text-morphing',
    dependencies: ['torph@0.2.0'],
});
