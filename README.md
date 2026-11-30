# Ayush Tikone · Portfolio

Personal site of **Ayush Tikone, AI Engineer** (agentic RAG, LLM systems, document intelligence).

**Live:** https://ayush-tikone.vercel.app

<img src="static/og.png" alt="Portfolio preview" width="720" />

## What's inside

- **Hero 3D scene:** an "embedding space" in Three.js. Clustered points stand in for document chunks, and a query point hops between clusters while top-k nearest-neighbour links fire, i.e. vector search drawn live. It loads lazily after the first user interaction, is capped at 50 fps, pauses off-screen, and falls back to a static gradient (no WebGL, software GL or reduced motion).
- **RAG trace card:** an illustrative walk through the retrieval pipeline (embed → hybrid search → rerank → adaptive-k → verify citations).
- **Content:** every number comes from my resume or from the projects' committed, re-runnable evals. All of it lives in [`src/lib/content.ts`](src/lib/content.ts).
- **Quality:** prerendered static HTML, inlined CSS, light and dark themes, keyboard and screen-reader friendly, responsive down to 375 px, schema.org `Person` JSON-LD, Open Graph card, and security headers in [`vercel.json`](vercel.json).

## Stack

SvelteKit 3 (Svelte 5 runes) · Tailwind CSS 4 · Three.js · TypeScript · Vercel

## Develop

```bash
npm install
npm run dev        # http://localhost:5173
npm run check      # type-check
npm run build      # static site in build/
```

Regenerate the social card with `node scripts/make-og.mjs` (requires Playwright).

## Deploy

Import the repo in Vercel. `vercel.json` sets the build (`npm run build`, output `build/`), so no other configuration is needed.
