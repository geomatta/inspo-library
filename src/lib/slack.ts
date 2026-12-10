import { createHmac, timingSafeEqual } from 'node:crypto';
import type { Taxonomy, TaxonomyValue } from '@/lib/taxonomy';

/*
 * Slack helpers for the "Add to library" button and modal.
 * Env: SLACK_SIGNING_SECRET (checks every request), SLACK_BOT_TOKEN (posts as the Inspo bot),
 * SLACK_CHANNEL_ID (optional: only this channel gets the button).
 * Nothing here logs a token, a secret or a link.
 */

/** True when the request really comes from Slack: HMAC of "v0:<timestamp>:<body>", at most 5 minutes old. */
export const verifySlack = (raw: string, headers: Headers) => {
    const secret = process.env.SLACK_SIGNING_SECRET;
    const ts = headers.get('x-slack-request-timestamp') ?? '';
    const sig = headers.get('x-slack-signature') ?? '';
    if (!secret || !ts || !sig) return false;
    if (Math.abs(Date.now() / 1000 - Number(ts)) > 300) return false;
    const mine = `v0=${createHmac('sha256', secret).update(`v0:${ts}:${raw}`).digest('hex')}`;
    const a = Buffer.from(mine);
    const b = Buffer.from(sig);
    return a.length === b.length && timingSafeEqual(a, b);
};

export const slackApi = async (method: string, body: Record<string, unknown>) => {
    const token = process.env.SLACK_BOT_TOKEN;
    if (!token) throw new Error('slack_token_missing');
    const res = await fetch(`https://slack.com/api/${method}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify(body),
        cache: 'no-store',
    });
    const json = (await res.json()) as { ok: boolean; error?: string; view?: { id: string; hash: string } };
    if (!json.ok) throw new Error(`slack_${json.error ?? 'error'}`);
    return json;
};

/** First web link in a message. Slack wraps links as <https://x.com|label> or <https://x.com>. */
export const firstLink = (text: string) => text.match(/<(https:\/\/[^>|\s]+)(?:\|[^>]*)?>/)?.[1];

/** The public address of the site, for links in replies. */
export const siteUrl = () => `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL ?? 'inspo-library.vercel.app'}`;

/*
 * Replies that posters see. They never mention GitHub, pull requests or how the library is kept:
 * only the bot's friendly line and the site link.
 */
export const addedReply = (slug: string, title?: string) =>
    `:books: Checked in at the front desk! Our librarian is cataloguing ${title ? `"${title}"` : 'it'} and finding it a shelf. It will be on the shelf here in a few minutes: ${siteUrl()}/library/${slug}`;

export const duplicateReply = (slug?: string) => `:book: Already on the shelf${slug ? `: ${siteUrl()}/library/${slug}` : '.'}`;

/** The "Add to library" button, posted in the thread of the message that held the link. */
export const buttonBlocks = (url: string, channel: string, ts: string) => [
    {
        type: 'section',
        text: { type: 'mrkdwn', text: ':books: Shelve this link in the Inspo library? Pick what it is and the librarian does the rest.' },
        accessory: {
            type: 'button',
            action_id: 'open_add',
            style: 'primary',
            text: { type: 'plain_text', text: 'Add to library' },
            value: JSON.stringify({ url, channel, ts }),
        },
    },
];

type Meta = { url: string; channel: string; ts: string; title?: string; note?: string };

const opt = (v: TaxonomyValue) => ({
    text: { type: 'plain_text', text: v.label.slice(0, 75) },
    value: v.value,
    description: v.meaning ? { type: 'plain_text', text: v.meaning.slice(0, 75) } : undefined,
});

const multi = (id: string, label: string, values: TaxonomyValue[], optional = true) => ({
    type: 'input',
    block_id: id,
    optional,
    label: { type: 'plain_text', text: label },
    element: {
        type: 'multi_static_select',
        action_id: id,
        placeholder: { type: 'plain_text', text: 'Pick one or more' },
        options: values.map(opt),
    },
});

const text = (id: string, label: string, hint: string, optional = true, initial = '') => ({
    type: 'input',
    block_id: id,
    optional,
    label: { type: 'plain_text', text: label },
    hint: { type: 'plain_text', text: hint },
    element: { type: 'plain_text_input', action_id: id, max_length: 160, ...(initial ? { initial_value: initial.slice(0, 160) } : {}) },
});

/** The modal. The questions after Type depend on the Type picked, so Slack asks for them in steps. */
export const addModal = (meta: Meta, tax: Taxonomy, kind = '') => {
    const blocks: Record<string, unknown>[] = [
        {
            type: 'section',
            text: { type: 'mrkdwn', text: `*Link:* ${meta.url}` },
        },
        {
            type: 'input',
            block_id: 'kind',
            dispatch_action: true,
            label: { type: 'plain_text', text: 'Type' },
            element: {
                type: 'static_select',
                action_id: 'kind',
                placeholder: { type: 'plain_text', text: 'What is this link?' },
                options: tax.kind.map(opt),
                ...(kind ? { initial_option: opt(tax.kind.find((k) => k.value === kind)!) } : {}),
            },
        },
    ];
    if (kind === 'inspiration') {
        blocks.push(multi('industry', 'Industry', tax.industry), multi('style', 'Style', tax.style));
    } else if (kind === 'resource') {
        blocks.push(
            multi('resource', 'What you get', tax.resource, false),
            text('license', 'Licence', 'For example: free for commercial use, OFL, CC0. Leave empty if not stated.'),
        );
    } else if (kind) {
        blocks.push(
            multi('field', 'Category', tax.field),
            multi('topic', 'Tags', tax.topic),
            text('own', 'Your own tags', 'Comma separated, for example: hero, gsap. Letters, numbers and - . + only.'),
        );
        blocks.push(multi('purpose', 'I want to', tax.purpose));
    }
    if (kind) {
        blocks.push(
            text('title', 'Title', 'Filled from the page. Change it if you like.', true, meta.title),
            text('note', 'Note', 'One line about what it is. Filled from the page when it can be read.', true, meta.note),
        );
    }
    return {
        type: 'modal',
        callback_id: 'add_link',
        private_metadata: JSON.stringify(meta),
        title: { type: 'plain_text', text: 'Add to library' },
        submit: { type: 'plain_text', text: 'Add' },
        close: { type: 'plain_text', text: 'Cancel' },
        blocks,
    };
};

type State = Record<string, Record<string, { value?: string; selected_option?: { value: string }; selected_options?: { value: string }[] }>>;

/** Answers of a submitted modal, in the shape of the Add chat. */
export const readAnswers = (state: State) => {
    const one = (id: string) => state[id]?.[id]?.selected_option?.value ?? '';
    const many = (id: string) => (state[id]?.[id]?.selected_options ?? []).map((o) => o.value);
    const val = (id: string) => (state[id]?.[id]?.value ?? '').trim();
    const kind = one('kind');
    const own = val('own')
        .split(',')
        .map((s) => s.trim().toLowerCase().replace(/[^\w.+-]+/g, '-').split('-').filter(Boolean).join('-'))
        .filter(Boolean);
    const topic = [...many('topic'), ...many('industry'), ...many('style'), ...many('resource')];
    const license = val('license');
    const note = [val('note'), license && `Licence: ${license}`].filter(Boolean).join(' ');
    return {
        title: val('title'),
        note,
        picks: { kind: [kind], field: many('field'), purpose: many('purpose'), topic },
        extra: { kind: [], field: [], purpose: [], topic: own },
    };
};
