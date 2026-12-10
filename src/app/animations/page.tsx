import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import {
    BookmarkDemo,
    DrawerDemo,
    PressDemo,
    StampDemo,
    SwitchDemo,
} from '@/components/animation-click-demos';

export const metadata: Metadata = {
    title: 'Animations · Inspo',
    description: 'Hover, click, loading and in-view motion options for the library, as live demos with the rules behind them.',
};

type Seen = { label: string; href: string; detail: string };

function Option({
    name,
    use,
    note,
    seen,
    children,
}: {
    name: string;
    use: string;
    note: string;
    seen?: Seen;
    children: ReactNode;
}) {
    return (
        <li className="overflow-hidden rounded-card border border-border bg-surface-raised">
            <div data-anim-stage="">{children}</div>
            <div className="p-4">
                <h3 className="font-display text-lg font-medium">{name}</h3>
                <p className="mt-1 text-sm">{use}</p>
                <p className="mt-2 text-xs text-muted">{note}</p>
                {seen ? (
                    <p className="mt-2 text-xs">
                        <span className="text-muted">Seen at: </span>
                        <a href={seen.href} target="_blank" rel="noreferrer" className="underline">
                            {seen.label}
                        </a>
                        <span className="text-muted"> ({seen.detail})</span>
                    </p>
                ) : null}
            </div>
        </li>
    );
}

function Group({ id, title, intro, children }: { id: string; title: string; intro: string; children: ReactNode }) {
    return (
        <section aria-labelledby={id} className="mt-12">
            <h2 id={id} className="text-xl font-semibold tracking-tight">
                {title}
            </h2>
            <p className="mt-2 max-w-prose text-sm text-muted">{intro}</p>
            <ul className="mt-5 grid gap-4 tablet:grid-cols-2 desktop:grid-cols-3">{children}</ul>
        </section>
    );
}

const link = 'inline-flex min-h-11 items-center gap-2 text-sm font-medium';

