# Aktivacity – Project Guide

Developer onboarding doc generated from a read-through of the codebase (branch `dev`).
Marketing website for **Aktivacity**, an "AI-powered creative & digital agency" (Karachi, Pakistan) – https://aktivacity.com

---

## 1. Tech Stack

| Area | Tech |
|---|---|
| Framework | **Next.js 14.2.10** (App Router, `app/` dir), React 18.2, plain **JavaScript** (no TypeScript) |
| CMS | **Sanity v3** (`sanity@3.30`, `next-sanity@8.5`), Studio embedded at `/admin` |
| Styling | Bootstrap 5 CSS + Font Awesome + custom **SCSS** (`public/assets/scss` → compiled to `public/assets/css/main.css`), `styled-components`, `styled-jsx`, many inline styles |
| Animation / UI libs | AOS, GSAP, Swiper, WOW.js, react-tilt, react-countup, react-modal-video, `ogl` (WebGL), react-toastify, react-icons |
| Forms/email | **EmailJS** (`@emailjs/browser`) on the contact page |
| Fonts | `next/font/google`: Manrope, Plus Jakarta Sans |
| Tooling | `sass`, `puppeteer` (used by helper scripts), `ngrok`, custom `server.js` |
| Path alias | `@/*` → project root (`jsconfig.json`) |

## 2. Commands

```bash
npm install
npm run dev      # next dev  → http://localhost:3000
npm run build    # next build
npm start        # next start
npm run lint
npm run sass     # watch public/assets/scss/main.scss → public/assets/css/main.css
node server.js   # optional custom HTTP server wrapping Next (port from $PORT or 3000)
```

> **Important:** `main.css` is a *compiled* file. Edit the `.scss` partials and run `npm run sass`
> (or edit `main.css` directly if you know the SCSS is out of sync – check before doing so).

## 3. Top-Level Layout

```
aktivacity-main/
├─ app/                  # Next.js App Router: routes, layouts, sitemaps, robots
├─ components/
│  ├─ layout/            # Layout wrapper, Header1/2, Footer1-4, Menu, MobileMenu, Search, Sidebar, Breadcrumb
│  ├─ sections/          # Big page sections (Hero1-4, Service1, CaseStudy1-4, Blog1-4, Team1-3, Testimonial1-4, …)
│  ├─ elements/          # Small reusable widgets: carousels/sliders, Preloader, BackToTop, ThemeSwitch, VideoPopup…
│  └─ data/blogs.js      # Static blog list (cards on /blog and blog sitemap)
├─ sanity/               # CMS: env, client, image builder, schemas, desk structure
├─ scripts/              # One-off Node scripts: seed Sanity, scrape/inspect pages, bulk-edit files
├─ public/               # Static assets (img, css, scss, webfonts, videos, favicons, robots.txt)
├─ middleware.js         # Edge middleware (410s, non-www redirect)
├─ next.config.js        # trailingSlash, Sanity image domain, /blogs → /blog redirect
├─ sanity.config.js / sanity.cli.js
├─ server.js             # Custom Node server
├─ aboutpage.html, homepage.html, homepage2.html, out.html   # Saved HTML snapshots (reference/scrape output, not used by app)
└─ README.md             # Only contains "# xstar"
```

## 4. Routing Map (`app/`)

### Core pages
| Route | File | Notes |
|---|---|---|
| `/` | `app/page.js` | **Sanity-driven homepage** (see §6). `force-dynamic`. Falls back to hardcoded sections if Sanity fails / is empty |
| `/about` | `app/about/page.js` (+`layout.js`, `metadata.js`) | |
| `/contact` | `app/contact/page.js` | Contact form via **EmailJS** |
| `/faq`, `/pricing`, `/team`, `/team-details`, `/portfolio`, `/portfolio/case-study-1`, `/study-grid`, `/service-details`, `/graphic-main` | matching `page.js` | Mostly static template pages |
| `/privacy-policy`, `/terms-condition` | | Currently `Disallow`ed in `robots.js` (note: `privacy-policy` has uncommitted changes) |
| `/oops`, `not-found.js` | | Duplicate 404 UIs |
| `/index2`, `/index3`, `/index4` | | Leftover **template demo homepages** (Hero2-4, etc.) linked in the menu as "Home Version-2/3/4" |
| `/blog-list` | | Just `redirect('/blog/')` |

### Services
| Route | Source | Notes |
|---|---|---|
| `/services` | `app/services/page.js` → `ServicesClient.js` | Fetches `servicePage` from Sanity, with fallback arrays; client component renders page-builder blocks |
| `/services/<slug>` (9 static pages) | `app/services/<slug>/page.js` + `layout.js` | **Hard-coded** ~1,150–1,270-line client pages, each with its own SEO `metadata` in `layout.js`. Slugs: `web-development-services`, `software-development`, `digital-marketing-services`, `seo-services`, `ai-strategy-marketing`, `ai-automation-services`, `ai-film-making-video-production`, `graphic-design-branding`, `ui-ux-design` |
| `/services/[slug]` | `app/services/[slug]/page.js` | **Dynamic** client page reading Sanity `serviceWebApp` docs by slug. Static folders above take priority over it |

