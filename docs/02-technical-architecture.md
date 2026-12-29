# 02 — Technical Architecture · Perfect English

**PERFECT ENGLISH — Learn · Practice · Improve · Achieve**
*Global AI-Powered English Learning & Assessment Platform*
Prepared by Mr. Amr Azzam · AI in Education Academy · Version 2.0 · 29 December 2026

> Architecture principle: **Modular Monolith**, not microservices on day one. One deployable unit with strict module boundaries; voice/AI services are extracted later only when a proven scaling need exists. Technology choices are initial choices judged by maintainability, security, scalability, and no vendor lock-in — not fixed conditions.
>
> Status legend: ✅ live · 🟡 prepared, activates on deployment/accounts · 🔄 in progress · ⚪ planned.

---

## 1. Current state (honest)

- **Live product:** single-file web app (40 sections, ≈1.35 MB) on GitHub Pages — https://amrazzam2010.github.io/Perfect-English-/ — plus standalone HTML/ZIP and a Muse Space. Hosted audio as same-origin `.b64` text files (≈11.8k files) because iOS refused online TTS audio; device speech fallback labelled honestly.
- **Modular source:** `perfect-english-app/` — `src/auth|dashboard|learning|assessment|speaking|vocabulary|writing|analytics|admin|data|styles`, build script producing the identical single `index.html` for GitHub/offline, structural tests, quality/security gate, click audit. ✅
- **Platform scaffold:** `perfect-english-platform/` — 55 files, structure/security tests green, zero secrets; full `npm install`/build verification pending first install 🔄.
- **Prepared, not live:** AI gateway Worker and Supabase cloud accounts (below) 🟡. Local storage is the default until activation; the UI says so.

## 2. Target stack

| Layer | Choice | Why |
|---|---|---|
| Frontend | Next.js + TypeScript + Tailwind CSS | Responsive web first, PWA, then mobile without rebuilding learning logic |
| Backend | NestJS (modular monolith) | Module boundaries mirror product engines |
| Database | PostgreSQL + Prisma | Relational integrity for classes, attempts, licenses |
| Auth | Auth.js abstraction, replaceable by a specialized provider | No lock-in; Magic Link today in cloud design |
| Storage | S3-compatible object storage, signed URLs | Audio/media, exports, backups |
| AI | Provider-independent **AI Gateway** | Swap OpenAI/Groq/Gemini-class providers by configuration; key server-side only |
| Deployment | Cloud, Docker + docker-compose (Postgres/MinIO locally), GitHub Actions CI | Reproducible environments |
| Observability | Sentry + OpenTelemetry hooks | Errors, traces, performance budgets |
| Monitoring/backup | Health endpoints, scheduled backups, restore drills | Part of cloud infrastructure, not an afterthought |

Clients: Web · PWA · iOS · Android — one learning logic, shared contracts (`@pe/contracts`).

## 3. Portals and engines

**Portals:** Learner (profile, placement, dashboard, learning plan, achievements, favorites, review, progress reports, device sync) · Teacher (classes, add students, assign lessons/tests, performance, error analysis, feedback, individual/group reports) · Institution (teachers, classes, licenses, aggregate reports, permissions, content) · Admin (content, accounts, levels, usage monitoring, system settings, subscriptions later).

