# 01 — Master PRD · Perfect English

**PERFECT ENGLISH — Learn · Practice · Improve · Achieve**
*Global AI-Powered English Learning & Assessment Platform*
Prepared by Mr. Amr Azzam · AI in Education Academy · Version 2.0 · 29 December 2026

> **Mission:** To empower learners worldwide to communicate confidently in English through personalized learning, intelligent assessment, and measurable progress.
>
> **Strategic decision:** لن نطوّر تطبيقًا تعليميًا عاديًا؛ سنعيد بناء Perfect English ليصبح منصة عالمية متكاملة لتعليم اللغة الإنجليزية وتقييمها وإدارة التعلم. نحتفظ بالمحتوى والميزات التعليمية الموجودة، ونعيد بناء البنية التقنية ونظام التقييم والتجربة التعليمية من الأساس.
>
> **Success criterion (binding):** المنصة يجب أن تثبت أن الطالب تحسّن فعلًا، ولماذا تحسّن، وما الخطوة التعليمية التالية التي يحتاجها. لا يُقاس النجاح بعدد الصفحات أو الأسئلة.

**Status legend used in all four master documents:** ✅ live in the current app · 🟡 prepared, activates on deployment/accounts · 🔄 in progress · ⚪ planned. Nothing marked 🟡/⚪ may be presented to users as live.

---

## 1. Problem and opportunity

English learners — especially Arabic speakers — face fragmented tools: a vocabulary app here, a quiz app there, no trustworthy measurement of progress, and automated scores that inflate results without evidence. Teachers lack class-level error analysis; institutions lack a CEFR-mapped system with defensible assessment. Perfect English answers with one platform: personalized learning, intelligent assessment, and measurable progress, designed for Arabic-speaking learners first and global expansion after.

Market positioning — learn from strengths, copy no single product, claim no partnership or accreditation: Cambridge-style assessment quality, Oxford-style content progression, Duolingo-style interaction and motivation, ELSA-style pronunciation training, British Council-style learner experience. The differentiator is an **independent, verifiable Assessment Framework** (Document 04).

## 2. Audiences and packages

| Audience | Who | Core value | Package direction |
|---|---|---|---|
| **Learners** | Students and self-learners, all levels A1–C2, beginners to exam candidates (IELTS/STEP/interview) | Personal plan, speaking/writing feedback, proof of improvement | Free / Plus / Exam Pro / Live lessons |
| **Teachers** | Teachers, trainers, training centers | Classes, assignments, error analysis, individual/group reports | Teacher / Center |
| **Educational Institutions** | Schools, institutes, universities | Licenses, aggregate reports, permissions, content management | Institution |
| Parents (supporting) | Guardians of younger learners | Safe progress report link, no account needed | Included |

Product Owner: **Mr. Amr Azzam** — vision and decisions. Team roles (one person may hold several early, with review separated from production): Technical Lead, Full-stack Developer, UI/UX Designer, ELT Academic Lead, Assessment Specialist, AI Engineer, QA Engineer.

## 3. Product structure — seven hubs, nothing deleted

All existing sections are preserved; hubs organize and link only.

1. **Student Learning Hub** — home dashboard, Personal Learning Intelligence, Journey 2.0, daily plan, Learning Insights, MVP dashboard.
2. **AI Personal Tutor** — six characters (Mr Amr 👨‍🏫 default, Hamza 🤖, Sara 👩, Mohamed 🧑, Lama 👧, Lara), conversation, voice tutor, roleplay, adaptive next step.
3. **Speaking Lab** — shadowing, pronunciation coach, tongue twisters, voice tutor, speech analyzer, stress/intonation.
4. **Assessment Centre** — placement, IELTS/STEP mocks, IELTS Speaking Examiner, Writing Assessor, Grammar Tutor, improvement evidence, KPI and policy pages.
5. **CEFR Learning Path A1–C2** — dialogues, grammar, reading, vocabulary, writing, listening per level with can-do outcomes.
6. **Progress Analytics** — mastery map, weekly snapshots, teacher report, KPI dashboard.
7. **Teacher Dashboard** — classes, assignments, reports (live locally today; real class data after cloud activation 🟡).

Four portals sit above the hubs: **Learner / Teacher / Institution / Admin** (Document 02 §3, Document 03 §4).

## 4. Feature inventory and honest status (40 sections)

