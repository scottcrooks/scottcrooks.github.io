# scottcrooks.dev

An Astro site published to GitHub Pages. The homepage lives at `src/pages/index.astro`.

## Develop locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Use `npm run check` to check the project and `npm run build` to generate the static site in `dist/`.

## Publishing

GitHub Actions builds and deploys the site on pushes to `master`.