> The 9 static service pages are near copies of each other (same structure; different copy and carousel components such as `WebDevelopmentChooseCarousel`, `UiUxShowcaseSlider`…). The dynamic `[slug]` page + `serviceWebApp` schema looks like the intended direction to replace them.

### Blog
- `/blog` – grid from `components/data/blogs.js`.
- `/blog/[slug]` – content lives in a giant **in-file `blogData` object** (5 posts) inside `app/blog/[slug]/page.js`, rendered with `dangerouslySetInnerHTML`.
- The Sanity `post` schema exists but is **not used** by the blog pages yet.
- To add a post: add an entry to `components/data/blogs.js` **and** a matching key in `blogData`.

### SEO / infra routes
- `app/sitemap.xml/route.js` → sitemap index → `page-sitemap.xml`, `service-sitemap.xml`, `post-sitemap.xml` (all hand-maintained lists; `lastmod` = today).
- `app/robots.js`, `public/robots.txt` (two sources of robots – keep consistent).
- `app/head.js` (legacy; root `layout.js` already defines `metadata`).
- `/admin/*` → Sanity Studio (`app/admin/[[...index]]/page.js`, own `<html>` layout).

## 5. Layout & Component System

`components/layout/Layout.js` (client) is the wrapper **every page uses**:

```jsx
<Layout headerStyle={1|2} footerStyle={1|2|3|4} breadcrumbTitle="…" breadcrumbSubTitle="…" breadcrumbLabel="…">
  …page content…
</Layout>
```

It handles: AOS init (currently `disable: true`), scroll state, mobile menu / sidebar / search toggles, `BackToTop`, `ToastContainer`, and **also defines inline** `FloatingQuoteButton` ("Get A Quote!") and `ContactModal` (listens for a `window` `openQuoteModal` event). The quote modal **does not actually send anything** – it just shows a toast.

- Headers: `Header1` (home), `Header2` (inner pages) + `Menu.js` (desktop incl. mega-menu for Services) and `MobileMenu.js`.
- Footers: home and most pages use `Footer3` (includes the "About Conversion" CTA). Footer1/2/4 are template leftovers.
- Section components in `components/sections/` that accept a `data` prop (`Hero1`, `IntroSection`, `Product1`, `Service1`, `CaseStudy1`, `Team1`, `Blog1`, `Faq1`, `Watch1`, `ContactCTA`) are the ones wired to Sanity page-builder blocks. `HomeTestimonial` ignores props.
- Numbered variants (`Hero2-4`, `About1-3`, `Blog2-4`, `TextSLider1-7`…) belong to the `index2-4` demo homes and are mostly unused in production.
- `components/sections/abc.bat` is a stray file.

## 6. Sanity CMS

- **Config**: `sanity.config.js` (basePath `/admin`), `sanity/env.js` (defaults: project `0aqsi8be`, dataset `production`, API `2024-03-17`, `useCdn=false`), `sanity/lib/client.js`, `sanity/lib/image.js` (`urlFor` / `urlForImage`).
- **Env vars (optional overrides)**: `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SANITY_API_VERSION`. No `.env` file exists in the repo – defaults are hardcoded.
- **Document types** (`sanity/schema.js`): `post`, `service`, `homePage`, `servicePage`, `serviceWebApp`.
- **Page-builder block types** (`sanity/schemas/blocks.js`):
  - Home: `heroBlock, introBlock, aboutBlock, serviceBlock, textSliderBlock, caseStudyBlock, testimonialBlock, blogBlock, teamBlock, videowatchBlock, contactCtaBlock, faqBlock`
  - Services page: `serviceHeroBlock, serviceListBlock, resultsBridgeBlock, statsBlock, marqueeBlock, industryListBlock, stepsBlock` (+ shared `caseStudyBlock, testimonialBlock, faqBlock, contactCtaBlock`)
- **Studio sidebar** (`sanity/structure.js`): Home Page singleton (id `homePage`), "Web & App Layout Pages" (`serviceWebApp`), "Marketing Pages" (`service`), then the remaining types.
- **How the homepage renders**: `app/page.js` fetches `*[_type=="homePage"][0]{...}` (`cache: 'no-store'`), loops over `pageBuilder` and maps `block._type` → component (`heroBlock → Hero1`, `introBlock → IntroSection`, `aboutBlock → Product1`, `serviceBlock → Service1`, `caseStudyBlock → CaseStudy1`, `testimonialBlock → HomeTestimonial`, `teamBlock → Team1`, `blogBlock → Blog1`, `faqBlock → Faq1`, `videowatchBlock → Watch1`, `contactCtaBlock → ContactCTA`). `textSliderBlock` is defined in the schema but has **no case** in the switch. SEO metadata (`metaTitle`, `metaDescription`, `ogImage`) also comes from this doc.
- Adding a new block: create the schema in `blocks.js` → register in `sanity/schema.js` → add to the `of: []` list of the parent doc → add a `case` + component.

## 7. Cross-Cutting Behaviour

