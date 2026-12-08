/**
 * GitHub REST access for the Add page. Token: env GITHUB_ADD_TOKEN, a fine-grained token for this
 * repo only (Contents and Pull requests, read and write). The token never leaves this file.
 * Errors carry only a short code ("github_422"), never a URL, a token or a response body.
 */

const REPO = 'geomatta/inspo-library';
// Library content lands on `content`; a workflow promotes it into develop and main (docs/PLAN.md).
const BASE = 'content';
const API = 'https://api.github.com';

const call = async (path: string, init: RequestInit = {}) => {
    const token = process.env.GITHUB_ADD_TOKEN;
    if (!token) throw new Error('github_token_missing');
    const res = await fetch(`${API}${path}`, {
        ...init,
        cache: 'no-store',
        headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/vnd.github+json',
            'X-GitHub-Api-Version': '2022-11-28',
            'Content-Type': 'application/json',
            ...init.headers,
        },
    });
    if (!res.ok) throw new Error(`github_${res.status}`);
    return res.json() as Promise<Record<string, unknown>>;
};

const b64 = (s: string) => Buffer.from(s, 'utf8').toString('base64');

/** Text and blob sha of a file on a branch, or null when it does not exist. */
const readFile = async (path: string, ref: string) => {
    try {
        const f = (await call(`/repos/${REPO}/contents/${path}?ref=${ref}`)) as { content: string; sha: string };
        return { text: Buffer.from(f.content, 'base64').toString('utf8'), sha: f.sha };
    } catch (e) {
        if (e instanceof Error && e.message === 'github_404') return null;
        throw e;
    }
};

/** Text of library/index.md on the base branch. */
export const readIndex = async () => {
    const f = await readFile('library/index.md', BASE);
    if (!f) throw new Error('github_index_missing');
    return f;
};

const QUEUE_HEADER =
    '# Build queue\n\nLinks tagged Rebuild, waiting to be built as components. Say "build queue" to plan them.\n' +
    'Format: title | source | entry | added date | via\n\n';

const withNewline =(s: string) => (s === '' || s.endsWith('\n') ? s : `${s}\n`);

/** True when a branch with this name exists (an earlier add of the same link is still open). */
export const branchExists = async (name: string) => {
    try {
        await call(`/repos/${REPO}/git/ref/heads/${name}`);
        return true;
    } catch (e) {
        if (e instanceof Error && e.message === 'github_404') return false;
        throw e;
    }
};

/**
 * Creates web/<slug>, commits the entry, the index line and (for Rebuild picks) the build-queue
 * line, opens a PR to `content` and turns on auto-merge.
 */
export const openEntryPr = async (o: {
    slug: string;
    title: string;
    entryMarkdown: string;
    indexText: string;
    indexSha: string;
    indexLine: string;
    queueLine?: string;
}) => {
    const branch = `web/${o.slug}`;
    const base = (await call(`/repos/${REPO}/git/ref/heads/${BASE}`)) as { object: { sha: string } };
    await call(`/repos/${REPO}/git/refs`, {
        method: 'POST',
        body: JSON.stringify({ ref: `refs/heads/${branch}`, sha: base.object.sha }),
    });
    await call(`/repos/${REPO}/contents/library/entries/${o.slug}.md`, {
        method: 'PUT',
        body: JSON.stringify({
            message: `feat: add ${o.title} from the website`,
            content: b64(o.entryMarkdown),
            branch,
        }),
    });
    await call(`/repos/${REPO}/contents/library/index.md`, {
        method: 'PUT',
        body: JSON.stringify({
            message: `feat: index line for ${o.title}`,
            content: b64(`${withNewline(o.indexText)}${o.indexLine}\n`),
            sha: o.indexSha,
            branch,
        }),
    });
    if (o.queueLine) {
        const queue = await readFile('library/build-queue.md', BASE);
        await call(`/repos/${REPO}/contents/library/build-queue.md`, {
            method: 'PUT',
            body: JSON.stringify({
                message: `chore: queue ${o.title} for a rebuild`,
                content: b64(`${withNewline(queue?.text ?? QUEUE_HEADER)}${o.queueLine}\n`),
                ...(queue ? { sha: queue.sha } : {}),
                branch,
            }),
        });
    }
    const pr = (await call(`/repos/${REPO}/pulls`, {
        method: 'POST',
        body: JSON.stringify({
            title: `feat: add ${o.title} from the website`,
            head: branch,
            base: BASE,
            body:
                'Added from the website Add page. The entry is flagged `Status: needs-enrichment`: the local intake ' +
                'run writes the full sections later.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)',
        }),
    })) as { html_url: string; node_id: string; number: number };

    // Auto-merge when the required checks pass. Not fatal when the repo does not allow it yet.
    let autoMerge = false;
    try {
        await call('/graphql', {
            method: 'POST',
            body: JSON.stringify({
                query: 'mutation($id:ID!){enablePullRequestAutoMerge(input:{pullRequestId:$id,mergeMethod:SQUASH}){clientMutationId}}',
                variables: { id: pr.node_id },
            }),
        }).then((r) => {
            autoMerge = !('errors' in r);
        });
    } catch {
        autoMerge = false;
    }
    return { prUrl: pr.html_url, pr: pr.number, autoMerge };
};

/** State of a web-add PR. Only web/* branches are answered, so this cannot probe other PRs. */
export const webPrState = async (pr: number) => {
    const p = (await call(`/repos/${REPO}/pulls/${pr}`)) as {
        state: 'open' | 'closed';
        merged: boolean;
        html_url: string;
        head: { ref: string };
    };
    if (!p.head.ref.startsWith('web/')) return null;
    return { open: p.state === 'open', merged: p.merged, url: p.html_url };
};

/** True when a file exists on the base branch. */
export const fileExists = async (path: string) => {
    try {
        await call(`/repos/${REPO}/contents/${path}?ref=${BASE}`);
        return true;
    } catch (e) {
        if (e instanceof Error && e.message === 'github_404') return false;
        throw e;
    }
};
