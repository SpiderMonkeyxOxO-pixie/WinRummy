# WinRummyIndia.com

Independent, static informational website covering the Win Rummy name, app access,
APK details, listed games, privacy information and safety checks for users in India.

Built with **Astro** (static output) and **strict TypeScript**. No CMS, no database,
no backend, no server adapter, no React/Vue/Svelte/Angular.

---

## Stack

- Astro (`output: "static"`, `trailingSlash: "always"`, `build.format: "directory"`)
- TypeScript, `astro/tsconfigs/strictest`
- Astro Content Collections (Markdown) for `updates` and `articles`
- Plain CSS with scoped component styles and design tokens
- `astro:assets` for local image optimization
- `@astrojs/sitemap`
- ESLint + Prettier
- Vitest for unit tests
- Playwright for end-to-end tests

## Getting started

```bash
npm install
npm run dev
```

Dev server runs at `http://localhost:4321`.

## Scripts

| Script             | Purpose                                             |
| ------------------ | --------------------------------------------------- |
| `npm run dev`      | Local dev server                                    |
| `npm run build`    | `astro check` then `astro build` → `dist/`          |
| `npm run preview`  | Preview the production build locally                |
| `npm run check`    | Type-check only                                     |
| `npm run lint`     | ESLint                                              |
| `npm run format`   | Prettier (write mode)                               |
| `npm run test`     | Vitest unit tests                                   |
| `npm run test:e2e` | Playwright end-to-end tests (builds+previews first) |

## Project structure

See `src/` for the full tree: `components/`, `config/`, `content/`, `data/`,
`layouts/`, `lib/`, `pages/`, `scripts/`, `styles/`, `types/`. Path aliases
(`@components/*`, `@config/*`, `@data/*`, `@layouts/*`, `@lib/*`, `@styles/*`,
`@types/*`) are defined in `tsconfig.json`.

## The APK URL is hardcoded, not fetched

The external APK link lives in `src/config/apk.ts` as a plain TypeScript constant
(`APK_CONFIG`). It is:

- Stored directly in the source repository
- Compiled into static HTML at build time
- Never read from `import.meta.env`, `process.env`, a CMS, a database or an API

`src/lib/validation.ts` (`validateApkConfig`) runs at build/render time and throws if
the URL is missing, still contains a `REPLACE_WITH` placeholder, isn't HTTPS, is
missing a host, has an invalid `lastChecked` date, or if `isAffiliate` conflicts with
`linkType`.

### ⚠️ Pre-launch action required

`src/config/apk.ts` currently ships with a **development placeholder**
(`https://example.com/downloads/win-rummy-latest.apk`). It passes validation so local
builds succeed, but it is not a real APK source. Before deploying to production:

1. Replace `url` and `host` in `src/config/apk.ts` with the real, independently
   checked external APK source.
2. Update `lastChecked` to the date you verified it.
3. Update `src/data/appFacts.ts`, `src/data/sources.ts` and the identity tables on the
   homepage / `/win-rummy-apk/` with any facts you can now independently confirm.
4. Update the placeholder contact email in `src/pages/contact/index.astro`.

## Content collections

`src/content/updates/*.md` and `src/content/articles/*.md` are validated against the
Zod schema in `src/content/config.ts` (title, description, slug, publishedAt,
updatedAt, author, reviewer, primaryKeyword, secondaryKeywords, sources, draft,
noindex, featuredImage, verificationStatus). Entries with `draft: true` are excluded
from all collection queries and never appear in the production build.

## Testing

```bash
npm run test        # unit tests: validation, canonical URLs, dates, JSON-LD, navigation
npm run build        # type-check + static build
npm run test:e2e     # Playwright: homepage, APK page, mobile menu, canonical tags,
                      # single H1, disclosure visibility, no horizontal overflow at
                      # 360px, no broken internal links, and a check that
                      # REPLACE_WITH_REAL_APK_URL never reaches the built output
```

## Deployment

Build output is a fully static `dist/` directory.

```bash
npm run build
```

### cPanel / Apache

1. Run `npm run build` locally or in CI.
2. Upload the **contents** of `dist/` to `public_html/` (not `src/` or
   `node_modules/`).
3. Copy `deploy/apache/.htaccess` into `public_html/.htaccess` (security headers,
   HTTPS redirect, trailing-slash enforcement, custom 404).
4. Enable HTTPS.
5. Test a few trailing-slash URLs (e.g. `/win-rummy-apk/`).
6. Submit `https://winrummyindia.com/sitemap-index.xml` to Google Search Console.

### Netlify

- Build command: `npm run build`
- Publish directory: `dist`
- `public/_headers` is copied into `dist/` automatically by Astro and is read natively
  by Netlify — no extra config needed. A reference copy also lives in
  `deploy/netlify/_headers`.

### Cloudflare Pages

- Build command: `npm run build`
- Publish directory: `dist`
- Same `_headers` mechanism as Netlify (Cloudflare Pages reads `dist/_headers`
  natively). Reference copy in `deploy/cloudflare-pages/_headers`.
- No server adapter — static output only.

### Nginx

Serve `dist/` directly as static files, redirect HTTP → HTTPS, and set the security
headers listed in `deploy/apache/.htaccess` via `add_header` directives in your
`server` block. Enable long `Cache-Control` on hashed `/assets/*` output.

## Launch checklist

- [ ] Real APK URL and host set in `src/config/apk.ts` (see pre-launch note above)
- [ ] `npm run build` passes with no type errors
- [ ] `npm run test` passes
- [ ] `npm run test:e2e` passes against a production preview
- [ ] Real contact email set in `src/pages/contact/index.astro`
- [ ] `SITE_CONFIG.lastReviewed` and all page-level "last reviewed" dates reflect an
      actual review pass
- [ ] `src/data/appFacts.ts`, `src/data/sources.ts` updated with any newly verified
      facts; unresolved facts still read "Not independently verified"
- [ ] `public/og-default.jpg`, `public/favicon-32.png`, `public/apple-touch-icon.png`
      replaced with final brand assets if the generated placeholders are not final
- [ ] Security headers deployed via `.htaccess` / `_headers` on the chosen host
- [ ] HTTPS enforced and trailing-slash URLs verified
- [ ] Sitemap submitted to Google Search Console
- [ ] robots.txt reachable at `/robots.txt` and sitemap URL confirmed live
- [ ] No `REPLACE_WITH` or placeholder domains remain in the deployed HTML