- **`trailingSlash: true`** – all URLs end with `/`; canonicals in metadata use trailing slashes.
- **`middleware.js`**: returns **410 Gone** for a few legacy asset/page paths; **301 redirects `www.` → non-www**.
- **`next.config.js`**: allows `cdn.sanity.io` images; permanent redirect `/blogs` → `/blog`.
- **Metadata**: global defaults in `app/layout.js` (OG, Twitter, canonical, Google site verification); per-page via `metadata`/`generateMetadata` or per-folder `layout.js`.
- **Theming**: dark theme (`bg2-clr`, `white-clr`, accent `#e9fe49` lime). `ThemeSwitch` element exists.
- **Images**: mostly plain `<img>` tags with paths under `public/assets/img/**` (not `next/image`).

## 8. `scripts/` (not part of the app build)

| Script | Purpose |
|---|---|
| `seed.js`, `seed.mjs`, `seedBuilder.mjs`, `seedBuilderFull.mjs`, `seedServiceWebApp.mjs` | Populate Sanity (`homePage`, page builder, `serviceWebApp`) via write-token client |
| `checkSanity.mjs`, `checkDocs.mjs`, `testSanityApi.mjs`, `verifyService.mjs`, `printPageBuilder.mjs` | Inspect/verify Sanity data |
| `pup.mjs`, `dumpHtml.mjs`, `fetchLocal.mjs` | Puppeteer/fetch helpers to inspect the running site (produce the `*.html` snapshots) |
| `replace.js`, `add_border.js` | Bulk text/style edit helpers over source files |

Run with `node scripts/<file>` (dev server must be running for the Puppeteer/fetch ones).

## 9. ⚠️ Issues & Things to Know Before You Start

1. **Secret in repo** – `scripts/seed.mjs`, `seedBuilder.mjs`, `seedBuilderFull.mjs`, `seedServiceWebApp.mjs` contain a hardcoded **Sanity write token**. Rotate it in the Sanity dashboard, move it to an env var (e.g. `SANITY_WRITE_TOKEN`), and scrub it from git history. `.gitignore` only ignores `.env*.local`.
2. **EmailJS IDs hardcoded** in `app/contact/page.js` (service/template/public key). The public key is meant to be public, but consider env vars.
3. **Quote modal is fake** (`Layout.js` `ContactModal`) – it never submits; wire to EmailJS or an API route.
4. **Broken/outdated links**: `Menu.js` has template leftovers (`//home-02`, `/study-details`, `/blogs/`, "Home Version-2/3/4"); blog CTA links to `/contact-us` (route is `/contact`).
5. **Dead/duplicate code**: `index2-4` demo homes, `Footer1/2/4`, `Header1` vs `Header2`, `TextSLider1-7`, `/oops` vs `not-found.js`, `app/head.js`, `out.html`/`homepage*.html`, `public/a.MOV`.
6. **Content duplication**: 9 giant service pages with near-identical structure (see §4); blog content embedded in JS rather than Sanity `post`.
7. **Sitemaps are hand-written lists** – update `page-sitemap.xml`, `service-sitemap.xml`, `components/data/blogs.js` when adding pages. `robots.js` blocks privacy/terms, which is unusual – confirm intended.
8. **Dates in the future** in `blogs.js` ("August 24, 2026" etc.) – mixed with 2025 dates; verify.
9. **Performance**: the homepage and `/services` are `force-dynamic` + `cache: 'no-store'` (every request hits Sanity); `/services/[slug]` fetches on the client in `useEffect` (no SSR/SEO for that content). Consider ISR (`revalidate`) and server-side fetch.
10. **Mixed-language toasts** (Roman Urdu text in `Layout.js` modal) – may want to standardise to English.
11. `README.md` is empty ("# xstar") – this file can replace it if desired.

## 10. Common Tasks – Quick Recipes

- **Edit homepage content** → `/admin` → Home Page → Page Builder (or edit fallback JSX in `components/sections/*`).
- **Add a static page** → `app/<route>/page.js` wrapped in `<Layout headerStyle={2} footerStyle={3} breadcrumbTitle="…">`; add to `Menu.js`/`MobileMenu.js` and `page-sitemap.xml/route.js`.
- **Add a service page** → preferably create a `serviceWebApp` doc in Sanity (served by `/services/[slug]`); else copy an existing static service folder + `layout.js` metadata and add to `service-sitemap.xml` and the mega-menu/`validServiceLinks` in `ServicesClient.js`.
- **Add a blog post** → `components/data/blogs.js` + `blogData` in `app/blog/[slug]/page.js`.
- **Change styles** → SCSS partials in `public/assets/scss/` (`_header`, `_footer`, `_service`, …) then `npm run sass`.
- **Change SEO defaults** → `app/layout.js` (global), page `metadata`, or Sanity `metaTitle`/`metaDescription`.

## 11. Suggested First Steps

1. `npm install && npm run dev`, then open `/`, `/services`, `/blog`, `/admin`.
2. Rotate the leaked Sanity token (§9.1) and add a `.env.local` with `NEXT_PUBLIC_SANITY_*` + a server-only write token.
3. Decide the long-term plan for services/blog (Sanity-driven vs hard-coded) before large edits, to avoid editing 9 duplicated files.
