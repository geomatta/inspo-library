import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import betterTailwind from 'eslint-plugin-better-tailwindcss';

export default defineConfig([
    ...nextVitals,
    ...nextTs,
    {
        files: ['**/*.{ts,tsx}'],
        plugins: { 'better-tailwindcss': betterTailwind },
        settings: {
            'better-tailwindcss': { entryPoint: 'src/styles/globals.css' },
        },
        rules: {
            'better-tailwindcss/no-unknown-classes': 'error',
        },
    },
    globalIgnores([
        '.next/**',
        'out/**',
        'build/**',
        'next-env.d.ts',
        'src/lib/registry.generated.ts',
        'src/lib/previews.generated.ts',
        // Third-party files kept unchanged (see each vendor/LICENSE-NOTICE.md).
        'components/**/vendor/**',
    ]),
]);
