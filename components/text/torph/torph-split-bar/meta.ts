import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: split bar',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'text', 'number', 'morph', 'drag', 'slider', 'budget', 'haptics', 'animation'],
    features: [
        'two amounts share one budget and morph as you drag',
        'draggable grip with pointer capture and a spring on release',
        'keyboard: arrow keys move the split by 4 percent',
        'idle loop cycles through preset splits until touched',
        'haptic tick on release',
        'real text in the DOM (library keeps an accessible copy)',
        'respects reduced motion (idle loop off, library morph off)',
    ],
    tokens: [
        'color-accent',
        'color-accent-foreground',
        'color-border',
        'color-foreground',
        'color-muted',
        'color-surface-raised',
        'radius-panel',
        'radius-pill',
    ],
    sourceUrl: 'https://torph.lochie.me/examples',
    entry: 'torph-text-morphing',
    dependencies: ['torph@0.2.0', 'web-haptics@0.0.6'],
});
