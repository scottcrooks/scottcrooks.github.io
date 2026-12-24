# Scott Crooks — personal blog

An Astro site published to [scottcrooks.dev](https://scottcrooks.dev) using GitHub Pages.

## Develop locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open [the local site](http://127.0.0.1:4321/) once Astro starts. Posts marked `previewOnly: true` appear in local development for layout review and are excluded from the production build, sitemap, and RSS feed.

Run `npm run check` for Astro and TypeScript diagnostics, `npm run build` to generate the static site in `dist/`, and `npm run preview` to preview the build.

## Write a post

Add a Markdown (`.md`) or MDX (`.mdx`) file under `src/content/blog/`. Use the desired URL slug as the filename, and set `draft: false` when the post is ready to publish.

```yaml
---
title: My post
description: A brief summary of the post.
pubDate: 2026-12-23
draft: false
---
```

The blog archive, post pages, sitemap and RSS feed are generated automatically. Drafts are excluded from the published site.

## Publish

The GitHub Pages source must be set to **GitHub Actions** in the repository's Pages settings. Each push to `master` triggers the deployment workflow. The custom domain is configured in GitHub Pages settings.
