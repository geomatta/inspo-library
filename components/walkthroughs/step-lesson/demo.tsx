'use client';

import type { CSSProperties, ReactNode } from 'react';

import { cn } from '@/styles/utils';

import scene01 from './assets/scene-01.svg';
import scene02 from './assets/scene-02.svg';
import scene03 from './assets/scene-03.svg';
import scene04 from './assets/scene-04.svg';
import scene05 from './assets/scene-05.svg';
import scene06 from './assets/scene-06.svg';
import scene07 from './assets/scene-07.svg';
import scene08 from './assets/scene-08.svg';
import scene09 from './assets/scene-09.svg';
import scene10 from './assets/scene-10.svg';
import { StepLesson, StepLessonIcon, type StepLessonStep } from './index';

/* ---------------------------------------------------------------------------
   Test data. Everything below is the sample lesson: text, illustrations, HUD
   numbers and packet routes. The StepLesson component knows none of it.
   ------------------------------------------------------------------------ */

const code = (text: string) => <code className="font-mono font-semibold">{text}</code>;
const term = (text: string) => (
    <b className="font-semibold underline decoration-accent/50 decoration-2 underline-offset-2">
        {text}
    </b>
);

const steps: StepLessonStep[] = [
    {
        id: 'hit-enter',
        title: 'Users say the shop feels slow',
        railLabel: 'Hit Enter',
        label: 'Problem',
        text: 'Before you can make something faster, you need to know where the time goes, so follow a single page load.',
        body: (
            <>
                <p>
                    Before you can make something faster, you need to know where the time goes. So
                    let&rsquo;s follow a single page load.
                </p>
                <p>
                    You type {code('shop.example')} and press Enter. About a sixth of a second later
                    the page appears. A lot happens in between.
                </p>
            </>
        ),
        keyIdea:
            'Every web request is a conversation between machines. Each step costs time, and the costs add up.',
    },
    {
        id: 'find-address',
        title: 'Find the address (DNS)',
        railLabel: 'Find address',
        label: 'Technique',
        text: 'The browser asks a DNS resolver for the numeric IP address of the domain. The answer comes back in about 20 ms.',
        body: (
            <>
                <p>
                    Networks route by numeric IP address, not by name. So the browser first asks a{' '}
                    {term('DNS')} resolver: <em>where is shop.example?</em>
                </p>
                <p>The answer &mdash; {code('203.0.113.7')} &mdash; comes back in about 20 ms.</p>
            </>
        ),
        note: {
            title: 'Good to know',
            body: 'Answers are cached for a time-to-live (TTL). For the next few minutes, repeat visits skip this step entirely.',
        },
        changes: [
            { kind: 'add', text: 'DNS resolver' },
            { kind: 'add', text: 'Lookup: 20 ms' },
        ],
    },
    {
        id: 'connect',
        title: 'Open a connection',
        railLabel: 'Connect',
        label: 'Technique',
        text: 'The browser opens a TCP connection and a TLS handshake with the server. Each needs a round trip, so connecting costs 60 ms here.',
        body: (
            <>
                <p>
                    Now the browser opens a connection to {code('203.0.113.7')}. A TCP handshake
                    agrees to talk; a TLS handshake sets up encryption. Each needs a{' '}
                    {term('round trip')} &mdash; there and back.
                </p>
                <p>
                    Here a round trip takes 30 ms, so connecting costs 60 ms before a single byte of
                    the page is requested.
                </p>
            </>
        ),
        keyIdea:
            'Round-trip time (RTT) is set by distance and the network, not by how fast your server is.',
        changes: [
            { kind: 'add', text: 'Web server' },
            { kind: 'mod', text: 'DNS answer cached' },
            { kind: 'add', text: 'Handshake: 2 round trips = 60 ms' },
        ],
    },
    {
        id: 'request',
        title: 'Send the request',
        railLabel: 'Request',
        label: 'Technique',
        text: 'Over the open connection the browser sends GET /products. The server parses it and runs the code: one more round trip plus about 10 ms of server work.',
        body: (
            <>
                <p>
                    Over the open connection the browser sends {code('GET /products')}. The server
                    parses it, checks the session and runs your code.
                </p>
                <p>That costs one more round trip plus ~10 ms of server work.</p>
            </>
        ),
        changes: [{ kind: 'add', text: 'Request: 1 round trip + 10 ms server time' }],
    },
    {
        id: 'database',
        title: 'The server asks the database',
        railLabel: 'Fetch data',
        label: 'Technique',
        text: 'The products live in a database. The server sends a query and waits for the rows to come back.',
        body: (
            <>
                <p>
                    The products don&rsquo;t live in the web server &mdash; they live in a{' '}
                    {term('database')}. The server sends a query and waits for the rows to come
                    back.
                </p>
                <p>Watch a request travel all the way in and the response all the way out.</p>
            </>
        ),
        note: {
            title: 'Good to know',
            body: 'Keeping the server stateless and the data in a database is what later lets us run many servers. (See Scaling.)',
        },
        changes: [
            { kind: 'add', text: 'Database' },
            { kind: 'add', text: 'Query: 15 ms' },
        ],
    },
    {
        id: 'response',
        title: 'The response comes home',
        railLabel: 'Response',
        label: 'Solution',
        text: 'The server turns rows into HTML and sends it back. The browser renders the page 155 ms after Enter, then requests more files.',
        body: (
            <>
                <p>
                    The server turns rows into HTML and sends it back; downloading it takes another
                    20 ms. The browser renders the page &mdash; 155 ms after you pressed Enter.
                </p>
                <p>
                    Then it notices images and stylesheets in the page and fires off more requests.
                    Reusing the open connection saves them the handshake.
                </p>
            </>
        ),
        changes: [
            { kind: 'add', text: 'Download: 20 ms' },
            { kind: 'mod', text: 'Page ready after 155 ms' },
        ],
    },
    {
        id: 'more-files',
        title: 'One page, forty more requests',
        railLabel: 'More files',
        label: 'Technique',
        text: 'The HTML references about 40 more files. HTTP/2 sends them all at once over the single connection already opened.',
        body: (
            <>
                <p>
                    The HTML is only the start. It references images, stylesheets, scripts and fonts
                    &mdash; about 40 more files &mdash; and the browser fetches them all.
                </p>
                <p>
                    With old HTTP/1.1 each connection carried one request at a time, so browsers
                    opened ~6 connections and queued the rest. HTTP/2 sends them all at once over
                    the single connection we already opened.
                </p>
            </>
        ),
        note: {
            title: 'Good to know',
            body: 'Fewer, smaller files still help: bundle scripts, compress text (gzip/brotli), use modern image formats, and lazy-load what’s below the fold.',
        },
        changes: [
            { kind: 'add', text: '40 more requests: images, CSS, JS, fonts' },
            { kind: 'mod', text: 'All multiplexed over one HTTP/2 connection' },
            { kind: 'mod', text: 'Fully loaded after 275 ms' },
        ],
    },
    {
        id: 'slow-query',
        title: 'Case: one slow query',
        railLabel: 'Slow query',
        label: 'Problem',
        text: 'A new recommendation query makes the database take 400 ms, so the page jumps from 155 ms to over half a second.',
        body: (
            <>
                <p>
                    A new &ldquo;recommended for you&rdquo; box ships. Its query sorts every product
                    by a score on each page view, and the database now takes 400 ms to answer.
                </p>
                <p>
                    Same network, same handshakes &mdash; but the page jumps from 155 ms to over
                    half a second. Watch requests wait at the database.
                </p>
            </>
        ),
        keyIdea:
            'Measure before optimising. Here the network is fine; the fix is in the database (see the Indexes lesson).',
        changes: [
            { kind: 'add', text: '“Recommended” query on every page' },
            { kind: 'mod', text: 'Database time 15 → 400 ms' },
            { kind: 'mod', text: 'Total 155 → 540 ms' },
        ],
    },
    {
        id: 'far-away',
        title: 'Case: a user in Sydney',
        railLabel: 'Far away',
        label: 'Problem',
        text: 'The same page opened in Sydney with the server in Virginia: every round trip takes about 200 ms, so connecting costs 600 ms.',
        body: (
            <>
                <p>
                    Back to the fast query. Now the same page is opened in Sydney, while the server
                    is in Virginia: every round trip takes about 200 ms instead of 30.
                </p>
                <p>
                    Two handshake round trips plus the request round trip cost 600 ms before the
                    page even downloads. Same server, same code &mdash; over 4&times; slower.
                </p>
            </>
        ),
        note: {
            title: 'Good to know',
            body: 'Cut round trips (TLS 1.3, HTTP/3, keep connections open) and move content closer to users (CDNs, regions — Module 02).',
        },
        changes: [
            { kind: 'mod', text: 'User in Sydney · 200 ms per round trip' },
            { kind: 'mod', text: 'Connect 60 → 400 ms' },
            { kind: 'mod', text: 'Total 155 → 705 ms' },
        ],
    },
    {
        id: 'recap',
        title: 'Where the time went',
        railLabel: 'Recap',
        label: 'Recap',
        text: 'Of 155 ms, about 25 ms was server and database work. The other 130 ms was messages crossing the network.',
        body: (
            <>
                <p>
                    Of 155 ms, only about 25 ms was the server and database actually working. The
                    other <b className="font-semibold">~130 ms</b> was messages crossing the
                    network.
                </p>
                <ul className="flex list-disc flex-col gap-1 pl-5">
                    <li>
                        <b className="font-semibold">DNS</b> turns names into addresses; answers are
                        cached.
                    </li>
                    <li>
                        Connections cost <b className="font-semibold">round trips</b> &mdash; reuse
                        them.
                    </li>
                    <li>
                        Server code is often the smallest slice of latency &mdash; unless a{' '}
                        <b className="font-semibold">slow query</b> sneaks in.
                    </li>
                    <li>
                        <b className="font-semibold">Distance</b> multiplies every round trip.
                    </li>
                </ul>
            </>
        ),
        note: {
            title: 'Coming up',
            variant: 'next',
            body: (
                <>
                    Next up: <b className="font-semibold">Latency &amp; Throughput</b> &mdash; what
                    happens to that 155 ms when thousands of users arrive at once.
                </>
            ),
        },
    },
];

