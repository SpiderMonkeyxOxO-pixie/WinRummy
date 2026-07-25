# Claude Command — Build WinRummyIndia.com with Astro and TypeScript

## Role

Act as a senior Astro developer, TypeScript engineer, technical SEO specialist, accessibility specialist, and mobile-first performance engineer.

Build a complete, production-ready website for:

- **Domain:** `https://winrummyindia.com/`
- **Brand:** Win Rummy India
- **Market:** India
- **Primary device:** Mobile
- **Site type:** Independent informational and app-verification website
- **Rendering:** Fully static HTML generated at build time
- **Framework:** Astro
- **Language:** TypeScript in strict mode
- **CMS:** None
- **Database:** None
- **Backend:** None
- **APK URL:** Hardcoded in the TypeScript source
- **Deployment:** Static hosting, cPanel, Cloudflare Pages, Netlify, or similar

Do not use WordPress.

Do not copy the design, content, source code, branding, or assets of `winrummy.com`.

---

# 1. Chosen Technology Stack

Use:

- Astro
- TypeScript with strict type checking
- Astro static output
- Astro components
- Local Markdown or MDX content only where useful
- Astro Content Collections for articles and updates
- Plain CSS or scoped Astro CSS
- Minimal client-side TypeScript
- `astro:assets` for local image optimization
- `@astrojs/sitemap` for sitemap generation
- Native HTML elements for accessibility
- JSON-LD generated through typed TypeScript objects
- ESLint and Prettier
- Vitest for utility tests where useful
- Playwright for critical end-to-end checks

Do not use:

- WordPress
- PHP
- MySQL
- React
- Vue
- Svelte
- Angular
- Next.js
- Nuxt
- jQuery
- Bootstrap
- Tailwind unless explicitly requested later
- A headless CMS
- A database
- Runtime API calls for core content
- Server-side rendering
- User accounts
- An admin dashboard
- APK URL fetched from an API or environment variable

The output must be deployable as static files.

---

# 2. Core Objective

Build `winrummyindia.com` as a clean, fast, trustworthy, India-focused information website covering:

- Win Rummy identity
- Win Rummy app information
- APK information
- APK source access
- Package and publisher checks
- Games listed by the platform
- Login and domain safety
- Privacy and permissions
- India-specific regulatory information
- Platform updates

The site must:

1. Target the primary keyword **win rummy india**.
2. Support branded app, APK, review, download, login, safety, and legal-information queries.
3. Render all important content as crawlable static HTML.
4. Keep the APK page indexable.
5. Include a visible external APK button.
6. Keep the APK URL hardcoded in the source repository.
7. Avoid automatic redirects and automatic downloads.
8. Be mobile-first from 360px upward.
9. Use reusable typed components.
10. Meet strong Core Web Vitals targets.
11. Include a clear independence disclosure.
12. Make uncertain app facts visibly unverified.
13. Include a complete technical SEO implementation.
14. Be maintainable without a CMS.

---

# 3. Brand Positioning

Use this positioning:

> WinRummyIndia.com is an independent information website covering the Win Rummy name, app access, APK details, platform identity, listed games, privacy information, and safety checks for users in India.

Show this global disclosure beneath the header:

> Independent information website — not the official Win Rummy platform.

Do not claim or imply:

- Official ownership
- Official partnership
- Guaranteed safety
- Guaranteed legality
- Guaranteed withdrawals
- Guaranteed earnings
- Guaranteed rewards
- Official APK status without direct evidence

Do not use fake:

- Download totals
- User counts
- Ratings
- Reviews
- Virus scans
- Security badges
- Scarcity notices
- Countdown timers
- Payment confirmations

---

# 4. Static Rendering Configuration

Use static output in `astro.config.ts`.

```ts
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://winrummyindia.com",
  output: "static",
  integrations: [sitemap()],
  trailingSlash: "always",
  build: {
    format: "directory",
  },
});
```

Every public page must be prerendered at build time.

Do not add a server adapter.

Do not create API endpoints for site content.

---

# 5. TypeScript Configuration

Use strict TypeScript.

Create `tsconfig.json`:

