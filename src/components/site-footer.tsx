import Link from 'next/link';

const LINKS = [
    { href: '/components', label: 'Components' },
    { href: '/library', label: 'Library' },
    { href: '/inspiration', label: 'Inspiration' },
    { href: '/resources', label: 'Resources' },
    { href: '/ai', label: 'AI' },
    { href: '/design-system', label: 'Design system' },
    { href: '/animations', label: 'Animations' },
];

/**
 * Footer: a centred line, one button and the links, then an oversized wordmark that spans the
 * container, is cropped by the bottom edge and fades into the page. The wordmark is decoration
 * (aria-hidden); it rises in as it scrolls into view.
 */
export function SiteFooter() {
    return (
        <footer data-site-footer="" className="mt-16 border-t border-border">
            <div className="mx-auto flex max-w-360 flex-col items-center px-4 pt-16 text-center tablet:px-8">
                <p className="max-w-180 text-2xl font-semibold tracking-tight">Keep what inspires you.</p>
                <Link
                    href="/library"
                    style={{ backgroundImage: 'var(--gradient-brand)', color: 'var(--color-on-brand)' }}
                    className="mt-6 inline-flex min-h-11 items-center rounded-pill px-6 font-medium"
                >
                    Browse the library
                </Link>
                <nav aria-label="Footer" className="mt-10">
                    <ul className="flex flex-wrap justify-center gap-x-8">
                        {LINKS.map((l) => (
                            <li key={l.href}>
                                <Link href={l.href} data-link="" className="inline-flex min-h-11 items-center text-sm">
                                    {l.label}
                                </Link>
                            </li>
                        ))}
                        <li>
                            <a
                                href="https://github.com/geomatta/inspo-library"
                                target="_blank"
                                rel="noopener noreferrer"
                                data-link=""
                                className="inline-flex min-h-11 items-center text-sm"
                            >
                                GitHub<span className="sr-only"> (opens in a new tab)</span>
                            </a>
                        </li>
                    </ul>
                </nav>
            </div>
            <div className="mx-auto mt-4 max-w-360 px-4 tablet:px-8">
                <div data-footer-mark="" data-inview="" aria-hidden="true">
                    <svg viewBox="0 0 1431 300" focusable="false">
                        <defs>
                            {/* A soft neutral tint (lighter on dark, darker on light), gone at the bottom. */}
                            <linearGradient id="footer-fill" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0" style={{ stopColor: 'var(--color-foreground)', stopOpacity: 0.12 }} />
                                <stop offset="1" style={{ stopColor: 'var(--color-foreground)', stopOpacity: 0 }} />
                            </linearGradient>
                        </defs>
                        <text x="-15.5" y="353" fill="url(#footer-fill)">
                            Inspo
                        </text>
                    </svg>
                </div>
            </div>
        </footer>
    );
}