type Hud = {
    values: readonly [string, string, string, string, string];
    level: 'good' | 'warn' | 'none';
};

const HUD_LABELS = [
    { label: 'DNS lookup', icon: 'globe' },
    { label: 'Connect', icon: 'plugs' },
    { label: 'Request + server', icon: 'hard-drives' },
    { label: 'Download', icon: 'download-simple' },
    { label: 'Total', icon: 'timer' },
] as const;

const NONE = '—';
const hud: ReadonlyArray<Hud> = [
    { values: [NONE, NONE, NONE, NONE, NONE], level: 'none' },
    { values: ['20 ms', NONE, NONE, NONE, '20 ms'], level: 'good' },
    { values: ['20 ms', '60 ms', NONE, NONE, '80 ms'], level: 'good' },
    { values: ['20 ms', '60 ms', '40 ms', NONE, '120 ms'], level: 'good' },
    { values: ['20 ms', '60 ms', '55 ms', NONE, '135 ms'], level: 'good' },
    { values: ['20 ms', '60 ms', '55 ms', '20 ms', '155 ms'], level: 'good' },
    { values: ['20 ms', '60 ms', '55 ms', '140 ms', '275 ms'], level: 'warn' },
    { values: ['20 ms', '60 ms', '440 ms', '20 ms', '540 ms'], level: 'warn' },
    { values: ['20 ms', '400 ms', '225 ms', '60 ms', '705 ms'], level: 'warn' },
    { values: ['20 ms', '60 ms', '55 ms', '20 ms', '155 ms'], level: 'good' },
];

