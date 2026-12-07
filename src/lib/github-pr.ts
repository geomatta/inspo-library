/**
 * GitHub REST access for the Add page. Token: env GITHUB_ADD_TOKEN, a fine-grained token for this
 * repo only (Contents and Pull requests, read and write). The token never leaves this file.
 * Errors carry only a short code ("github_422"), never a URL, a token or a response body.
 */

const REPO = 'geomatta/inspo-library';
const BASE = 'develop';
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

/** Text of library/index.md on the base branch. */
export const readIndex = async () => {
    const f = (await call(`/repos/${REPO}/contents/library/index.md?ref=${BASE}`)) as {
        content: string;
        sha: string;
    };
    return { text: Buffer.from(f.content, 'base64').toString('utf8'), sha: f.sha };
};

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

/** Creates web/<slug>, commits the entry and the index line, opens a PR and turns on auto-merge. */
export const openEntryPr = async (o: {
    slug: string;
    title: string;
    entryMarkdown: string;
    indexText: string;
    indexSha: string;
    indexLine: string;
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
    const index = o.indexText.endsWith('\n') ? o.indexText : `${o.indexText}\n`;
    await call(`/repos/${REPO}/contents/library/index.md`, {
        method: 'PUT',
        body: JSON.stringify({
            message: `feat: index line for ${o.title}`,
            content: b64(`${index}${o.indexLine}\n`),
            sha: o.indexSha,
            branch,
        }),
    });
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
    })) as { html_url: string; node_id: string };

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
    return { prUrl: pr.html_url, autoMerge };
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