```json
{
  "extends": "astro/tsconfigs/strictest",
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@components/*": ["src/components/*"],
      "@config/*": ["src/config/*"],
      "@data/*": ["src/data/*"],
      "@layouts/*": ["src/layouts/*"],
      "@lib/*": ["src/lib/*"],
      "@styles/*": ["src/styles/*"],
      "@types/*": ["src/types/*"]
    },
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "noImplicitOverride": true
  }
}
```

Run type checks through:

```json
{
  "scripts": {
    "dev": "astro dev",
    "build": "astro check && astro build",
    "preview": "astro preview",
    "check": "astro check",
    "lint": "eslint .",
    "format": "prettier --write .",
    "test": "vitest run",
    "test:e2e": "playwright test"
  }
}
```

No `any` types unless there is a documented technical reason.

---

# 6. Required Project Structure

Create:

```text
winrummyindia/
├── astro.config.ts
├── tsconfig.json
├── package.json
├── eslint.config.js
├── prettier.config.mjs
├── playwright.config.ts
├── vitest.config.ts
├── README.md
├── public/
│   ├── favicon.svg
│   ├── favicon-32.png
│   ├── apple-touch-icon.png
│   ├── site.webmanifest
│   ├── robots.txt
│   ├── security.txt
│   ├── humans.txt
│   ├── og-default.jpg
│   └── images/
├── src/
│   ├── assets/
│   │   ├── logo.svg
│   │   └── images/
│   ├── components/
│   │   ├── ApkDownloadBox.astro
│   │   ├── AppFacts.astro
│   │   ├── Breadcrumbs.astro
│   │   ├── DisclosureBar.astro
│   │   ├── FaqList.astro
│   │   ├── Footer.astro
│   │   ├── Header.astro
│   │   ├── Hero.astro
│   │   ├── IdentityTable.astro
│   │   ├── InternalLinks.astro
│   │   ├── ReviewMeta.astro
│   │   ├── SafetyChecklist.astro
│   │   ├── SeoHead.astro
│   │   ├── SourceList.astro
│   │   ├── StatusBadge.astro
│   │   └── UpdateCard.astro
│   ├── config/
│   │   ├── apk.ts
│   │   ├── navigation.ts
│   │   └── site.ts
│   ├── content/
│   │   ├── config.ts
│   │   ├── articles/
│   │   └── updates/
│   ├── data/
│   │   ├── appFacts.ts
│   │   ├── faqs.ts
│   │   ├── games.ts
│   │   └── sources.ts
│   ├── layouts/
│   │   ├── BaseLayout.astro
│   │   ├── ContentLayout.astro
│   │   └── LegalLayout.astro
│   ├── lib/
│   │   ├── canonical.ts
│   │   ├── dates.ts
│   │   ├── jsonLd.ts
│   │   └── validation.ts
│   ├── pages/
│   │   ├── index.astro
│   │   ├── 404.astro
│   │   ├── about/
│   │   │   └── index.astro
│   │   ├── app-verification/
│   │   │   ├── index.astro
│   │   │   ├── how-to-check-package-id.astro
│   │   │   ├── how-to-check-app-publisher.astro
│   │   │   ├── how-to-identify-fake-download-links.astro
│   │   │   └── how-to-review-apk-permissions.astro
│   │   ├── contact/
│   │   │   └── index.astro
│   │   ├── corrections-policy/
│   │   │   └── index.astro
│   │   ├── editorial-policy/
│   │   │   └── index.astro
│   │   ├── india-online-gaming/
│   │   │   ├── index.astro
│   │   │   ├── online-gaming-rules-india.astro
│   │   │   ├── online-money-game-vs-social-game.astro
│   │   │   └── responsible-online-gaming-information.astro
│   │   ├── privacy-policy/
│   │   │   └── index.astro
│   │   ├── sources/
│   │   │   └── index.astro
│   │   ├── terms/
│   │   │   └── index.astro
│   │   ├── updates/
│   │   │   ├── index.astro
│   │   │   └── [...slug].astro
│   │   ├── win-rummy-apk/
│   │   │   └── index.astro
│   │   ├── win-rummy-app/
│   │   │   └── index.astro
│   │   ├── win-rummy-download/
│   │   │   └── index.astro
│   │   ├── win-rummy-games/
│   │   │   └── index.astro
│   │   ├── win-rummy-legal-india/
│   │   │   └── index.astro
│   │   ├── win-rummy-login/
│   │   │   └── index.astro
│   │   ├── win-rummy-official-website/
│   │   │   └── index.astro
│   │   ├── win-rummy-review/
│   │   │   └── index.astro
│   │   └── win-rummy-safety/
│   │       └── index.astro
│   ├── scripts/
│   │   └── navigation.ts
│   ├── styles/
│   │   ├── global.css
│   │   ├── components.css
│   │   └── print.css
│   └── types/
│       ├── apk.ts
│       ├── content.ts
│       ├── seo.ts
│       └── site.ts
└── tests/
    ├── unit/
    └── e2e/
```

