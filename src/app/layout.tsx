import type { Metadata } from 'next';
import { Suspense } from 'react';
import Link from 'next/link';
import { Geist_Mono } from 'next/font/google';
import localFont from 'next/font/local';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { AddWatcher } from '@/components/add-watcher';
import { NavLink } from '@/components/nav-link';
import { AddLinkSection } from '@/components/add-link-section';
import { SiteFooter } from '@/components/site-footer';
import { Toaster } from '@/components/toast';
import { SearchDialog } from '@/components/search-dialog';
import { ThemeToggle } from '@/components/theme-toggle';
import { PaletteSwitcher } from '@/components/palette-switcher';
import { getTaxonomy } from '@/lib/taxonomy';
import '@/styles/globals.css';

// Fonts are self-hosted: Clash Display for headings and Cabinet Grotesk for text (both from Fontshare, free licence; see src/fonts/README.md), Geist Mono for code.
const display = localFont({
    variable: '--font-clash',
    display: 'swap',
    src: [
        { path: '../fonts/clash-display-500.woff2', weight: '500' },
        { path: '../fonts/clash-display-600.woff2', weight: '600' },
        { path: '../fonts/clash-display-700.woff2', weight: '700' },
    ],
});
const sans = localFont({
    variable: '--font-cabinet',
    display: 'swap',
    src: [
        { path: '../fonts/cabinet-grotesk-400.woff2', weight: '400' },
        { path: '../fonts/cabinet-grotesk-500.woff2', weight: '500' },
        { path: '../fonts/cabinet-grotesk-700.woff2', weight: '700' },
    ],
});
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap' });

export const metadata: Metadata = {
    title: 'Inspo',
    description: 'Personal library of web inspiration and reusable components.',
};

const themeScript = `try{var t=(document.cookie.match(/(?:^|; )theme=(dark|light)/)||[])[1];if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark');var p=localStorage.getItem('palette');if(p)document.documentElement.dataset.palette=p}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning className={`${display.variable} ${sans.variable} ${mono.variable}`}>
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
            </head>
            <body>
                <div data-field="" aria-hidden="true" />
                <header
                    data-gallery-header=""
                    data-glass=""
                    className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-x-2 px-4 py-2 tablet:px-8 tablet:py-3"
                >
                    <Link
                        href="/"
                        data-wordmark=""
                        className="inline-flex min-h-11 items-center text-lg font-semibold tracking-tight"
                    >
                        Inspo
                    </Link>
                    <nav aria-label="Main" className="order-last flex w-full items-center justify-between tablet:order-0 tablet:ml-auto tablet:w-auto tablet:gap-2">
                        <NavLink href="/components">Components</NavLink>
                        <NavLink href="/library">Library</NavLink>
                        <NavLink href="/inspiration">Inspiration</NavLink>
                        <NavLink href="/resources">Resources</NavLink>
                        <NavLink href="/ai">AI</NavLink>
                    </nav>
                    <div className="flex items-center gap-1 tablet:gap-2">
                        <SearchDialog />
                        {process.env.NODE_ENV === 'development' && <PaletteSwitcher />}
                        <ThemeToggle />
                    </div>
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
