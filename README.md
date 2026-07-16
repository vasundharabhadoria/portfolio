# Portfolio

A single-page, scroll-driven personal portfolio. Dark, warm, editorial —
built with Next.js App Router, TypeScript, Tailwind, Framer Motion, GSAP,
React Three Fiber, and Lenis smooth scroll.

> **Status:** being built in phases. See "Build phases" below for what's
> implemented so far. Each phase lands as a runnable, typed, complete slice —
> nothing here is a stub waiting on missing code.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
npm run type-check
```

## Fonts

This repo ships with zero-config Google Fonts (`Bricolage Grotesque` for
display, `Plus Jakarta Sans` for body) that closely match the original
Clash Display / General Sans reference — see `lib/fonts.ts` for details and
how to swap in the exact original faces if you have a Fontshare license.

## Environment variables

Copy `.env.example` to `.env.local`. `NEXT_PUBLIC_SITE_URL` is used for
metadata, Open Graph tags, and `sitemap.xml` — set it before deploying.
`RESEND_API_KEY`/`CONTACT_EMAIL_TO` are optional and currently unused: the
frozen design uses direct contact links (email/GitHub/LinkedIn/resume)
rather than a submitted form, so there's no `app/api/contact` route. They're
left in `.env.example` in case you add a form later.

```bash
cp .env.example .env.local
```

## SEO

`app/layout.tsx` ships full metadata (title template, description, Open
Graph, Twitter card, robots), plus dynamic `app/robots.ts` and
`app/sitemap.ts`. Two things to add before deploying:
- `public/og.png` — a 1200×630 social preview image (referenced in metadata
  but not generated here, since it's a design asset, not code)
- `public/favicon.ico`


## Project structure

```
app/                  Routes, layouts, metadata, API routes (App Router)
  api/                Server route handlers (contact form, etc.)
components/
  ui/                 Small reusable primitives (button, input — shadcn/ui style)
  layout/             Nav, page shell, footer
  sections/           Top-level page sections (Hero, About, Journey, Contact...)
  background/         The neural network canvas/R3F scene
  animations/         Reveal wrappers, scroll-linked motion helpers
  projects/           Project card / project detail components
  skills/             The interactive skills constellation
hooks/                Reusable client hooks (useLenis, useActiveSection, ...)
lib/                  App-level config: fonts, cn() utility
data/                 Editable content: site config, projects, skills, timeline
types/                Shared TypeScript types
utils/                Pure helper functions (motion variants, math, formatting)
styles/               Design-token CSS (theme.css) and CSS-only animations
public/               Static assets (fonts, images, resume)
```

## Design language (frozen)

The visual direction is locked: a warm, dark, earthy palette (deep
charcoal-olive background, moss/clay/sage accents), editorial display type,
and a firefly-like neural network animation. Tokens live in
`styles/theme.css` and are mirrored into `tailwind.config.ts`. Don't
introduce new colors or redesign the UI without an explicit request — see
the comments at the top of `styles/theme.css` and `tailwind.config.ts`.

## Build phases

- [x] **Phase 1** — project setup, Tailwind, fonts, theme tokens, utilities
- [x] **Phase 2** — layout, navigation, Lenis smooth scroll, background, hero
- [x] **Phase 3** — about, journey, skills constellation
- [x] **Phase 4** — projects, project detail components, animations
- [x] **Phase 5** — contact, footer, SEO/metadata
- [x] **Phase 6** — performance, accessibility, deployment pass

## Performance

- `NeuralNetworkBackground` (canvas) and `Constellation` (skills) are
  loaded via `next/dynamic` so their JS ships as separate chunks instead of
  inflating the main route bundle.
- Fonts are self-hosted via `next/font/google` (zero extra network
  requests, no CLS) — see "Fonts" above.
- `next.config.mjs` sets security headers, disables `X-Powered-By`, and
  wires an opt-in bundle analyzer: run `npm run analyze` to inspect chunk
  composition.
- Every animation-driving hook (`use-lenis`, `use-neural-network-canvas`,
  `use-parallax`) checks `prefers-reduced-motion` and skips its RAF loop
  entirely for users who've asked for reduced motion — not just a CSS
  shortcut, the JS work itself doesn't run.
- The site has no client-side data fetching, so every route is static —
  nothing here needs revalidation or a runtime.

## Accessibility

- Skip-to-content link (`components/layout/skip-link.tsx`), visually
  hidden until keyboard-focused.
- The hero's rotating headline is `aria-hidden` (decorative animation); a
  `sr-only` static sentence is the actual accessible heading content, so
  screen readers get one stable phrase instead of a word that changes
  every 2.6s.
- The Skills constellation nodes are real `<button>`s with
  `onFocus`/`onBlur` mirroring hover, so keyboard users get the same
  highlight-and-reveal interaction as mouse users, plus an `aria-live`
  detail panel.
- Global `:focus-visible` outline (sage) on every interactive element.
- Every frozen palette color was checked against the background for WCAG
  AA contrast; the one color that falls short at small-text size (clay,
  4.41:1) is only ever used for borders/gradient stops in this codebase,
  never as body text — see the contrast table below.

  | Token | Hex | Contrast vs bg | AA (normal text, 4.5:1) |
  |---|---|---|---|
  | text | #F2F0EA | 17.1:1 | pass |
  | text-secondary | #B7B4AA | 9.4:1 | pass |
  | text-muted | #8C8A82 | 5.6:1 | pass |
  | sage | #9CAF88 | 8.3:1 | pass |
  | moss | #8A9A6B | 6.4:1 | pass |
  | clay | #A46A4B | 4.4:1 | pass for large text only (borders/gradients only in this codebase) |

## Deployment

Deploys to [Vercel](https://vercel.com) with zero configuration:

```bash
npx vercel
```

Or connect the GitHub repo in the Vercel dashboard for automatic deploys on
push.

**Before deploying:**
1. Set `NEXT_PUBLIC_SITE_URL` (Vercel project → Environment Variables) to
   the real production URL — metadata, Open Graph tags, and `sitemap.xml`
   all depend on it.
2. Add `public/og.png` (1200×630) and `public/favicon.ico`.
3. Update `data/site.ts` with your real name, links, and social handles.
4. `npm run build` locally once to confirm a clean production build before
   pushing.

Not Vercel-specific: this is a standard Next.js app (`next build` /
`next start`), so it runs the same on any Node host, Docker, or other
platform that supports the Next.js runtime.
