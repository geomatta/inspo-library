# Inspo library

A personal, public inspiration system: a library of links (articles, demos, sites, ways of thinking) and a gallery of reusable React components rebuilt from them.

- `library/`: one entry per link. Start at `library/index.md`.
- `components/`: copy-paste components (React, TypeScript, Tailwind), grouped by category.
- `src/`: the gallery site (Next.js App Router) that lists the components.

See [docs/PLAN.md](docs/PLAN.md) for the full plan.

## Run the gallery

Requires Node 24 and pnpm.

```bash
pnpm install
pnpm dev
```

| Script | What it does |
|---|---|
| `dev` / `build` / `start` | Next.js. A registry of `components/**/meta.ts` is generated first. |
| `lint` / `format` | ESLint (with Tailwind token rules) and Prettier |
| `typecheck` | `next typegen && tsc --noEmit` |
| `debug-tailwind` | Writes the generated Tailwind CSS to `.tailwind-debug.css` |

## Commands (inspo skill)

The `inspo` skill from [geostudio](https://github.com/geomatta/geostudio) works on this library.

| Command | What it does |
|---|---|
| `add <url>` | Explore a link, tag it, write the entry, suggest a component |
| `build <entry>` | Build a component from an entry and verify it against the source |
| `find <need>` | Suggest matching entries and components for a task |
| `use <component>` | Copy a component into your project and adapt it |
| `patterns` | Summarise patterns across the library |
| `help` | List commands with one example each |

## Adding a component

Each component lives in `components/<category>/<name>/` with `index.tsx`, `demo.tsx`, `meta.ts` (use `defineMeta` from `@/lib/meta`), `README.md`, `AI.md`, `PROMPT.md` and `reference/`. Rules are in [CLAUDE.md](CLAUDE.md).

## License

MIT. Components credit their source and note its license in their README.
