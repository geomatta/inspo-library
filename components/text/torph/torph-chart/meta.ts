import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: chart',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'text', 'morph', 'number', 'odometer', 'plugin', 'chart', 'slider', 'animation', 'torph'],
    features: [
        'revenue readout rolls like an odometer (odometer plugin) as the active bar changes',
        'autoplays every 1.1 seconds until touched, then hands over',
        'scrub with a pointer, tap on touch, arrow keys, Home and End',
        'bars are a real ARIA slider with a spoken month and value',
        'readout spring copied from the source (stiffness 150, damping 19, mass 1.2)',
        'reduced motion stops autoplay and the bar fade',
    ],
    tokens: [
        'color-foreground',
        'color-border',
        'color-muted',
        'color-accent',
        'radius-control',
        'text-xl',
        'font-weight-semibold',
    ],
    sourceUrl: 'https://torph.lochie.me/examples',
    entry: 'torph-text-morphing',
    dependencies: ['torph@0.2.0'],
});
