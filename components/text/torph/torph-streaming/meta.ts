import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Torph: streaming text',
    category: 'text',
    subCategory: 'torph',
    tags: ['motion', 'text', 'morph', 'mask', 'streaming', 'ai', 'typewriter', 'animation'],
    features: [
        'passage grows one word every 110 ms like a streamed answer',
        'uses the torph mask plugin',
        'text grows up from the bottom of a fixed window with a fade at the top',
        'explicit line wrap at 28 characters (the morph root does not wrap)',
        'pause and play control',
        'loops after a 2.4 second hold on the finished passage',
        'respects reduced motion (full passage shown, no loop)',
    ],
    tokens: ['color-foreground', 'color-muted', 'color-accent', 'radius-control', 'text-xs', 'font-weight-medium'],
    sourceUrl: 'https://torph.lochie.me/examples',
    entry: 'torph-text-morphing',
    dependencies: ['torph@0.2.0'],
});