/* The scene files are the source's own illustrations (static layers). The viewBox
   per scene matches the file, so the packet overlay lines up with it. */
const scenes = [
    {
        file: scene01,
        viewBox: '-473.72 -133.05 583.75 390',
        alt: 'A laptop labelled you, with the address https://shop.example in a bubble above it.',
    },
    {
        file: scene02,
        viewBox: '-390.75 -169.5 583.75 390',
        alt: 'The laptop asks a DNS resolver block: where is shop.example? The answer is 203.0.113.7.',
    },
    {
        file: scene03,
        viewBox: '-340.72 -162.89 583.75 390',
        alt: 'The laptop and a web server block exchange a TCP and TLS handshake. The DNS answer is cached for 5 minutes.',
    },
    {
        file: scene04,
        viewBox: '-340.72 -162.89 583.75 390',
        alt: 'The laptop sends GET /products to the web server.',
    },
    {
        file: scene05,
        viewBox: '-311.49 -227.89 778.33 520',
        alt: 'The web server sends SELECT FROM products to a database and waits for the rows.',
    },
    {
        file: scene06,
        viewBox: '-311.49 -227.89 778.33 520',
        alt: 'The server returns an HTML response of 120 KB to the laptop.',
    },
    {
        file: scene07,
        viewBox: '-311.49 -227.89 778.33 520',
        alt: 'Many HTTP/2 requests travel at once over the single connection between the laptop and the server.',
    },
    {
        file: scene08,
        viewBox: '-311.49 -227.89 778.33 520',
        alt: 'Requests queue at the database, where an ORDER BY score query takes 400 ms.',
    },
    {
        file: scene09,
        viewBox: '-511.9 -253.92 983.16 656.84',
        alt: 'A laptop far away in Sydney reaches the server in Virginia, with about 200 ms per round trip.',
    },
    {
        file: scene10,
        viewBox: '-309.91 -227.89 778.33 520',
        alt: 'Recap card: 20 ms DNS, 60 + 55 + 20 ms on the network, 15 ms in the database.',
    },
] as const;