---

# 7. Hardcoded APK URL

The APK URL must be a source-controlled TypeScript constant.

Create:

```text
src/config/apk.ts
```

Use:

```ts
import type { ApkConfig } from "@types/apk";

export const APK_CONFIG = {
  url: "REPLACE_WITH_REAL_APK_URL",
  host: "Winrummyindia.com",
  buttonLabel: "Visit APK Download Source",
  linkType: "external",
  verificationStatus: "Verified",
  lastChecked: "2026-07-25",
  fileFormat: "Android APK",
  isAffiliate: false,
} satisfies ApkConfig;
```

This is considered hardcoded because:

- The value is stored directly in the source repository.
- It is compiled into static HTML.
- It is not loaded from a CMS.
- It is not loaded from a database.
- It is not loaded from an API.
- It is not read from an environment variable.
- It does not require a backend.

Do not use:

```ts
import.meta.env.APK_URL
```

Do not use:

```ts
process.env.APK_URL
```

Do not create an admin panel.

Do not create a runtime redirect route.

---

# 8. APK Types

Create:

```text
src/types/apk.ts
```

Use:

```ts
export type ApkLinkType = "external" | "affiliate";

export type VerificationStatus =
  | "verified"
  | "partially-verified"
  | "not-independently-verified"
  | "needs-rechecking";

export interface ApkConfig {
  readonly url: string;
  readonly host: string;
  readonly buttonLabel: string;
  readonly linkType: ApkLinkType;
  readonly verificationStatus: VerificationStatus;
  readonly lastChecked: `${number}-${number}-${number}`;
  readonly fileFormat: "Android APK";
  readonly isAffiliate: boolean;
}
```

Create validation that fails the build when:

- The APK URL is missing.
- The APK URL still contains `REPLACE_WITH`.
- The URL is not HTTPS.
- The external host is missing.
- The date is invalid.
- `isAffiliate` conflicts with `linkType`.

Use a build-time TypeScript function in:

```text
src/lib/validation.ts
```

---

# 9. APK Link Rules

For a normal external APK URL, output:

```html
<a
  href="THE_HARDCODED_APK_URL"
  class="apk-download-button"
  target="_blank"
  rel="nofollow noopener noreferrer"
>
  Visit APK Download Source
</a>
```

For an affiliate APK URL, output:

```html
<a
  href="THE_HARDCODED_APK_URL"
  class="apk-download-button"
  target="_blank"
  rel="sponsored nofollow noopener noreferrer"
>
  Visit External APK Source
</a>
```

The final generated HTML in `dist/` must contain the real APK URL directly in the anchor.

Do not:

- Redirect automatically
- Trigger automatic download
- Hide the URL in client-side JavaScript
- Encode the destination
- Cloak the destination
- Use an internal redirect path
- Add a countdown
- Add a pop-under
- Open multiple tabs
- Use a fake system alert
- Use fake security checks

---

# 10. APK Component

Create:

```text
src/components/ApkDownloadBox.astro
```

Use typed props.

