'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Suspense } from 'react';

const base = 'inline-flex min-h-11 items-center px-2 text-sm tablet:px-3';

type Props = { href: string; children: React.ReactNode };

function Current({ href, children }: Props) {
    const pathname = usePathname();
    const current =
        href === '/components'
            ? pathname.startsWith('/components') || pathname.startsWith('/c/')
            : pathname.startsWith(href);
    return (
        <Link
            href={href}
            data-nav-link=""
            aria-current={current ? 'page' : undefined}
            className={base}
        >
            {children}
        </Link>
    );
}

export function NavLink({ href, children }: Props) {
    return (
        <Suspense
            fallback={
                <Link href={href} data-nav-link="" className={base}>
                    {children}
                </Link>
            }
        >
            <Current href={href}>{children}</Current>
        </Suspense>
    );
}