**Core engines:** CEFR · AI Tutor · Speaking · Writing · Reading · Listening · Vocabulary · Assessment · Analytics · Gamification. Every existing section maps to exactly one engine and one portal (mapping table lives in the app's Platform Architecture page); hubs organize, nothing is deleted.

**Cloud infrastructure & security layer:** API · Database · Authentication · AI Gateway · Security · Storage · Monitoring · Backup — all marked "prepared" in the UI until activated.

## 4. Module boundaries (modular monolith)

`learners · teachers · institutions · admin · cefr · assessment · speaking · writing · analytics · gamification · ai-gateway · storage`

- Modules communicate through typed contracts, never by reaching into another module's tables.
- Assessment scoring logic is isolated and versioned, so calibration changes are auditable (Document 04).
- Content is data, not code: every item carries metadata (§6) and moves to the database by additive tagging — no section or question is deleted in migration.

## 5. Database design (PostgreSQL / Prisma)

Core entities in the scaffold schema:

| Entity | Purpose |
|---|---|
| User / Profile | Role: student, teacher, parent, admin; CEFR level, goal, preferences |
| Institution / Class / ClassMember | Schools/centers, classes with join codes, membership |
| License / Subscription | Institution seats; subscriptions later |
| ContentItem | Migrated learning content with full metadata (§6) |
| Assignment | Teacher-assigned lessons/tests with due dates |
| Attempt | Every assessed response: item, answer, score, evidence, engine version |
| Progress | Per-learner summary + JSON state + version for sync merge |
| ErrorProfile | Repeated error categories with real examples |
| Favorite / Achievement | Saved items; XP, badges, streaks (motivational, never CEFR evidence) |
| ParentLink | One-time token, SHA-256 hash only, 90-day, revocable |
| AuditLog | Who did what, for institutional accountability |
| Event | Learning events feeding analytics and KPIs |

**Sync rule (binding):** merging never deletes progress — XP/streak/level take the maximum, tasks/words/SRS/errors take the union. Unit-tested in the current app.

**Row Level Security:** enabled on all tables; students see only their own data, teachers only their own classes, institutions only their own scope; a trigger prevents student self-promotion to teacher/admin. Cross-student leakage is a launch-blocking test.

## 6. Content metadata schema

Every content item, before entering the global version:

`Content ID · CEFR Level · Skill · Learning Outcome (can-do) · Difficulty (target + empirical) · Correct Answer · Explanation · Audio/Media refs · Review Status (draft/reviewed/calibrated) · Version · Source · Error tags`

No content migrates to the global version without quality review and academic approval.

## 7. AI Gateway

Architecture: **Client → AI Gateway (server) → model provider.** API keys exist only as server secrets; zero keys in browser code is enforced by the quality/security gate.

Endpoints (prepared in the Worker, 🟡 until deployed): `POST /chat` CEFR-adapted conversation with separate correction, new words, error tags · `POST /correct` · `POST /lesson` from error memory · `POST /writing` four-criteria assessment with sentence corrections and rewrite · `GET /health`.

Guardrails: CORS restricted to the app origin, per-IP rate limits, daily caps, token caps, input/history trimming, error memory stored on the student device and sent per message (no server database for chat), announced fallback to rule-based mode on failure. The UI labels rule mode honestly: "not cloud AI yet".

Privacy on activation: conversation text is sent to the model provider — the privacy page must be updated before go-live, and student data is never used to train models without legal basis and explicit consent.

## 8. Security and privacy engineering

- **OWASP ASVS 5.0.0** as the verification reference: authentication, access control (RLS + API checks), input validation, output encoding, secrets management, logging without sensitive data, dependency hygiene, penetration test before global launch.
- **Minors and voice:** age-appropriate consent flows, parent/teacher permissions scoped narrowly, voice recordings protected, retention limits, account/data deletion.
- **Data protection:** privacy by design, minimization, purpose limitation, transparency, limited retention, legal review per market (Saudi first).
- **Quality gate in CI:** no browser keys/JWTs, no `eval`/`document.write`, external-host allowlist, training-estimate labelling present, size budget, alt text, reduced-motion, visible focus.

## 9. Testing strategy (five suites, launch-gating)

1. **Functional** — structural tests, click audit (hundreds of buttons, zero empty/dead), 390px/360px overflow checks. ✅ current app
2. **Performance** — size budget ✅; real-iOS startup measurement 🔄 required.
3. **Security** — gate green ✅; RLS leakage tests and pen test before cloud/global launch 🟡.
4. **Educational Validation** — calibration against independent human raters 🟡 (Document 04).
5. **Cross-device** — iPhone Safari, Android Chrome, desktop Chrome/Safari/Edge, tablets, weak internet; in-app live self-check on the user's own device ✅.

## 10. Migration plan (Strangler, reversible)

1. Current single-file app stays live and keeps receiving content; it is the reference version and is never deleted.
2. Content inventory → metadata tagging → import to PostgreSQL; counts verified against the 29 Dec 2026 audit.
3. New platform serves portals/accounts first; learning engines move module by module behind contracts.
4. Hosted audio moves to S3-compatible storage with signed URLs; `.b64` route retired only after iOS verification.
5. Each step reversible; students keep the permanent link working throughout.

## 11. New repository structure (prepared locally, no remote yet)

```
perfect-english-global/
├── apps/
│   ├── web/            # Next.js + TypeScript + Tailwind (Learner/Teacher/Institution/Admin)
│   └── api/            # NestJS modular monolith
├── packages/
│   ├── contracts/      # shared types between web/api/mobile
│   ├── assessment/     # scoring engines, versioned
│   ├── cefr/           # outcomes, can-do, content metadata schema
│   └── ui/             # design system (Document 03)
├── docs/
│   ├── 01-master-prd.md
│   ├── 02-technical-architecture.md
│   ├── 03-ui-ux-blueprint.md
│   └── 04-assessment-framework.md
├── content/            # migrated content exports + audit
├── infra/              # docker, CI, deployment, monitoring, backup
└── tests/              # functional, security, educational, cross-device
```

The old repository remains untouched as the reference version. Creating the remote repository is a separate, explicit decision by Mr. Amr.

## قرارات التنفيذ الملزمة (2026-12-29)

- **المنتج:** Perfect English Global للمتعلمين والمعلمين والمؤسسات، بمطور واحد بمساعدة الذكاء الاصطناعي وميزانية Lean (تقليل الخدمات المدفوعة).
- **الاستضافة:** GitHub Pages في البداية؛ الإصدار الأول Web/PWA مع الحفاظ على قابلية التوسع.
- **المعمارية:** Modular Monolith مقسّم إلى وحدات — لا Microservices ولا بنية سحابية مكلفة من اليوم الأول.
- **البيانات:** Local-first ثم Cloud Sync اختياري؛ الذكاء الاصطناعي عبر Server-side Gateway عند تفعيله فقط.
- **التجربة:** Mobile-first، وجهاز التطوير والاختبار الأساسي iPhone 15 Pro Max.
- **المحتوى والتقييم:** الاحتفاظ بالمحتوى الحالي بالكامل، وتطوير محركات تقييم قابلة للتحقق.