```astro
---
import { APK_CONFIG } from "@config/apk";
import { validateApkConfig } from "@lib/validation";

interface Props {
  headingLevel?: "h2" | "h3";
  compact?: boolean;
}

const {
  headingLevel: Heading = "h2",
  compact = false,
} = Astro.props;

validateApkConfig(APK_CONFIG);

const rel = APK_CONFIG.isAffiliate
  ? "sponsored nofollow noopener noreferrer"
  : "nofollow noopener noreferrer";

const disclosure = APK_CONFIG.isAffiliate
  ? "Disclosure: This is an external partner link. WinRummyIndia.com may receive compensation from eligible referrals. The external provider controls the app file, account process and service."
  : "You are leaving WinRummyIndia.com. The APK is hosted by an external provider. Check the publisher, package ID, file source and requested permissions before installation.";
---

<section
  class:list={["apk-download-box", { "apk-download-box--compact": compact }]}
  aria-labelledby="apk-download-title"
>
  <p class="eyebrow">
    {APK_CONFIG.isAffiliate ? "External partner link" : "External APK access"}
  </p>

  <Heading id="apk-download-title">
    Win Rummy APK source
  </Heading>

  <p class="apk-download-box__disclosure">
    {disclosure}
  </p>

  <dl class="apk-download-box__meta">
    <div>
      <dt>External host</dt>
      <dd>{APK_CONFIG.host}</dd>
    </div>

    <div>
      <dt>Verification status</dt>
      <dd>{APK_CONFIG.verificationStatus}</dd>
    </div>

    <div>
      <dt>Last checked</dt>
      <dd>
        <time datetime={APK_CONFIG.lastChecked}>
          {APK_CONFIG.lastChecked}
        </time>
      </dd>
    </div>

    <div>
      <dt>File format</dt>
      <dd>{APK_CONFIG.fileFormat}</dd>
    </div>
  </dl>

  <a
    href={APK_CONFIG.url}
    class="apk-download-button"
    target="_blank"
    rel={rel}
  >
    {APK_CONFIG.buttonLabel}
  </a>
</section>
```

Use the component:

- Once on the homepage after the app-facts section.
- Twice on the APK page: once near the top and once after the safety section.
- Once on the download page if useful.

Do not place the APK button after every section.

---

# 11. Global Site Configuration

Create:

```text
src/config/site.ts
```

Use a typed object:

```ts
import type { SiteConfig } from "@types/site";

export const SITE_CONFIG = {
  name: "Win Rummy India",
  domain: "winrummyindia.com",
  siteUrl: "https://winrummyindia.com",
  language: "en-IN",
  locale: "en_IN",
  defaultTitle: "Win Rummy India: App Information, APK & Safety Guide",
  defaultDescription:
    "Independent information about Win Rummy in India, including app identity, APK access, listed games, platform checks, privacy details and safety guidance.",
  disclosure:
    "Independent information website — not the official Win Rummy platform.",
  lastReviewed: "2026-07-25",
} satisfies SiteConfig;
```

Do not load site configuration from a database or API.

---

# 12. Navigation

Create typed navigation in:

```text
src/config/navigation.ts
```

Desktop:

- Home
- App Information
- APK
- Safety
- Games
- India Rules
- Updates

Footer:

- About
- Editorial Policy
- Corrections Policy
- Sources
- Contact
- Privacy Policy
- Terms

Use a discriminated or readonly typed array.

All internal URLs must include trailing slashes.

---

# 13. Keyword Map

## Homepage

**Primary:** win rummy india

**Secondary:**

- win rummy
- winrummy
- win rummy app india
- win rummy information
- win rummy platform

## `/win-rummy-app/`

**Primary:** win rummy app

**Secondary:**

- winrummy app
- win rummy app india
- win rummy mobile app
- win rummy android app

## `/win-rummy-review/`

**Primary:** win rummy review

**Secondary:**

- win rummy app review
- winrummy review
- win rummy platform review
- win rummy information

## `/win-rummy-apk/`

**Primary:** win rummy apk

**Secondary:**

- win rummy apk download
- winrummy apk
- win rummy app download
- win rummy latest version
- win rummy android apk

## `/win-rummy-download/`

**Primary:** win rummy download

**Secondary:**

- win rummy app download
- winrummy download
- win rummy download source
- win rummy installation

## `/win-rummy-login/`

**Primary:** win rummy login

**Secondary:**

- winrummy login
- win rummy account access
- win rummy sign in
- win rummy website login

## `/win-rummy-official-website/`

**Primary:** win rummy official website

**Secondary:**

- official win rummy site
- win rummy domain
- identify win rummy website
- winrummy official site

## `/win-rummy-games/`

**Primary:** win rummy games

**Secondary:**