export default function AnimationsPage() {
    return (
        <>
            <h1 data-gradient-text="" className="w-fit text-2xl font-semibold tracking-tight">
                Animations
            </h1>
            <p className="mt-3 max-w-prose text-muted">
                Motion options for the library: hover, click, loading and in view. Each one is live, so hover it, tab to it, press it.
                The mood comes from the sites in{' '}
                <a href="/inspiration" className="underline">
                    Inspiration
                </a>
                : unhurried, tactile and quiet. The metaphors come from the library: books, shelves, a lamp, a catalogue card.
            </p>
            <ul className="mt-4 grid gap-2 text-sm text-muted tablet:grid-cols-2">
                <li>Only transform, opacity and clip-path move.</li>
                <li>Hover runs only on devices that hover. Keyboard focus gets the same effect.</li>
                <li>Everything under 300 ms, except one-time scroll reveals and loops.</li>
                <li>With reduced motion, loops stop and moves become instant, so every state stays readable.</li>
            </ul>

            <Group id="hover" title="Hover" intro="Seen often, so subtle and fast. Never the only way to reach something.">
                <Option name="Lamp card" use="Cards in a grid: an amber glow rises from the bottom edge." note="Opacity only, 320 ms.">
                    <a href="#hover" data-anim="lamp-card" className="block w-full rounded-card border border-border bg-surface-raised p-4 text-sm">
                        Catalogue card
                        <span className="mt-1 block text-xs text-muted">Hover or focus</span>
                    </a>
                </Option>
                <Option name="Spine lift" use="Tags, tiles and small cards: lifts like a book pulled off the shelf." note="Translate and a 1° tilt, 240 ms.">
                    <a href="#hover" data-anim="spine" className="inline-flex h-24 w-14 items-end justify-center rounded-control bg-step-reading pb-2 text-xs text-accent-foreground">
                        Vol. 1
                    </a>
                </Option>
                <Option name="Ink link" use="Text links: the underline is drawn from the left." note="Background size, 280 ms.">
                    <a href="#hover" data-anim="ink" className={link}>
                        Read the entry
                    </a>
                </Option>
                <Option name="Bookmark ribbon" use="Saved or featured cards: a ribbon slides down from the edge." note="Transform, 280 ms.">
                    <a href="#hover" data-anim="ribbon" className="block w-full rounded-card border border-border bg-surface-raised p-4 text-sm">
                        Featured entry
                    </a>
                </Option>
                <Option name="Plate reveal" use="Inspiration cards: the picture eases in, a caption opens from the bottom." note="Clip-path and transform, 320 to 520 ms."
                    seen={{
                        label: 'Codrops, menu image animation on hover',
                        href: 'https://tympanus.net/codrops/2020/07/01/creating-a-menu-image-animation-on-hover/',
                        detail: 'there the image slides in over 0.2 s and follows the mouse; ours is the quiet version',
                    }}
                >
                    <a href="#hover" data-anim="plate" className="block h-28 w-full rounded-card border border-border">
                        <span data-plate-art="" className="absolute inset-0 bg-linear-to-br from-step-reading to-step-shelving" />
                        <span data-plate-caption="" className="text-sm">
                            makemepulse.com
                        </span>
                    </a>
                </Option>
                <Option name="Arrow nudge" use="Calls to action: the arrow steps forward." note="Transform, 220 ms.">
                    <a href="#hover" data-anim="nudge" className={link}>
                        Open source
                        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                            <path d="M5 12h14m-5-5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </a>
                </Option>
            </Group>

            <Group id="click" title="Click" intro="Feedback that the page heard you. Short, and it can be interrupted.">
                <Option name="Press" use="Every button: sinks a little while pressed." note="Scale 0.97, 140 ms.">
                    <PressDemo />
                </Option>
                <Option name="Due-date stamp" use="Primary actions such as Add: the button sinks and a ring spreads." note="Transform and opacity, 520 ms.">
                    <StampDemo />
                </Option>
                <Option name="Lamp switch" use="On and off settings, such as the theme: the knob slides and the lamp lights." note="Transform, 240 ms. role=switch.">
                    <SwitchDemo />
                </Option>
                <Option name="Bookmark" use="Keep or save: the ribbon fills from the top with a small dip." note="Clip-path, 260 ms. aria-pressed.">
                    <BookmarkDemo />
                </Option>
                <Option name="Catalogue drawer" use="Show more, filters, FAQ: a drawer opens and the height follows the content." note="Grid rows and opacity, 280 ms. Moves layout, so keep it for occasional use.">
                    <DrawerDemo />
                </Option>
            </Group>

            <Group id="loading" title="Loading" intro="Shown while the librarian works. Calm loops, never a spinner that says nothing.">
                <Option name="Shelf fill" use="Adding a link, searching: books rise one after another." note="Transform and opacity, loop.">
                    <div data-anim="shelf" role="img" aria-label="Loading">
                        {[0, 1, 2, 3, 4, 5].map((i) => (
                            <i key={i} style={{ '--i': i } as React.CSSProperties} />
                        ))}
                    </div>
                </Option>
                <Option name="Leaning book" use="Short waits: one book tips over and is set upright." note="Rotate, 1.6 s loop.">
                    <div data-anim="lean" role="img" aria-label="Loading">
                        {[0, 1, 2, 3, 4].map((i) => (
                            <i key={i} />
                        ))}
                    </div>
                </Option>
                <Option name="Card skeleton" use="Lists and cards that load: a light sweep crosses the placeholders." note="Transform, 1.5 s loop.">
                    <div data-anim="skeleton" role="img" aria-label="Loading" className="w-full max-w-56">
                        <i className="w-2/3" />
                        <i />
                        <i className="w-4/5" />
                    </div>
                </Option>
                <Option name="Lamp warming" use="Starting up, thinking: the glow breathes." note="Opacity and scale, 2.2 s loop.">
                    <div data-anim="warm" role="img" aria-label="Loading" />
                </Option>
                <Option name="Stamped bar" use="Steps with a known length: a bar grows from the left." note="Scale X, loop shown for the demo.">
                    <div data-anim="progress" role="img" aria-label="Loading">
                        <i />
                    </div>
                </Option>
            </Group>

            <Group id="in-view" title="In view" intro="Plays once as a block scrolls in. Scroll-driven in CSS, so no script runs. Browsers without it show the content at once.">
                <Option name="Rise" use="Cards and sections: fade up a short way." note="Opacity and 14 px, tied to scroll.">
                    <p data-view="rise" className="text-sm">
                        A card rising into place
                    </p>
                </Option>
                <Option name="Spines" use="Grids and lists: spines rise one after another, each a little later." note="Staggered by scroll range, not by timers.">
                    <div data-view="spines" role="img" aria-label="Books on a shelf">
                        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                            <i key={i} style={{ '--i': i } as React.CSSProperties} />
                        ))}
                    </div>
                </Option>
                <Option name="Line reveal" use="Headings and quotes: each line is uncovered from the left." note="Clip-path. The text is real text in the page.">
                    <p data-view="lines" className="font-display text-lg">
                        <span style={{ '--i': 0 } as React.CSSProperties}>Every link</span>
                        <span style={{ '--i': 1 } as React.CSSProperties}>finds a shelf.</span>
                    </p>
                </Option>
                <Option name="Rule draw" use="Dividers and section breaks: the line is drawn across." note="Scale X.">
                    <div data-view="draw">
                        <i />
                    </div>
                </Option>
            </Group>

            <section aria-labelledby="how" className="mt-12">
                <h2 id="how" className="text-xl font-semibold tracking-tight">
                    How to use these
                </h2>
                <ul className="mt-3 max-w-prose list-disc space-y-1 pl-5 text-sm text-muted">
                    <li>Pick one hover and one click style for the whole site, so the library feels like one place.</li>
                    <li>Do not animate what people use all day: search results, filters, keyboard actions.</li>
                    <li>Use the lamp glow for emphasis only. One glowing thing per screen.</li>
                    <li>These are options, not applied yet. Tell me which ones to use and where.</li>
                </ul>
            </section>
        </>
    );
}
