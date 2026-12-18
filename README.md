# OSSIVARA Website

The marketing website for **OSSIVARA** — an open-source, script-to-video workspace for creators and developers.

Built with **Next.js 16 (App Router)**, **Tailwind CSS**, and **TypeScript**. Design tokens match the OSSIVARA design system exactly.

## Quick Start

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (standalone output)
npm run start   # run built server
```

## What's Included

- Hero, Demos, How It Works, Pipelines, FAQ, Changelog, CTA, Footer sections
- Right-side changelog drawer with URL routing (`/patchname`) and copy-link
- Scroll-spy left rail navigation
- Floating back-to-top button
- Dark theme with primary accent (#4cd6fb)

## Project Structure (minimal)

```
src/app/           # Next.js pages (layout, globals, home)
src/components/    # UI: layout/* + sections/*
src/lib/constants.ts   # All content data (typed)
public/favicon.svg     # Project logo (64×64)
```

## Deploy

`next.config.mjs` outputs `standalone` — copy `.next/standalone` + `.next/static` + `public/` to any Node host.