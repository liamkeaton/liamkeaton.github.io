# liamkeaton.com

Personal site, built with [Astro](https://astro.build) and deployed to GitHub Pages by GitHub Actions.

## Local development

Requires Node 22.23+.

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs to dist/
npm run preview   # serve the production build
```

## Writing a post

Add a Markdown file to `src/content/posts/` named `YYYY-MM-DD-slug.md`:

```md
---
title: My new post
date: 2026-12-01
tags: tech            # tech | travel | health (see src/site.ts)
excerpt: One or two sentences shown in lists, the RSS feed and link previews.
draft: true           # optional – drafts show in `npm run dev` only
---
```

It is published at `/writing/slug/`.

## Deploying

Pushing to `master` runs `.github/workflows/deploy.yml`, which builds the site and
publishes it. In the repository's **Settings → Pages**, "Source" must be set to
**GitHub Actions**. The custom domain comes from `public/CNAME`.

## Where things live

| Path | What |
| --- | --- |
| `src/site.ts` | Name, description, social links, CV path, topics |
| `src/layouts/Base.astro` | `<head>` / SEO tags, header, footer |
| `src/styles/global.css` | Design tokens (colours, type scale), light/dark mode |
| `src/pages/` | Home, writing index, topic pages, posts, RSS (`/feed.xml`), 404 |
| `public/` | Files copied as-is: CV PDF, favicon, social preview image, CNAME |
