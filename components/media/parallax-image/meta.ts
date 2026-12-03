import { defineMeta } from '@/lib/meta';

export default defineMeta({
    title: 'Parallax image',
    category: 'media',
    subCategory: 'parallax',
    tags: ['motion', 'interaction', 'mobile', 'performance', 'parallax', 'depth', 'image', 'webgpu'],
    features: [
        'drop-in img-auto-parallax web component',
        'GPU depth estimation, no depth map to prepare',
        'pointer parallax, device tilt, scroll fallback',
        'optional depth of field (focus-blur)',
        'idle sway',
        'plain img fallback and noscript img',
        'no layout shift',
        'respects reduced motion (library)',
    ],
    tokens: ['color-foreground', 'color-muted', 'text-sm'],
    sourceUrl: 'https://img-auto-parallax.vercel.app/#breakdown',
    entry: 'img-auto-parallax',
    dependencies: ['img-auto-parallax@0.3.2'],
    assets: ['assets/umbrellas.jpg', 'assets/umbrellas.depth.png'],
});