Content counts below are the 29 Dec 2026 recount from live app data, not earlier claims.

| Area | Content / feature | Status |
|---|---|---|
| Placement | 206-item bank, adaptive 24-question A1–C1 test, level + plan | ✅ |
| Conversation | 306 topics, 6 characters, roleplay scenarios | ✅ |
| Voice Tutor | Scenario chat, waveform, 90s listening timer, instant feedback /100, polite alternative | ✅ |
| Shadowing | 600 sentences (100 × A1–C2), hosted US audio, GB where covered | ✅ |
| Pronunciation | 12 sounds for Arabic speakers, IPA, mic match %, analysis dashboard | ✅ |
| Tongue twisters | 500, 10 sound categories, difficulty levels | ✅ |
| Vocabulary | 2,570 entries / 2,568 unique (C2 only 121 ⚠️), SRS review | ✅ |
| Grammar | 60 lessons (10/level), Grammar Tutor error-by-error fixing | ✅ |
| Reading | 40 stories, listen-with-highlight, tap dictionary → SRS; **no C2 stories ⚠️** | ✅ |
| Writing | 128 tasks, writing coach, 4-criteria assessor (cloud 🟡, rule check ✅) | ✅/🟡 |
| Speaking prompts | 240; Interview track 48 questions + mock + STAR builder | ✅ |
| Beginners | A–Z, tracing, 3/4/5-letter words, sentences, matching | ✅ |
| STEP | 356 items, 3 timed mocks 100q/120min, training simulation labelled | ✅ |
| IELTS | Mocks from **3 base objects** (earlier "10 mocks" claim corrected ⚠️), Speaking Examiner rebuilt scoring | ✅ |
| Gamification | Path, XP/gems, quests, streak freeze, badges (12), league (simulated, labelled) | ✅ |
| Personal Learning Intelligence | Level, strengths/weaknesses, repeated errors, unmastered words, today plan, weekly report | ✅ |
| Improvement evidence | Parallel pre/post tasks, why improved, next step | ✅ |
| AI tutor (cloud) | Worker gateway: chat/correct/lesson/writing; key server-only | 🟡 deploy pending |
| Accounts & sync | Supabase design, RLS, classes, parent report, merge-never-deletes | 🟡 project pending |
| Institution/Admin portals | Designed and scaffolded in platform repo | 🟡/⚪ |
| Native iOS/Android | After responsive web/PWA; same learning logic | ⚪ |

**Language rule (binding):** all questions, topics and learning content are fully English regardless of UI language. Arabic appears only in interface labels/help when Arabic UI is selected, and vocabulary Arabic meanings behind an optional toggle, off by default.

## 5. Global MVP — Release 1.0 scope

Not everything at once. Five strong fundamentals: (1) CEFR Path + Placement, (2) Speaking Lab, (3) Assessment Framework, (4) Teacher Dashboard, (5) Accounts/Sync/Privacy/Security.

Scope checklist — *a scope list, not proof of completion; each item carries its honest status in §4*: student/teacher accounts · placement A1–C2 · personal learning dashboard · four skills system · AI Speaking Tutor · AI Writing Assistant · assessment and error analysis · teacher dashboard · student progress reports · cloud save/sync · Arabic/English UI · responsive iPhone/Android/computer.

Gradual launch: **Beta 1** selected students/teachers → **Beta 2** schools and training centers → **Release 1.0** public → **1.1** improvements from usage data → **2.0** expanded services and markets. The platform is **not globally ready** until it passes performance, security, and educational-assessment validation.

## 6. Execution phases (order, not a fixed timeline)

Proposals are executed as given, as fast as possible; week ranges are an effort reference only (≈24 weeks), never a commitment.

1. Discovery & Product Design ✅ — this PRD set, feature inventory, journey maps, wireframes, acceptance criteria.
2. Architecture & Foundation 🔄 — modular monolith scaffold (Document 02).
3. Core Platform Development 🟡 — portals, accounts, sync.
4. Learning & Assessment Engines 🔄 — CEFR framework, five assessment engines.
5. AI Integration 🟡 — speaking examiner, writing assessor, personal tutor, pronunciation, adaptive learning.
6. Testing & Validation 🔄 — functional, performance, security, educational, cross-device.
7. Global Launch ⚪ — gradual, gated by §5.

