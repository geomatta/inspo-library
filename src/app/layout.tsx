import type { Metadata } from 'next';
import { Suspense } from 'react';
import Link from 'next/link';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { AddWatcher } from '@/components/add-watcher';
import { NavLink } from '@/components/nav-link';
import { AddLinkSection } from '@/components/add-link-section';
import { SiteFooter } from '@/components/site-footer';
import { Toaster } from '@/components/toast';
import { SearchDialog } from '@/components/search-dialog';
import { ThemeToggle } from '@/components/theme-toggle';
import { getTaxonomy } from '@/lib/taxonomy';
import '@/styles/globals.css';

export const metadata: Metadata = {
    title: 'Inspo',
    description: 'Personal library of web inspiration and reusable components.',
};

const themeScript = `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
            </head>
            <body>
                <div data-field="" aria-hidden="true" />
                <header
                    data-gallery-header=""
                    data-glass=""
                    className="sticky top-0 z-30 flex items-center justify-between px-4 py-3 tablet:px-8"
                >
                    <Link
                        href="/"
                        data-wordmark=""
                        className="inline-flex min-h-11 items-center text-lg font-semibold tracking-tight"
                    >
                        Inspo
                    </Link>
                    <nav aria-label="Main" className="flex items-center gap-1 tablet:gap-2">
                        <NavLink href="/components">Components</NavLink>
                        <NavLink href="/library">Library</NavLink>
                        <NavLink href="/ai">AI</NavLink>
                        <SearchDialog />
                        <ThemeToggle />
                    </nav>
                </header>
                <main className="mx-auto max-w-360 px-4 py-8 tablet:px-8">{children}</main>
                <Suspense fallback={null}>
                    <AddLinkSection taxonomy={getTaxonomy()} />
                </Suspense>
                <SiteFooter />
                <Toaster />
                <AddWatcher />
                <Analytics />
                <SpeedInsights />
            </body>
        </html>
    );
}
