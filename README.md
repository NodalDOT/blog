# NodalDOT Blog

This is my personal website and portfolio blog. It has both English and Russian content, a small custom design system, and a few interactive sections that I built by hand instead of dropping in a ready-made template.

## Links

- Site: `https://nodaldot.space/`
- Repository: `https://github.com/NodalDOT/blog`

## What this project includes

- localized pages and blog posts
- MDX-based content
- post search and newest-first publication order
- custom page transitions
- interactive sections built with `GSAP`
- centralized SEO metadata

## Stack

Current main dependencies:

- `next@16.4.6`
- `react@19.3.1`
- `react-dom@19.3.1`
- `typescript@6.0.3`
- `next-intl@4.15.1`
- `@next/mdx@16.4.6`
- `sass@1.108.2`
- `gsap@3.15.1`
- `@gsap/react@2.1.2`
- `swiper@14.4.0`
- `remark-gfm@4.0.1`
- `prismjs@1.30.0`

Development tools:

- `eslint@9.39.5`
- `prettier@3.10.1`
- `stylelint@17.16.0`
- `jest@30.5.2`

## Run locally

Use Node.js 24 and the pnpm version specified in `package.json`.

```bash
git clone https://github.com/NodalDOT/blog.git
cd blog
pnpm install
pnpm dev
```

Then open `http://localhost:3000`.

## Scripts

```bash
pnpm dev
pnpm build
pnpm start
pnpm check       # TypeScript, ESLint, Stylelint, Prettier and Jest
pnpm format      # Write formatting changes
pnpm lint
pnpm type-check
pnpm test
```

## Project structure

```text
src/
  app/       app router, layouts, metadata, providers
    _components/  components owned by a route or layout
    _sections/    page sections local to a route
  components/     reusable UI primitives
  modules/        domain code shared across routes, including post data and cards
  mdx/            MDX rendering and syntax highlighting
  hooks/     reusable React hooks
  lib/       shared functions and libraries
  config/    app configuration
  i18n/      internationalization
  styles/    global styles
content/
  posts/     localized MDX posts
public/
  assets/    icons, images, and static files
```

Keep components, hooks, and styles next to their consumers. Move them to a common parent when multiple routes need them.

## Notes

- Content lives in `content/posts/{locale}`. Use the same numeric filename for translations of one article. Set a unique lowercase kebab-case `slug` in each locale’s YAML frontmatter. Start each MDX file with YAML frontmatter between `---` lines. See `content/posts/en/1.mdx` for an example. Quote dates as `"YYYY-MM-DD"`. The article, listing, RSS and sitemap share the same Zod validation. Only article pages load the MDX body. Rebuild after editing posts.
- Main SEO logic is defined in `src/app/[locale]/metadata.ts`.
- Routing and locale handling are built around `next-intl`.
- Most animations and interactive pieces were implemented manually for this project.
