# Perfect English — Global Platform

**PERFECT ENGLISH — Learn · Practice · Improve · Achieve**
*Global AI-Powered English Learning & Assessment Platform*
Prepared by Mr. Amr Azzam · AI in Education Academy

> Mission: To empower learners worldwide to communicate confidently in English through personalized learning, intelligent assessment, and measurable progress.

This repository is the new global platform (modular monolith: Next.js + TypeScript + Tailwind, NestJS, PostgreSQL + Prisma, provider-independent AI Gateway). The public remote is https://github.com/Amrazzam2010/perfect-english-global and GitHub Pages is https://amrazzam2010.github.io/perfect-english-global/. The current live app repository (Perfect-English-) remains the reference version and is never deleted.

## Master documents (read first)

1. [01 — Master PRD](docs/01-master-prd.md) — all features and requirements
2. [02 — Technical Architecture](docs/02-technical-architecture.md) — technology, database, security
3. [03 — UI/UX Blueprint](docs/03-ui-ux-blueprint.md) — all screens and flows
4. [04 — Assessment Framework](docs/04-assessment-framework.md) — measurement, CEFR, calibration

## Structure

```
index.html      Vite entry (Web/PWA, mobile-first)
package.json    root scripts: dev / build / test
tsconfig.json   TypeScript (strict)
vite.config.ts  Vite (base ./ for GitHub Pages)
src/
  app/          App shell (header, nav, RTL/LTR)
  core/         state, storage adapter, error handling
  modules/      learning modules registry
  services/     service layer (storage, …)
  data/         CEFR and content data
  i18n/         Arabic/English messages
  styles/       design tokens (academy identity)
tests/          node:test suites
docs/           master documents + DECISIONS + iPhone QA
scripts/        check.sh (test + build)
.github/workflows/  build, test, GitHub Pages deploy
apps/web        Next.js portals (preserved platform scaffold)
apps/api        NestJS modular monolith (preserved)
apps/shell      original Sprint 1 shell (preserved)
packages/       contracts, assessment, cefr, ui
content/        content audit
infra/          docker-compose
```

## Binding rules

- Preserve all existing content and sections; rebuild architecture, assessment, and learning experience from the foundation.
- No API keys in browser code, ever — AI keys are server secrets only.
- Every automated result is a labelled training estimate until calibrated against independent human raters.
- Never convert an average of percentages into a CEFR level.
- No student data for model training without legal basis and explicit consent.
- No content enters the global version without quality review.

## Build and test (canonical: repository root)

The root Vite app is the approved build entry point. `apps/shell` is preserved Sprint 1 history only; do not build or test from there. From the repository root:

```bash
npm ci
npm test
npm run build
npm run preview
```

`npm run build` type-checks and produces `dist/index.html`. GitHub Actions (`.github/workflows/pages.yml`) runs the same root commands — `npm ci`, `npm test`, `npm run build` — then deploys `dist/` to GitHub Pages.

## Sprint 1 (executed)

Day 1 repository/decisions · Day 2 Vite+TypeScript+CSS tokens · Day 3 App Shell (header/logo/nav/main, RTL/LTR) · Day 4 Local Storage Adapter + state + error handling · Day 5 build & tests producing `dist/index.html` · Day 6 GitHub Actions Pages workflow (`.github/workflows/pages.yml`) · Day 7 iPhone QA checklist (`docs/IPHONE-QA.md`).