Roadmap phases in parallel: Phase 1 Quality & Foundation → Phase 2 AI Integration → Phase 3 Professional Platform → Phase 4 Global Expansion (multilingual, WCAG 2.2 AA, data protection, global brand).

## 7. KPIs — measured after a real baseline

No invented success percentages before baseline data exists.

| KPI | What it measures | Measurable today |
|---|---|---|
| Learning Gain | Actual skill improvement, pre/post parallel tasks | ✅ locally |
| Completion Rate | Course/path completion | 🟡 needs cohort data |
| Weekly Active Learners | Active users per week | 🟡 needs cloud |
| Speaking Improvement | Oral performance over time | ✅ locally |
| Assessment Reliability | Agreement with independent human raters | 🟡 calibration pending |
| Teacher Adoption | Teacher usage | 🟡 needs cloud |
| Student Retention | Learners who stay | 🟡 needs cloud |
| Platform Performance | Speed and stability | ✅ device checks |

## 8. Non-functional requirements

- **Privacy & minors:** age-appropriate consent, teacher/parent permissions scoped to their own students, retention and deletion policy, voice-recording protection, **no training models on student data** without legal basis and explicit consent.
- **Accessibility:** WCAG 2.2 AA target — keyboard navigation, contrast, screen readers, touch targets ≥44px. No conformance claim before full audit.
- **Security:** OWASP ASVS 5.0.0 as verification reference; no API keys in browser code, ever.
- **Data protection:** privacy by design, data minimization, purpose limitation, transparency, limited retention, legal review per market (Saudi requirements first).
- **Performance/devices:** iPhone Safari, Android Chrome, desktop Chrome/Safari/Edge, tablets, weak connections. Current single-file app ≈1.35 MB within a 1.6 MB budget; real-iOS measurement still required 🔄.
- **Honesty:** every automated result is a labelled training estimate with evidence and limits until calibrated against qualified human examiners. No implied endorsement or accreditation by Cambridge, Oxford, British Council, IELTS, or the Council of Europe; their frameworks are design references only.

## 9. Acceptance criteria (summary; per-feature in Discovery pack)

- A learner can place, receive a plan, train the weakest skill, and see pre/post evidence with a next step.
- No empty/dead buttons; click audit clean at 390px and 360px; no horizontal overflow.
- Speaking pronunciation is assessed only from actual microphone audio, else "not assessed from text".
- No percentage average is ever converted directly into a CEFR level.
- Teacher sees only own classes; no student data leaks to another student (RLS-tested before cloud launch).
- Existing content migrates with metadata and quality review; nothing is deleted and nothing enters the global version without quality review.

## 10. Open decisions and blockers

- Cloudflare + model provider account (Mr. Amr) to activate AI tutor/writing 🟡.
- Supabase project to activate accounts/sync/teacher data 🟡.
- Bandwise early-access approval pending; one sample essay to test on approval.
- Content gaps to close: C2 stories (0), C2 vocabulary (121 → ≥400), IELTS mock bases (3 → rebuild), C1 vocabulary inflation review.
- New GitHub repository: structure prepared locally; remote creation awaits Mr. Amr's go-ahead. The current repository stays as the reference version and is never deleted.

## قرارات التنفيذ الملزمة (2026-12-29)

| البند | القرار |
|---|---|
| المنتج | Perfect English Global |
| الجمهور | المتعلمون والمعلمون والمؤسسات (Learners / Teachers / Institutions) |
| فريق التطوير | مطور واحد بمساعدة الذكاء الاصطناعي |
| الاستضافة | GitHub Pages في البداية |
| الميزانية | Lean — تقليل الخدمات المدفوعة |
| واجهة الاستخدام | Mobile-first |
| جهاز التطوير الأساسي | iPhone 15 Pro Max |
| المحتوى الحالي | الاحتفاظ به بالكامل |
| التقييم | تطوير محركات تقييم قابلة للتحقق |
| الذكاء الاصطناعي | Server-side Gateway عند تفعيله (لا مفاتيح في المتصفح) |
| البيانات | Local-first ثم Cloud Sync اختياري |
| الإصدار الأول | Web/PWA مع الحفاظ على قابلية التوسع |
| المعمارية | Modular Monolith — لا Microservices ولا بنية سحابية مكلفة من اليوم الأول |
