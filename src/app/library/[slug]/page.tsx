import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Prose } from '@/components/prose';
import { Tabs } from '@/components/tabs';
import { getEntries, getEntry, getQueuedSlugs, linkedComponentPath } from '@/lib/entries';
import { getAll } from '@/lib/registry';
import { getTaxonomy } from '@/lib/taxonomy';

/** Usable and buildable entries give something to take, so their badge is filled. */
const TAKEABLE = new Set(['usable', 'buildable']);

export const generateStaticParams = () => getEntries().map((e) => ({ slug: e.slug }));

export async function generateMetadata(props: PageProps<'/library/[slug]'>): Promise<Metadata> {
    const { slug } = await props.params;
    const entry = getEntry(slug);
    if (!entry) return {};
    return {
        title: `${entry.title} · Library · Inspo`,
        description: entry.summary.slice(0, 200),
    };
}

async function Detail({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const entry = getEntry(slug);
    if (!entry) notFound();

    const taxonomy = getTaxonomy();
    const labelOf = (value: string) => taxonomy.purpose.find((v) => v.value === value)?.label ?? value;

    // "Related" lists other entries by title or slug: link the ones that exist.
    const related = entry.sections.find((s) => s.title.toLowerCase() === 'related');
    const relatedEntries = related
        ? getEntries().filter(
              (e) =>
                  e.slug !== entry.slug &&
                  (related.body.toLowerCase().includes(e.slug) ||
                      related.body.toLowerCase().includes(e.title.toLowerCase())),
          )
        : [];

    const componentPath = linkedComponentPath(entry.slug);
    const component = componentPath ? getAll().find((c) => c.path === componentPath) : undefined;
    const queued = getQueuedSlugs().has(entry.slug);

    // Placeholder text from a fresh web add is not worth a tab.
    const sections = entry.sections.filter(
        (s) => !['related', 'linked component'].includes(s.title.toLowerCase()) && !/^pending enrichment.?$/i.test(s.body.trim()),
    );
    const tabs = sections.map((s) => ({ id: s.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'), label: s.title, content: <Prose text={s.body} /> }));

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: entry.title,
        description: entry.summary.slice(0, 300),
        about: { '@type': 'WebSite', url: entry.url },
        dateCreated: entry.added || undefined,
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replaceAll('<', '\\u003c') }}
            />
            <p className="mb-2 text-sm">
                <Link href={`/library#${entry.slug}`} data-link="" className="inline-flex min-h-11 items-center">
                    ← Library
                </Link>
            </p>

            <header data-panel="brand" data-enter="card" className="p-6">
                <h1 className="text-2xl font-semibold tracking-tight wrap-break-word">{entry.title}</h1>
                <ul className="mt-3 flex flex-wrap gap-2 text-sm">
                    {entry.purposes.map((p) => (
                        <li
                            key={p}
                            data-type-badge={TAKEABLE.has(p) ? '' : undefined}
                            className={`rounded-pill px-3 py-1 ${TAKEABLE.has(p) ? '' : 'border border-border'}`}
                        >
                            {labelOf(p)}
                        </li>
                    ))}
                    {[...entry.kinds, ...entry.fields, ...entry.topics].map((t) => (
                        <li key={t} className="rounded-pill border border-border px-3 py-1 text-muted">
                            {t}
                        </li>
                    ))}
                </ul>
                <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-1 text-sm">
                    <div>
                        <dt className="text-muted">Source</dt>
                        <dd>
                            <a
                                href={entry.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-link=""
                                className="inline-flex min-h-11 items-center break-all"
                            >
                                {entry.url.replace(/^https?:\/\//, '')}
                                <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                        </dd>
                    </div>
                    {entry.added && (
                        <div>
                            <dt className="text-muted">Added</dt>
                            <dd className="flex min-h-11 items-center">{entry.added}</dd>
                        </div>
                    )}
                    {entry.license && (
                        <div>
                            <dt className="text-muted">Licence</dt>
                            <dd className="flex min-h-11 items-center">{entry.license}</dd>
                        </div>
                    )}
                </dl>
                {entry.techTags.length > 0 && (
                    <ul className="mt-2 flex flex-wrap gap-2 text-sm" aria-label="Tech tags">
                        {entry.techTags.map((t) => (
                            <li key={t} data-chip="stack">
                                {t}
                            </li>
                        ))}
                    </ul>
                )}
            </header>

            {queued && (
                <p data-panel="" className="mt-6 p-4 text-sm">
                    This one is on the restoration list: its rebuild is part of the rebuild plan.
                </p>
            )}

            <div className="mt-6 grid gap-6">
                {tabs.length > 1 ? (
                    <section aria-label="Entry" data-panel="" data-enter="card" style={{ '--enter-delay': '120ms' } as React.CSSProperties} className="p-6 pt-3">
                        <Tabs tabs={tabs} label="Entry sections" />
                    </section>
                ) : (
                    tabs.map((t) => (
                        <section key={t.id} aria-label={t.label} data-panel="" data-enter="card" className="p-6">
                            <h2 className="mb-3 text-lg font-semibold">{t.label}</h2>
                            {t.content}
                        </section>
                    ))
                )}

                {component && (
                    <section aria-labelledby="component" data-panel="" data-inview="" className="p-6">
                        <h2 id="component" className="mb-3 text-lg font-semibold">
                            Rebuilt in this library
                        </h2>
                        <Link
                            href={`/c/${component.meta.category}/${component.path.split('/').pop()}`}
                            data-link=""
                            className="inline-flex min-h-11 items-center"
                        >
                            {component.meta.title}
                        </Link>
                    </section>
                )}
            </div>

            {relatedEntries.length > 0 && (
                <section aria-labelledby="related" className="mt-16 border-t border-border pt-10">
                    <h2 id="related" data-inview="" className="text-lg font-semibold">
                        Related
                    </h2>
                    <ul className="mt-4 grid gap-4 tablet:grid-cols-3">
                        {relatedEntries.map((e, i) => (
                            <li
                                key={e.slug}
                                data-inview=""
                                style={{ '--inview-delay': `${i * 60}ms` } as React.CSSProperties}
                            >
                                <Link
                                    href={`/library/${e.slug}`}
                                    data-card=""
                                    data-glass=""
                                    className="flex h-full min-h-11 flex-col rounded-card border border-border bg-surface-raised p-6 shadow-card"
                                >
                                    <span className="flex items-center justify-between gap-3 text-lg font-medium">
                                        <span className="wrap-break-word">{e.title}</span>
                                        <svg data-card-arrow="" aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M4 10h12M11 5l5 5-5 5" />
                                        </svg>
                                    </span>
                                    <span className="mt-3 line-clamp-3 text-muted">{e.summary}</span>
                                    <span className="mt-auto flex flex-wrap gap-2 pt-4 text-sm text-muted">
                                        {[...e.kinds, ...e.topics].slice(0, 3).map((t) => (
                                            <span key={t} className="rounded-pill border border-border px-2 py-0.5">
                                                {t}
                                            </span>
                                        ))}
                                    </span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>
            )}
        </>
    );
}

export default function Page(props: PageProps<'/library/[slug]'>) {
    return (
        <Suspense fallback={<p className="text-muted">Loading…</p>}>
            <Detail params={props.params} />
        </Suspense>
    );
}
