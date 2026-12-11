import type { Taxonomy } from './taxonomy';

export type Picks = { kind: string[]; field: string[]; purpose: string[]; topic: string[] };

type Input = { host: string; path: string; title: string; text: string; ogType: string };

const has = (s: string, words: string[]) => words.some((w) => s.includes(w));

/** The words that decide each value, checked against title, description and headings. */
const TOPICS: [string, string[]][] = [
    ['motion', ['animat', 'motion', 'transition', 'easing', 'gsap', 'spring']],
    ['layout', ['grid', 'flexbox', 'layout', 'spacing', 'responsive layout']],
    ['typography', ['font', 'typograph', 'typeface', 'lettering']],
    ['navigation', ['menu', 'navigation', 'stepper', 'breadcrumb', 'tabs']],
    ['scroll', ['scroll', 'parallax', 'sticky']],
    ['3D', ['3d', 'webgl', 'three.js', 'shader', 'webgpu']],
    ['interaction', ['interact', 'gesture', 'drag', 'hover', 'cursor', 'input', 'click']],
    ['a11y', ['accessib', 'aria', 'wcag', 'screen reader']],
    ['performance', ['performance', 'fps', 'lazy load', 'core web vitals', 'speed']],
    ['mobile', ['mobile', 'touch', 'ios', 'android', 'swipe']],
    ['design-systems', ['design system', 'design token', 'component library', 'tokens']],
    ['ai-workflows', ['agent', 'claude', 'llm', 'mcp', 'prompt', 'copilot', 'cursor ai']],
];

const FIELDS: [string, string[]][] = [
    ['ai', ['ai ', ' ai', 'agent', 'llm', 'claude', 'gpt', 'prompt', 'mcp', 'machine learning']],
    ['tech', ['javascript', 'typescript', 'react', 'css', 'api', 'framework', 'compiler', 'github', 'developer', 'code', 'html']],
    ['design', ['design', 'ux', 'ui ', 'typograph', 'colour', 'color', 'illustration', 'portfolio', 'brand']],
    ['content', ['seo', 'copywriting', 'content strategy', 'writing', 'editorial']],
];

const first = (map: [string, string[]][], s: string, max: number, allowed: Set<string>) =>
    map
        .filter(([v, words]) => allowed.has(v) && has(s, words))
        .slice(0, max)
        .map(([v]) => v);

/**
 * Rule-based first guess for the four tags. Values come from library/taxonomy.md only.
 * The person confirms or changes every pick in the chat.
 */
export const suggestTags = (i: Input, tax: Taxonomy): Picks => {
    const s = ` ${i.title} ${i.text} `.toLowerCase();
    const host = i.host.replace(/^www\./, '');
    const allowed = (k: keyof Taxonomy) => new Set(tax[k].map((v) => v.value));
    const kinds = allowed('kind');
    const parts = i.path.split('/').filter(Boolean);

    let kind = 'site';
    if (has(s, ['agent skill', 'skill.md', 'claude code skill', 'agent skills'])) kind = 'skill';
    else if (['codepen.io', 'jsfiddle.net', 'stackblitz.com', 'codesandbox.io'].includes(host)) kind = 'demo';
    else if (['udemy.com', 'coursera.org', 'egghead.io', 'frontendmasters.com'].includes(host)) kind = 'course';
    else if (host === 'github.com' && parts.length === 2) kind = 'library';
    else if (i.ogType === 'article' || has(host, ['medium.com', 'dev.to', 'substack.com', 'smashingmagazine.com', 'css-tricks.com']) || has(i.path, ['/blog/', '/posts/', '/article'])) kind = 'article';
    else if (has(s, ['npm install', 'pnpm add', 'npx ', 'open source library'])) kind = 'library';
    else if (has(s, ['demo', 'experiment', 'playground'])) kind = 'demo';
    if (!kinds.has(kind)) kind = 'site';

    const purpose =
        kind === 'article' || kind === 'course'
            ? 'knowledge'
            : kind === 'skill' || kind === 'library' || kind === 'tool'
              ? 'usable'
              : 'inspiration';

    const field = first(FIELDS, s, 2, allowed('field'));
    const topic = first(TOPICS, s, 2, allowed('topic'));
    return {
        kind: [kind],
        field: field.length > 0 ? field : allowed('field').has('design') ? ['design'] : [],
        purpose: allowed('purpose').has(purpose) ? [purpose] : [],
        topic,
    };
};

/**
 * Is the link clear enough to add without asking? Strict on purpose: when unsure, the person gets the button.
 * Clear only when the page was read and either the Type came from an explicit rule and a Category or Tag matched by
 * words (not by the default), or the page is a plain site with a real description and a Tag matched.
 */
export const assessLink = (i: Input & { description: string }, tax: Taxonomy) => {
    const picks = suggestTags(i, tax);
    const s = ` ${i.title} ${i.text} `.toLowerCase();
    const matchedField = first(FIELDS, s, 2, new Set(tax.field.map((v) => v.value))).length > 0;
    const explicit = picks.kind[0] !== 'site';
    const described = i.description.trim().length >= 40;
    // A plain site is only clear when a Tag matched; a generic word like "design" is not enough for it.
    const clear = explicit ? matchedField || picks.topic.length > 0 : described && picks.topic.length > 0;
    return { picks, clear };
};
