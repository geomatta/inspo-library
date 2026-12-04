export type ComponentMeta = {
    title: string;
    category: string;
    subCategory?: string;
    tags: string[];
    /** Features this component implements, for gallery filters. */
    features: string[];
    /** Design tokens the component uses. */
    tokens: string[];
    sourceUrl: string;
    /** Slug of the library entry in library/entries. */
    entry: string;
    /** Extra npm dependencies beyond the allowed base set. */
    dependencies: string[];
    /** Files in the instance's assets folder (fonts, images, SVGs), relative to the component folder. */
    assets?: string[];
};

export const defineMeta = (meta: ComponentMeta) => meta;
