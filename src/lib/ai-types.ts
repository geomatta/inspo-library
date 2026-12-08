// Types and helpers with no Node imports, safe for client components.
export type AiItem = {
    kind: 'skill' | 'mcp';
    slug: string;
    name: string;
    partOf: string;
    transport: string;
    source: string;
    author: string;
    license: string;
    added: string;
    install: string;
    providedBy: string;
    invocation: string;
    areaTags: string[];
    stack: string[];
    useWhen: string;
    pairsWith: string[];
    whatItIs: string;
    whatItDoes: string;
    installNotes: string;
    notes: string;
};

export type AiArticle = {
    slug: string;
    title: string;
    url: string;
    added: string;
    kinds: string[];
    fields: string[];
    purposes: string[];
    topics: string[];
    techTags: string[];
    summary: string;
};

export type AiIndex = { items: AiItem[]; articles: AiArticle[] };

/** Path segment for a kind: skill -> skills, mcp -> mcps. */
export const kindPath = (kind: AiItem['kind']) => `${kind}s`;