- games on win rummy
- win rummy game list
- winrummy games
- win rummy app games

## `/win-rummy-legal-india/`

**Primary:** is win rummy legal in india

**Secondary:**

- win rummy legal status
- win rummy india law
- rummy app rules india
- online gaming rules india

## `/win-rummy-safety/`

**Primary:** is win rummy safe

**Secondary:**

- win rummy safety
- win rummy apk safety
- win rummy privacy
- win rummy app verification

---

# 14. SEO Head Component

Create:

```text
src/components/SeoHead.astro
```

Typed props:

```ts
export interface SeoProps {
  title: string;
  description: string;
  canonicalPath: `/${string}`;
  image?: string;
  type?: "website" | "article";
  noindex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
}
```

The component must output:

- `<title>`
- Meta description
- Canonical URL
- Robots directive
- Open Graph title
- Open Graph description
- Open Graph URL
- Open Graph image
- Open Graph type
- Twitter card
- Article dates when applicable

Canonical URLs must be derived from `SITE_CONFIG.siteUrl` and validated.

No page may accidentally create two canonical tags.

---

# 15. Structured Data

Create typed JSON-LD helpers in:

```text
src/lib/jsonLd.ts
```

Implement:

- Organization
- WebSite
- Article
- BreadcrumbList

Use plain objects serialized with:

```astro
<script
  type="application/ld+json"
  set:html={JSON.stringify(schema)}
/>
```

Escape unsafe sequences if necessary.

Do not add:

- Fake `AggregateRating`
- Fake reviews
- Fake download counts
- Fake awards
- Fake SoftwareApplication ratings

---

# 16. Homepage Metadata

Use:

```text
Title:
Win Rummy India: App Information, APK & Safety Guide

Meta description:
Independent information about Win Rummy in India, including app identity, APK access, listed games, platform checks, privacy details and safety guidance.

Canonical:
https://winrummyindia.com/

H1:
Win Rummy India: App Information and Safety Guide
```

---

# 17. Homepage Layout

Build `src/pages/index.astro` in this order.

## Header

- Compact
- Original logo
- Desktop navigation
- Mobile menu
- Maximum mobile height: 68px
- No flashing banner
- No autoplay

## Disclosure bar

Display:

> Independent information website — not the official Win Rummy platform.

## Hero

Include:

- H1
- Two concise paragraphs
- Last-reviewed date
- Primary CTA: `View App Information`
- Secondary CTA: `Check APK Details`

Do not use:

- Play Now
- Claim Bonus
- Earn Money
- Register Now
- Guaranteed Rewards

## Quick facts

Show:

- App name
- Platform
- Access method
- Package ID
- Publisher
- Version
- File size
- Android requirement
- Source domain
- Last checked
- Verification status

If unknown, output:

> Not independently verified

## APK access

Render `<ApkDownloadBox />`.

## What is Win Rummy?

Separate:

- Platform claims
- Independently verified facts
- Unresolved details

## Identity section

Show:

- Domain reviewed
- App name
- Package ID
- Publisher
- Privacy-policy owner
- Support contact
- Source domain
- File signature status
- Last checked

## Games section

Responsive cards for:

- Rummy
- Ludo
- Poker
- Andar Bahar
- Crash-style games
- Other listed games

Use neutral descriptions.

## Safety checks

Show five practical checks.

## India information

Link to:

```text
/win-rummy-legal-india/
```

Do not make absolute legal guarantees.

## Latest updates

Render three typed update cards.

## FAQs

Use native `<details>` and `<summary>` when possible.

## Review and sources

Show:

- Written by
- Reviewed by
- Last reviewed
- Sources
- Verification scope
- Corrections link

---

# 18. APK Page

Create:

```text
src/pages/win-rummy-apk/index.astro
```

Metadata:

```text
Title:
Win Rummy APK: Version, Publisher & Download Information

Meta description:
Check Win Rummy APK details including version, package ID, publisher, file source, Android requirements, permissions and external download information.

Canonical:
https://winrummyindia.com/win-rummy-apk/

H1:
Win Rummy APK Information for Android Users
```

Page order:

