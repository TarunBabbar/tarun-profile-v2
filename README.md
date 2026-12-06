# Tarun Kumar Babbar — Portfolio v2

A full visual rewrite of [tarunkumarbabbar.com](https://www.tarunkumarbabbar.com/) with the
same content and a deliberately different interface: dark editorial layout, oversized
serif display type, acid accent, asymmetric grids and index-style lists instead of the
original soft cream cards.

## What is here

- **Seven routed pages** — Home, About, Apps, Skills, Career, Interests, Contact.
- **Same data** — profile, 18+ year timeline, 11 AI systems and frameworks, six skill
  groups, six roles with both agentic pipelines, interests and contact links.
- **Command search** — `Ctrl/Cmd + K` searches pages, systems, skills and social links.
- **Responsive** — a full-screen mobile menu, stacked editorial layout, reduced-motion
  support.

## Stack

| Layer | Choice |
|---|---|
| Framework | Angular 22, standalone components, signals, zoneless |
| Styling | Tailwind CSS 4 + a small design system in `src/styles.css` |
| Type | Fraunces (display), Inter Tight (body), JetBrains Mono (labels) |
| Tests | Vitest via the Angular unit-test builder |
| Hosting | Static build, `vercel.json` included |

## Run it

```bash
npm install --include=dev
npm start              # http://localhost:4200
npm run build          # dist/tarun-profile-v2/browser
npm run test:ci        # Vitest, single run
```

The `--include=dev` matters when `NODE_ENV=production` is set in the shell, otherwise npm
skips the Angular CLI and the build cannot run.

## Structure

```
src/app/
  data/profile.ts          the single source of truth for all content
  layout/                  site header, mobile menu, footer
  shared/                  reveal directive, command palette
  pages/                   home, about, apps, skills, career, interests, contact
  app.routes.ts            lazy-loaded routes
  app.config.ts            router, in-memory scrolling, view transitions
```

Content is defined once in `src/app/data/profile.ts`; the pages only compose it. Update a
role, app or skill there and every route stays in sync.

## Deploy to Vercel

1. Import the project into Vercel.
2. `vercel.json` sets:
   - `installCommand`: `npm install --include=dev`
   - `outputDirectory`: `dist/tarun-profile-v2/browser`
   - an SPA rewrite to `index.html` for direct route loads
3. Deploy. No environment variables are needed.

## Content source

The live site was the source of truth for the copy, links, career details and app cards.
The public profile repository at
[`TarunBabbar/TarunBabbar`](https://github.com/TarunBabbar/TarunBabbar) is an earlier
React + Vite implementation; the live domain is a newer Next.js build. This project is an
independent Angular implementation of the same information.
