import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: reorder list',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'text', 'morph', 'list', 'drag', 'reorder', 'sortable', 'animation'],
    features: [
        'drag rows to reorder; the position number morphs',
        'rows ripple: the nearest row to the move sets off first',
        'idle mime: a row lifts, bows, travels and drops until you touch the list',
        'keyboard reordering with arrow up and down',
        'haptic tick on each swap (web-haptics)',
        'reduced motion stops the idle mime',
    ],
    tokens: [
        'color-surface-sunken',
        'color-foreground',
        'color-muted',
        'color-accent',
        'radius-panel',
        'font-sans',
        'font-weight-medium',
        'font-weight-semibold',
        'text-sm',
    ],
    sourceUrl: 'https://torph.lochie.me/examples',
    entry: 'torph-text-morphing',
    dependencies: ['torph@0.2.0', 'motion@12.23.12', 'web-haptics@0.0.6'],
});
