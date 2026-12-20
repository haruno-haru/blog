# haruno.moe

Static technical blog built with [Astro](https://astro.build) and MDX, deployed at [https://haruno.moe](https://haruno.moe).

## Layout

- `src/content/posts/`: Markdown and MDX articles
- `src/components/icons/`: Site-wide vector icons and chrome
- `src/components/diagrams/<slug>/`: Per-article interactive visualizations
- `src/data/`: Structured site metadata (projects list)
- `src/layouts/`, `src/pages/`, `src/styles/`, `src/utils/`: Page layouts, routes, CSS, and helpers

## Development

```sh
npm ci
npm run dev
```

## Verification & Production Build

```sh
npm run check
npm run build
npm run preview
```

Outputs a static site to `dist/`, ready for Cloudflare Pages or GitHub Pages.

## License

- Site source code, layouts, styles, and interactive visualization components: MIT License (see `LICENSE`).
- Written articles (`src/content/posts/`) and original site artwork (`public/favicon.svg`, `src/components/icons/SiteEmblem.astro`): Copyright (c) 2026 Haruno Haru. All rights reserved.
