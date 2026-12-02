import type { Metadata } from 'next';
import Link from 'next/link';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { ThemeToggle } from '@/components/theme-toggle';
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
                <header className="flex items-center justify-between border-b border-border px-4 py-3 tablet:px-8">
                    <Link href="/" className="text-lg font-semibold tracking-tight">
                        Inspo
                    </Link>
                    <ThemeToggle />
                </header>
                <main className="mx-auto max-w-360 px-4 py-8 tablet:px-8">{children}</main>
                <Analytics />
                <SpeedInsights />
            </body>
        </html>
    );
}