1. Disclosure
2. Introduction
3. App identity facts
4. `<ApkDownloadBox />`
5. Package ID
6. Publisher
7. Version and file details
8. Android requirements
9. Permissions
10. Privacy-policy availability
11. Source-domain verification
12. Installation safety checklist
13. `<ApkDownloadBox headingLevel="h3" compact />`
14. Version history
15. FAQs
16. Sources
17. Last-reviewed information

The page must remain useful even when the visitor does not click the external APK link.

---

# 19. App Facts Types

Create:

```text
src/types/content.ts
```

Include:

```ts
export type FactStatus =
  | "verified"
  | "platform-claim"
  | "not-independently-verified"
  | "not-available";

export interface AppFact {
  readonly label: string;
  readonly value: string;
  readonly status: FactStatus;
  readonly sourceUrl?: string;
  readonly checkedAt?: `${number}-${number}-${number}`;
}
```

Use typed data in:

```text
src/data/appFacts.ts
```

Never leave missing values blank.

Use:

```text
Not independently verified
```

---

# 20. Content Collections

Use Astro Content Collections only for:

- Updates
- Supporting articles
- Research notes intended for publishing

Create Zod schemas in:

```text
src/content/config.ts
```

Fields:

- title
- description
- slug
- publishedAt
- updatedAt
- author
- reviewer
- primaryKeyword
- secondaryKeywords
- sources
- draft
- noindex
- featuredImage
- verificationStatus

Draft content must not appear in production builds.

Core landing pages should remain explicit `.astro` pages rather than being generated from thin keyword templates.

---

# 21. Styling

Use:

- `src/styles/global.css`
- `src/styles/components.css`
- Scoped component CSS where helpful

Do not use a large utility framework.

## Design tokens

```css
:root {
  --color-background: #f8faf8;
  --color-surface: #ffffff;
  --color-primary: #14532d;
  --color-primary-hover: #166534;
  --color-secondary: #8a6a17;
  --color-accent: #d4af37;
  --color-text: #111827;
  --color-text-secondary: #374151;
  --color-text-muted: #6b7280;
  --color-border: #e5e7eb;
  --color-info-bg: #eef6f0;
  --color-warning-bg: #fff8e7;
  --color-danger-bg: #fff1f2;
  --color-focus: #2563eb;

  --font-sans:
    Inter,
    ui-sans-serif,
    system-ui,
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    sans-serif;

  --content-width: 73.75rem;
  --reading-width: 47.5rem;
  --radius-card: 0.875rem;
  --shadow-card: 0 0.25rem 1.125rem rgba(0, 0, 0, 0.06);
}
```

Typography:

```text
Mobile H1: 34px
Desktop H1: 52px
Mobile H2: 27px
Desktop H2: 36px
Body: 17px
Small text: 14px
Line height: 1.6
```

Layout:

- Maximum content width: 1180px
- Reading width: 760px
- Mobile horizontal padding: 18px
- Tablet padding: 28px
- Desktop padding: 32px
- Button minimum height: 52px
- No horizontal overflow
- Responsive stacked fact rows on mobile

---

# 22. Mobile Navigation

Create:

```text
src/scripts/navigation.ts
```

Use strict TypeScript and defensive null checks.

Requirements:

- Toggle `aria-expanded`
- Toggle menu visibility
- Close on Escape
- Close after selecting a navigation item
- Return focus to menu button
- Avoid focus trapping unless the menu becomes a true modal
- Work without JavaScript as a readable desktop navigation
- Minimum tap target: 44px

Do not add a client framework solely for the menu.

---

# 23. Mobile-First Requirements

Test at:

- 360 × 800
- 375 × 812
- 390 × 844
- 412 × 915
- 768 × 1024
- 1366 × 768
- 1920 × 1080

Requirements:

- No horizontal scrolling
- No clipped content
- Body text at least 17px
- Small text at least 14px
- Tap targets at least 44px
- APK button fits at 360px
- Long URLs wrap
- Long headings wrap
- Images reserve dimensions
- Tables convert to stacked rows
- Menu is keyboard accessible
- Focus state is visible

---

# 24. Internal Linking

Every core page should link naturally to:

- `/win-rummy-app/`
- `/win-rummy-safety/`
- `/win-rummy-legal-india/`

Additional links:

