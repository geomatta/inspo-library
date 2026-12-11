/** "Menu hover | Codrops" → "Menu hover": drops a trailing site name after | – — or ·. */
export const cleanTitle = (t: string) => {
    const i = Math.max(...['|', '–', '—', '·'].map((s) => t.lastIndexOf(` ${s} `)));
    return i > 0 && t.length - i <= 44 ? t.slice(0, i).trim() : t;
};

/** The server cuts descriptions at a fixed length; end on a whole word instead of mid-word. */
export const tidy = (d: string) => (d.length >= 115 && !/[.!?…]$/.test(d) ? `${d.slice(0, d.lastIndexOf(' '))}…` : d);
