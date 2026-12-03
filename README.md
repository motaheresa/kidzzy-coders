# Kidzzy Coders — landing page

Landing page of KidzzyCoders (كيدزي كودرز), an online kids' coding academy.
Next.js (App Router, TypeScript), statically generated, Arabic RTL, animated with GSAP.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint && npm run typecheck
```

Copy `.env.example` to `.env.local` and fill it in (see `docs/google-sheet-setup.md`).

## Structure: feature-based + atomic design

```
src/
  app/                    routes and Next metadata files only
    layout.tsx            <html lang="ar" dir="rtl">, fonts, global metadata, Organization JSON-LD
    page.tsx              composes the page from features
    api/subscriptions/    POST handler for both forms
    sitemap.ts robots.ts manifest.ts icon.png
  features/               one folder per page feature, owning its components, data, hooks and server code
    hero/                 headline + animated SVG scene (HeroScene) + its GSAP timeline
    facts/  why-us/  learning-path/  how-it-works/  projects/  faq/  join-instructors/
    subscriptions/        forms domain: zod schema shared by client and server, hook, forms, sheet sink
      index.ts            public API — other features import from here only
  shared/
    ui/atoms/             Button, Badge, Icon, Field, Logo, Container, Doodle
    ui/molecules/         SectionHeader, FormField, FeatureCard
    ui/organisms/         Navbar, Footer, WhatsAppFab, MotionController
    lib/                  gsap (plugin registration), seo (JSON-LD), cn
    config/site.ts        stable academy facts (name, phone, links) used everywhere
  styles/
    tokens.css            design tokens
    globals.css
  fonts/                  self-hosted woff2 subsets
legacy/                   the previous static site, kept for reference (not served)
```

Rules: `app/` composes, it does not hold UI. A feature never imports another feature's
internals, only its `index.ts`. Anything used by two features moves to `shared/`.

## Design tokens (`src/styles/tokens.css`)

Three layers:

1. **Primitive** — raw palette and scales (`--violet-500`, `--space-4`, `--radius-lg`).
2. **Semantic** — meaning in the UI (`--color-primary`, `--color-text-muted`, `--shadow-card`).
3. **Component** — owned by one component (`--btn-depth`, `--nav-blur`, `--input-height`).

Components read semantic and component tokens only, so a re-theme is an edit of that file.

## Fonts

- **Marhey** — headings (rounded, playful, made for Arabic).
- **Readex Pro** — body text.
- **Handjet** — numbers, code chips and badges (pixel/LED feel).

Loaded with `next/font/local`: self-hosted, no runtime request to Google, `display: swap`.

## Animation

- All JS motion is GSAP (`gsap`, `@gsap/react` `useGSAP`, ScrollTrigger, DrawSVG, MotionPath),
  registered once in `shared/lib/gsap.ts`. Every timeline lives inside `gsap.matchMedia()`
  and does nothing under `prefers-reduced-motion: reduce`.
- Animation setup waits for the browser to be idle (`whenIdle`), so it never delays the page becoming interactive.
- The hero headline is painted at once (CSS only): it is the LCP element.
- Scroll motion is declared in markup: `data-reveal="up|card|fade|scale"`, `data-draw` on SVG paths,
  `data-parallax="0.3"` — handled by `MotionController`.
- Background doodles: `<Doodle kind="squiggle" motion="drift" parallax={0.3} />`.

## SEO

Metadata API (title, description, canonical, Open Graph with `/og.png`, Twitter card), `lang="ar" dir="rtl"`,
JSON-LD (EducationalOrganization, WebSite, Course list, FAQPage), `sitemap.xml`, `robots.txt`,
web manifest, semantic landmarks and headings, image alt text, static rendering.
Set `NEXT_PUBLIC_SITE_URL` to the final domain so canonical and sitemap URLs use it.

## Deployment

The site runs on the academy's aaPanel VPS at https://kidzzy-coders.com, next to the admin
system on app.kidzzy-coders.com. A push to `main` builds it on GitHub Actions and, after
approval, copies it to the server and restarts it. Details, server layout and settings are
in `docs/deployment.md`.