```text
/win-rummy-apk/
→ /win-rummy-app/
→ /win-rummy-download/
→ /app-verification/how-to-check-package-id/
→ /win-rummy-safety/

/win-rummy-login/
→ /win-rummy-official-website/
→ /win-rummy-safety/
→ /win-rummy-app/

/win-rummy-games/
→ /win-rummy-app/
→ /win-rummy-legal-india/
→ /india-online-gaming/online-money-game-vs-social-game/
```

Do not overuse exact-match anchors.

---

# 25. Required Pages

Create production-ready layouts for:

1. Homepage
2. Win Rummy App
3. Win Rummy Review
4. Win Rummy APK
5. Win Rummy Download
6. Win Rummy Login
7. Win Rummy Official Website
8. Win Rummy Games
9. Win Rummy Legal India
10. Win Rummy Safety
11. App Verification Hub
12. How to Check Package ID
13. How to Check App Publisher
14. How to Review APK Permissions
15. How to Identify Fake Download Links
16. India Online Gaming Hub
17. Online Money Game vs Social Game
18. Online Gaming Rules India
19. Responsible Online Gaming Information
20. Updates
21. About
22. Editorial Policy
23. Corrections Policy
24. Sources
25. Contact
26. Privacy Policy
27. Terms
28. 404

Do not generate dozens of thin keyword variations.

---

# 26. Content Rules

Every factual page should distinguish:

## Platform claim

Example:

> The reviewed website states...

## Independently observed fact

Example:

> The reviewed page currently lists...

## Unresolved information

Example:

> A matching publisher identity could not be independently confirmed.

## User verification step

Provide a practical check.

Do not invent:

- Package ID
- Publisher
- Version
- File size
- Android requirement
- Privacy-policy owner
- Support contact
- APK security status

Use typed placeholders until verified:

```ts
export const UNKNOWN_VALUE = "Not independently verified" as const;
```

---

# 27. Performance Requirements

Targets:

```text
LCP: 2.5 seconds or faster
INP: 200 milliseconds or faster
CLS: 0.1 or lower
```

Implementation:

- Static HTML
- Minimal client JavaScript
- Use `astro:assets`
- Generate AVIF and WebP where supported
- Set image width and height
- Lazy-load below-the-fold images
- Eager-load only the true LCP image
- Use system fonts
- Do not use large font files
- Avoid sliders
- Avoid autoplay video
- Avoid unnecessary third-party scripts
- Avoid hydration unless required
- Do not add React islands
- Use CSS for simple interactions
- Minify output
- Set long cache headers for hashed assets

---

# 28. Robots and Sitemap

Create `public/robots.txt`:

```text
User-agent: *
Allow: /

Disallow: /search/
Disallow: /*?s=
Disallow: /*?ref=
Disallow: /*?utm_

Sitemap: https://winrummyindia.com/sitemap-index.xml
```

Use the Astro sitemap integration.

Ensure:

- All canonical pages are included.
- Draft or noindex content is excluded.
- No core page is accidentally blocked.
- CSS, JavaScript, and images remain crawlable.

---

# 29. Security Headers

Create deployment examples for:

- Apache `.htaccess`
- Netlify `_headers`
- Cloudflare Pages `_headers`

Include:

```text
X-Content-Type-Options: nosniff
X-Frame-Options: SAMEORIGIN
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), microphone=(), camera=()
Cross-Origin-Opener-Policy: same-origin
```

Add a realistic Content Security Policy compatible with:

- Same-origin CSS
- Same-origin TypeScript-generated JavaScript
- Same-origin images
- JSON-LD
- The selected analytics provider if one is later added

Do not block the external APK link.

---

# 30. Accessibility

Implement:

- Skip-to-content link
- Semantic landmarks
- Logical headings
- Accessible menu
- Visible focus styles
- Native form labels
- Native `<details>` FAQs
- Colour contrast
- Reduced-motion handling
- Descriptive alt text
- Empty alt text for decorative images
- No click-only `<div>` elements
- No inaccessible custom controls

Add:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

# 31. Testing

## Type checks

```bash
npm run check
```

## Production build

```bash
npm run build
```

## Preview

```bash
npm run preview
```

## Unit tests

Test:

- APK validation
- Canonical generation
- Date formatting
- JSON-LD generation
- Navigation data integrity

