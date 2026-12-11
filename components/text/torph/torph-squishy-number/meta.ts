import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: squishy number',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'text', 'number', 'morph', 'drag', 'spring', 'abbreviation', 'haptics', 'animation'],
    features: [
        'one figure in several forms: squash the box and the figure squashes then gives',
        'figure swells on the other axis so the volume is kept',
        'spring settles on the natural width of the current form',
        'draggable handle with pointer capture, arrow keys move it by 24 px',
        'idle loop squeezes and releases until touched',
        'haptic tick each time the form changes',
        'real text in the DOM (library keeps an accessible copy)',
        'respects reduced motion (idle loop and squash off, library morph off)',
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
    ],
    sourceUrl: 'https://torph.lochie.me/examples',
    entry: 'torph-text-morphing',
    dependencies: ['torph@0.2.0', 'web-haptics@0.0.6'],
});
