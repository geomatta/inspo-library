import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: squeeze to abbreviate',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'text', 'morph', 'drag', 'spring', 'abbreviation', 'responsive', 'haptics', 'animation'],
    features: [
        'one phrase in several forms: squeeze the column and the phrase abbreviates to fit',
        'type never distorts, only the words morph',
        'spring on release, handle drag with pointer capture, arrow keys move it by 24 px',
        'idle loop squeezes and releases until touched',
        'haptic tick each time the form changes',
        'real text in the DOM (library keeps an accessible copy)',
        'respects reduced motion (idle loop off, library morph off)',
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
        'font-weight-medium',
    ],
    sourceUrl: 'https://torph.lochie.me/examples',
    entry: 'torph-text-morphing',
    dependencies: ['torph@0.2.0', 'web-haptics@0.0.6'],
});
