import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: earned',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'text', 'morph', 'number', 'currency', 'odometer', 'counter', 'animation'],
    features: [
        'balance accrues every second and its digits roll like an odometer',
        'eight fraction digits, because a per-second rate is invisible at two',
        'odometer plugin with the source easing (cubic-bezier 0.42, 0, 0.58, 1) and 950 ms',
        'tabular figures so the width stays steady',
        'server and first client paint agree, accrual is client-only',
        'accessible copy of the value kept by the library',
        'respects reduced motion (library and accrual)',
    ],
    tokens: [
        'color-surface-raised',
        'color-border',
        'color-foreground',
        'color-muted',
        'radius-panel',
        'font-weight-semibold',
        'font-weight-medium',
    ],
    sourceUrl: 'https://torph.lochie.me/examples',
    entry: 'torph-text-morphing',
    dependencies: ['torph@0.2.0'],
});