## End-to-end tests

Use Playwright to verify:

- Homepage loads
- APK page loads
- APK link has the real URL
- Affiliate rel attributes are correct
- Non-affiliate rel attributes are correct
- Mobile menu works
- Canonical tag is correct
- One H1 exists
- Disclosure is visible
- No horizontal overflow at 360px
- No broken internal links among core pages

Add a test that fails when:

```text
REPLACE_WITH_REAL_APK_URL
```

still exists in the built output.

---

# 32. Deployment

Support:

- cPanel static hosting
- Apache
- Nginx
- Netlify
- Cloudflare Pages

Build command:

```bash
npm run build
```

Output directory:

```text
dist/
```

For cPanel:

1. Run the build locally or in CI.
2. Upload the contents of `dist/` to `public_html/`.
3. Do not upload `src/` or `node_modules/`.
4. Enable HTTPS.
5. Configure redirects and security headers.
6. Test trailing-slash URLs.
7. Submit the sitemap.

For Cloudflare Pages or Netlify:

- Build command: `npm run build`
- Publish directory: `dist`
- Node version: current supported LTS
- No server adapter

---

# 33. Required Deliverables

Produce:

1. Complete Astro project tree
2. `package.json`
3. `astro.config.ts`
4. Strict `tsconfig.json`
5. Site configuration
6. Hardcoded APK configuration
7. APK validation
8. Base layout
9. SEO head component
10. Header
11. Mobile navigation
12. Footer
13. Disclosure bar
14. APK download component
15. App facts component
16. Breadcrumb component
17. FAQ component
18. Source component
19. Homepage
20. APK page
21. Remaining core pages
22. Content collection schemas
23. CSS
24. Minimal TypeScript scripts
25. Sitemap setup
26. Robots file
27. JSON-LD helpers
28. Unit tests
29. Playwright tests
30. Deployment instructions
31. Launch checklist

---

# 34. Acceptance Criteria

The build is complete only when:

1. Astro is used.
2. TypeScript strict mode is enabled.
3. Static output is used.
4. No WordPress code exists.
5. No CMS exists.
6. No database exists.
7. No backend API is required.
8. The APK URL is hardcoded in `src/config/apk.ts`.
9. The built HTML contains the real APK URL.
10. No environment variable is used for the APK URL.
11. No automatic redirect exists.
12. No automatic APK download exists.
13. The APK page remains indexable.
14. The site clearly states it is independent.
15. Unknown app facts are not invented.
16. Every page has unique metadata.
17. Canonical tags are correct.
18. Structured data validates.
19. Sitemap generation works.
20. Mobile layout works from 360px.
21. The mobile menu is accessible.
22. Core Web Vitals are prioritised.
23. No React or other UI framework is shipped.
24. Client JavaScript is minimal.
25. The production build passes `astro check`.
26. Tests confirm the APK placeholder has been removed.
27. The project can be deployed from `dist/`.
28. README instructions are complete.

---

# 35. Output Order

Work in this order:

1. Show the complete project tree.
2. Create `package.json`.
3. Create Astro and TypeScript configuration.
4. Create all types.
5. Create site and APK configuration.
6. Create APK validation.
7. Create layouts.
8. Create shared components.
9. Create the homepage.
10. Create the APK page.
11. Create remaining core pages.
12. Create content collections.
13. Create global CSS.
14. Create minimal client TypeScript.
15. Create SEO and JSON-LD utilities.
16. Create robots and sitemap configuration.
17. Create tests.
18. Create deployment files.
19. Create README.
20. Finish with a launch checklist.

Do not provide vague pseudocode where production code can be written.

Do not skip imports.

Do not use placeholder component implementations.

When the response becomes too long, continue from the last completed file without repeating prior files.

---

# Final Instruction

Build `winrummyindia.com` with Astro and strict TypeScript as a fully static site.

The APK URL must be hardcoded in:

```text
src/config/apk.ts
```

It must be compiled directly into the generated HTML.

Do not use:

- WordPress
- A CMS
- A database
- A backend
- Environment variables for the APK URL
- Runtime API calls
- Automatic redirects
- Automatic downloads
- React or another UI framework

Begin by showing the complete Astro project structure, then generate the production implementation file by file.