type Route = { d: string; len: number };
const R = {
    dns: { d: 'M-107.32,53.66 L-17.58,8.79', len: 100 },
    web: {
        d: 'M-123.32,106.34 L-36.05,149.98 Q-28,154 -19.95,149.98 L94.42,92.79',
        len: 241,
    },
    db: { d: 'M184.68,47.66 L280.62,-0.31', len: 107 },
    far: {
        d: 'M-319.32,204.34 L-232.05,247.98 Q-224,252 -215.95,247.98 L94.42,92.79',
        len: 460,
    },
} satisfies Record<string, Route>;

type Flow = { route: Route; kind: 'req' | 'ping'; count: number; speed?: number };
const flows: ReadonlyArray<ReadonlyArray<Flow>> = [
    [],
    [{ route: R.dns, kind: 'req', count: 2 }],
    [{ route: R.web, kind: 'ping', count: 2 }],
    [{ route: R.web, kind: 'req', count: 2 }],
    [
        { route: R.web, kind: 'req', count: 2 },
        { route: R.db, kind: 'req', count: 2 },
    ],
    [
        { route: R.web, kind: 'req', count: 2 },
        { route: R.db, kind: 'req', count: 2 },
    ],
    [
        { route: R.web, kind: 'req', count: 5 },
        { route: R.db, kind: 'req', count: 2 },
    ],
    [
        { route: R.web, kind: 'req', count: 2 },
        { route: R.db, kind: 'req', count: 1, speed: 0.32 },
    ],
    [
        { route: R.far, kind: 'req', count: 3 },
        { route: R.db, kind: 'req', count: 2 },
    ],
    [
        { route: R.web, kind: 'req', count: 2 },
        { route: R.db, kind: 'req', count: 2 },
    ],
];

/* Packets travel on transform-like motion only (offset-distance) and opacity. */
const DEMO_CSS = `
@keyframes slc-out{0%{offset-distance:0%;opacity:1}44%{offset-distance:100%;opacity:1}48%,100%{offset-distance:100%;opacity:0}}
@keyframes slc-back{0%,50%{offset-distance:100%;opacity:0}52%{offset-distance:100%;opacity:1}94%{offset-distance:0%;opacity:1}98%,100%{offset-distance:0%;opacity:0}}
[data-slc-packet]{offset-rotate:0deg;animation-duration:var(--dur);animation-delay:var(--delay);animation-iteration-count:infinite;animation-timing-function:linear;animation-fill-mode:both}
[data-slc-packet=out]{animation-name:slc-out}
[data-slc-packet=back]{animation-name:slc-back}
[data-slc-scene]{transition:opacity 320ms var(--ease-out-soft,cubic-bezier(.22,1,.36,1))}
@media (prefers-reduced-motion:reduce){[data-slc-packet]{animation:none;offset-distance:50%;opacity:1}[data-slc-packet=back]{opacity:0}[data-slc-scene]{transition:none}}
`;

const Packet = ({ flow, index, playing }: { flow: Flow; index: number; playing: boolean }) => {
    const speed = (flow.speed ?? 1) * (flow.kind === 'ping' ? 0.85 : 1) * 155;
    const leg = flow.route.len / speed;
    const cycle = leg * 2 + 0.4;
    const delay = -(cycle / flow.count) * index;
    const ping = flow.kind === 'ping';
    const style = {
        offsetPath: `path('${flow.route.d}')`,
        '--dur': `${cycle}s`,
        '--delay': `${delay}s`,
        animationPlayState: playing ? 'running' : 'paused',
    } as CSSProperties;
    const circle = (fill: string) => (
        <circle
            r={ping ? 3.6 : 4.3}
            fill={fill}
            stroke={ping ? '#2f8a43' : '#1d1b18'}
            strokeWidth={ping ? 2.1 : 1.5}
        />
    );
    return (
        <>
            <g data-slc-packet="out" style={style}>
                {circle(ping ? '#f4fbef' : '#f3b47f')}
            </g>
            <g data-slc-packet="back" style={style}>
                {circle('#9fd28f')}
            </g>
        </>
    );
};

const LEGEND: ReadonlyArray<{ label: string; swatch: CSSProperties }> = [
    { label: 'request', swatch: { background: '#f3b47f', border: '1.4px solid #1d1b18' } },
    { label: 'response', swatch: { background: '#9fd28f', border: '1.4px solid #1d1b18' } },
    { label: 'handshake', swatch: { background: '#f4fbef', border: '2px solid #2f8a43' } },
];

