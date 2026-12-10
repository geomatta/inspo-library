import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import heroImage from '../../public/images/hero-library.jpg';
import { AddChat } from '@/components/add-chat';
import { getAiIndex } from '@/lib/ai';
import { getEntries } from '@/lib/entries';
import { getAll } from '@/lib/registry';
import { getTaxonomy } from '@/lib/taxonomy';

export const metadata: Metadata = {
    title: 'Inspo',
    description:
        'A library of web inspiration, reusable components and AI skills. Add a link and it is read, tagged and saved.',
};

/* Line icons for the Browse cards (24px grid, stroke follows the text colour). */
const ICONS = {
    components: (
        <>
            <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
            <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
            <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
            <path d="M17 13.5v7M13.5 17h7" />
        </>
    ),
    library: (
        <>
            <path d="M12 6.5C10.5 5.2 8 4.5 4 4.5v14c4 0 6.5.7 8 2 1.5-1.3 4-2 8-2v-14c-4 0-6.5.7-8 2Z" />
            <path d="M12 6.5v14" />
        </>
    ),
    ai: (
        <>
            <path d="M12 3.5 13.6 8.4 18.5 10 13.6 11.6 12 16.5 10.4 11.6 5.5 10 10.4 8.4Z" />
            <path d="M18 15.5 18.7 17.3 20.5 18 18.7 18.7 18 20.5 17.3 18.7 15.5 18 17.3 17.3Z" />
        </>
    ),
    inspiration: (
        <>
            <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
            <path d="M3.5 9h17M7 6.8h.01M10 6.8h.01" />
            <path d="m9 16 2.5-3 2 2.2 1.5-1.7 2 2.5" />
        </>
    ),
    resources: (
        <>
            <path d="M12 4v11M7.5 10.5 12 15l4.5-4.5" />
            <path d="M4.5 19.5h15" />
        </>
    ),
} as const;

// Entrance delays shrink as the wave goes on, so the cards read as one gesture, not a queue.
const CARD_DELAYS = ['240ms', '280ms', '315ms', '345ms', '370ms'];

export default function Home() {
    const entries = getEntries();
    const sections = [
        {
            href: '/components',
            icon: ICONS.components,
            title: 'Components',
            count: `${getAll().length} components`,
            text: 'Reusable, copy-paste components rebuilt from the links.',
        },
        {
            href: '/library',
            icon: ICONS.library,
            title: 'Library',
            count: `${entries.length} links`,
            text: 'Saved links, each with what it is and the technique behind it.',
        },
        {
            href: '/ai',
            icon: ICONS.ai,
            title: 'AI',
            count: `${getAiIndex().items.length} skills and MCP servers`,
            text: 'Agent skills and MCP servers, documented and filterable.',
        },
        {
            href: '/inspiration',
            icon: ICONS.inspiration,
            title: 'Inspiration',
            count: `${entries.filter((e) => e.kinds.includes('inspiration')).length} sites`,
            text: 'Websites to study, by industry and style.',
        },
        {
            href: '/resources',
            icon: ICONS.resources,
            title: 'Resources',
            count: `${entries.filter((e) => e.kinds.includes('resource')).length} resources`,
            text: 'Fonts, images, icons and more to download and use.',
        },
    ];
    return (
        <>
            <section
                data-hero=""
                className="relative isolate -mt-8 flex flex-col items-center px-0 pt-20 pb-28 text-center tablet:pt-32 tablet:pb-40"
            >
                <div data-hero-media="" aria-hidden="true">
                    <Image src={heroImage} alt="" fill priority sizes="100vw" placeholder="blur" quality={80} className="object-cover" />
                    <div data-hero-blur="" />
                </div>
                <p data-hero-eyebrow="" data-enter="eyebrow" className="text-sm font-medium uppercase">
                    Inspo library
                </p>
                <h1 data-gradient-text="" data-enter="title" className="mt-3 w-fit text-2xl font-semibold tracking-tight">
                    Add a link
                </h1>
                <p data-hero-intro="" data-enter="intro" className="mt-3 max-w-180">
                    Paste a link. It is read, tagged and added to the library. You answer a few
                    questions when it is unclear.
                </p>
                <div data-enter="chat" className="w-full">
                    <AddChat taxonomy={getTaxonomy()} />
                </div>
            </section>

            <h2 data-enter="eyebrow" className="mt-4 text-lg font-semibold">
                Browse
            </h2>
            <ul className="mt-4 grid gap-4 tablet:grid-cols-3 desktop:grid-cols-5">
                {sections.map((s, i) => (
                    <li key={s.href} data-enter="card" style={{ '--enter-delay': CARD_DELAYS[i] } as React.CSSProperties}>
                        <Link
                            href={s.href}
                            data-card=""
                            data-glass=""
                            className="flex h-full min-h-11 flex-col rounded-card border border-border bg-surface-raised p-6 shadow-card"
                        >
                            <span data-card-icon="" aria-hidden="true" className="mb-5 inline-flex size-11 items-center justify-center rounded-control">
                                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                    {s.icon}
                                </svg>
                            </span>
                            <span className="flex items-center justify-between gap-3 text-lg font-medium">
                                {s.title}
                            </span>
                            <span className="mt-1 block text-sm text-muted">{s.count}</span>
                            <span className="mt-3 block text-muted">{s.text}</span>
                            <span data-card-cta="" className="mt-auto pt-5">
                                View all
                                <svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M4 10h12M11 5l5 5-5 5" />
                                </svg>
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>
        </>
    );
}