const LEVEL_BORDER = {
    good: 'border-l-accent',
    warn: 'border-l-foreground',
    none: 'border-l-border',
} as const;
const LEVEL_TEXT = { good: ', good', warn: ', slow', none: '' } as const;

const Stage = ({ step, playing }: { step: number; playing: boolean }) => {
    const { viewBox } = scenes[step];
    const current = hud[step];
    return (
        <div className="flex min-h-0 flex-1 flex-col gap-3 p-3">
            <style>{DEMO_CSS}</style>
            <ul className="grid grid-cols-2 gap-2 @min-[64rem]:flex @min-[64rem]:flex-wrap @min-[64rem]:pr-56">
                {HUD_LABELS.map(({ label, icon }, i) => (
                    <li
                        key={label}
                        className={cn(
                            'flex min-w-0 flex-col gap-0.5 rounded-control border border-l-4 border-border bg-surface px-3 py-1.5 @min-[64rem]:min-w-28',
                            i === 4 ? LEVEL_BORDER[current.level] : 'border-l-border',
                        )}
                    >
                        <span className="flex items-center gap-1.5 font-mono text-sm font-semibold tracking-tight text-muted uppercase">
                            <StepLessonIcon name={icon} size={14} />
                            {label}
                        </span>
                        <span className="font-mono text-base font-semibold tabular-nums">
                            {current.values[i]}
                            {i === 4 && (
                                <span className="sr-only">{LEVEL_TEXT[current.level]}</span>
                            )}
                        </span>
                    </li>
                ))}
            </ul>

            <div
                className="relative aspect-3/2 min-h-0 w-full overflow-hidden rounded-control @min-[64rem]:aspect-auto @min-[64rem]:flex-1"
                style={{ background: 'var(--step-lesson-scene-bg, #faf3e9)' }}
            >
                {scenes.map((scene, i) => (
                    // eslint-disable-next-line @next/next/no-img-element -- static SVG scene, already vector
                    <img
                        key={scene.file.src}
                        data-slc-scene=""
                        src={scene.file.src}
                        width={scene.file.width}
                        height={scene.file.height}
                        alt={i === step ? scene.alt : ''}
                        aria-hidden={i === step ? undefined : true}
                        draggable={false}
                        className="absolute inset-0 size-full object-contain"
                        style={{ opacity: i === step ? 1 : 0 }}
                    />
                ))}
                <svg
                    key={step}
                    aria-hidden="true"
                    viewBox={viewBox}
                    preserveAspectRatio="xMidYMid meet"
                    className="pointer-events-none absolute inset-0 size-full overflow-visible"
                >
                    {flows[step].map((flow, f) =>
                        Array.from({ length: flow.count }, (_, index) => (
                            <Packet
                                key={`${f}-${index}`}
                                flow={flow}
                                index={index}
                                playing={playing}
                            />
                        )),
                    )}
                </svg>
            </div>

            <ul className="flex flex-wrap gap-4 text-sm text-muted">
                {LEGEND.map(({ label, swatch }) => (
                    <li key={label} className="flex items-center gap-1.5">
                        <i
                            aria-hidden="true"
                            className="block size-2.5 rounded-pill"
                            style={swatch}
                        />
                        {label}
                    </li>
                ))}
            </ul>
        </div>
    );
};

const renderStage = (step: number, { playing }: { playing: boolean }): ReactNode => (
    <Stage step={step} playing={playing} />
);

// `preview` is for the gallery card: no URL hash and no JSON-LD, so a card does not change the page around it.
const Demo = ({ preview = false }: { preview?: boolean }) => (
    <StepLesson
        eyebrow="01. Foundations / Lesson 1 of 3"
        title="How a Request Travels"
        description="Follow one page load hop by hop — and find out where the time really goes."
        meta={[
            { label: '10 min', icon: <StepLessonIcon name="clock" size={14} /> },
            { label: 'Beginner', icon: <StepLessonIcon name="chart-bar" size={14} /> },
        ]}
        learn={[
            { text: 'What DNS does and why it is cached', from: 1 },
            { text: 'Why a connection costs round trips', from: 2 },
            { text: 'The path: browser → server → database → back', from: 4 },
            { text: 'Where page-load time actually goes', from: 6 },
            { text: 'Cases: a slow query and a distant user', from: 8 },
        ]}
        steps={steps}
        stage={renderStage}
        stageLabel="Request diagram"
        syncHash={!preview}
        jsonLd={!preview}
    />
);

export default Demo;
