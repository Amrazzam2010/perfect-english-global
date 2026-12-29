# 03 — UI/UX Blueprint · Perfect English

**PERFECT ENGLISH — Learn · Practice · Improve · Achieve**
*Global AI-Powered English Learning & Assessment Platform*
Prepared by Mr. Amr Azzam · AI in Education Academy · Version 2.0 · 29 December 2026

> Design rule: take the content of reference products and be creative in design — academy identity first, never a copy of another app. Every screen must work on a phone first, with no clipping, no empty buttons, and honest labels for anything not yet live.
>
> Status legend: ✅ live in the current app · 🟡 prepared · 🔄 in progress · ⚪ planned.

---

## 1. Brand and visual identity

- **Identity:** AI in Education Academy — HQ logo top-right, white robot top-left, equal height and margins, neither dominates. Handwritten "Mr. Amr Azzam" signature asset (never retyped) as the last element at the very bottom, above the teal/gold strip; its color rotates gold/teal/light-teal/gradient.
- **Colors:** navy `#0B2455`, gold `#F5B800`, teal `#17A9B8`/`#0E8895`, light teal `#8FD8E0`, orange `#F28C28`, red `#D02020`, white/`#EEF2FB`. Dark premium surfaces for speaking/voice screens; light surfaces for reading and reports.
- **Typography:** Noto Sans/Kufi Arabic for Arabic UI; large, readable English for learning content. Learning content is always English; Arabic is interface/help only.
- **Contact block:** appears once below the cover — navy/teal gradient, gold border, «في حالة وجود أي ملاحظة التواصل على الواتساب», number **056 450 150 5** in large bold colored parts on a gold capsule beside a clean phone image, whole block a WhatsApp link.
- **Characters:** Mr Amr 👨‍🏫 (default, wise/encouraging), Hamza 🤖, Sara 👩, Mohamed 🧑, Lama 👧, Lara — consistent avatars across conversation, tutor, and league.

## 2. UX principles

1. **Next best action first** — the home screen answers "what do I do now, and why" from real data (due review, weakest skill, repeated errors), never a random menu.
2. **Evidence over decoration** — every score shows its basis; every estimate is labelled a training estimate; simulated data is labelled simulated.
3. **No dead ends** — every button works or explains its fallback (mic → record/playback → typed answer; print → download/open).
4. **One-thumb mobile** — touch targets ≥44px, bottom navigation in practice flows, hidden app map («☰ خريطة التطبيق») instead of a permanent crowded nav.
5. **Progress you can see** — XP, streak, mastery bars, and pre/post improvement evidence; motivation never masquerades as CEFR level.
6. **Arabic-first guidance, English-first learning** — instructions and help in the chosen UI language; questions and content in English.

## 3. Information architecture

Seven hubs organize all 40 sections; nothing is deleted (Document 01 §3). The app map is hidden by default and opens from a fixed toggle; choosing a section closes it; the current section stays visible. Home is a compact dashboard: level, Personal Learning Intelligence panel, daily plan, streak/XP, continue-learning, section grid with real counts.

## 4. Screen inventory by portal

### Learner Portal ✅
- **Home / Student Learning Hub:** PLI panel (level, strengths, weaknesses, repeated errors, unmastered words, today plan, weekly report), improvement-evidence card, section grid.
- **Journey 2.0:** goal, target level/date, daily minutes, diagnostic, next best action, mastery map, 7-day plan, A1–C2 timeline.
- **MVP Dashboard:** lesson overview, six skill scores, total-progress ring, correct answers, streak, notes, review-lesson from weakest skill.
- **Learning Insights:** XP target with wave chart, recent activity, quests, badges, mastery goals, engagement analysis — real data only, past days shown as "—" until tracked.
- **Placement:** adaptive test, result with level rationale and plan.
- **CEFR Path:** level map A1–C2, can-do outcomes, dialogue units with comprehension questions from the dialogue itself.
- **Conversation / Voice Tutor:** chat bubbles, scenario steps with hints, large mic with live waveform, 90s listening timer, instant feedback card /100 with a more natural/polite alternative, pronunciation analysis (total, pronunciation, intonation, fluency, completeness, colored word tiles).
- **Speaking Lab:** shadowing with sentence highlight, pronunciation coach, tongue twisters, stress/intonation.
- **Reading/Listening:** sentence-by-sentence highlight, play/pause/resume/stop, speeds, US/UK voice, hide-text, script hidden until tapped, tap-dictionary → SRS.
- **Writing / Grammar Tutor:** error-type summary bar, highlighted errors in text, Original/Corrected toggle, fix-one-error flow with save-feedback and see-answer, estimated score range.
- **Assessment:** STEP/IELTS mocks with timers, IELTS Speaking Examiner (one question at a time, cue card, per-criterion evidence), student assessment report with skill bars and recommended actions.
- **Gamification:** winding path, hearts (optional, never blocking), quests, shop, league, lightning round, match pairs, story chat.
- **Account & Sync 🟡:** email-link login, sync status, class join code, parent-report link, backup/restore, privacy page.

### Teacher Portal ✅ locally / 🟡 real data
Class list and join codes, student roster, assign lessons/tests, per-student report (level, XP, streak, mastered/difficult, SRS due, weaknesses), error analysis, feedback composer, individual/group reports with print/copy/WhatsApp. Demo data is labelled until cloud activation.

### Institution Portal 🟡/⚪
Teacher and class management, license seat allocation, aggregate reports, permission matrix, content management.

### Admin Portal ⚪
Content management with review-status workflow, accounts, levels, usage monitoring, system settings, subscriptions later, KPI dashboard, AI policy & testing dashboard with live device self-check.

## 5. Key flows

- **Onboarding:** welcome (spoken name «مستر عمرو عزام») → goal → placement → personal plan → first next-best-action. Skippable placement leaves level "unmeasured", never guessed.
- **Daily loop:** due SRS review → weakest-skill training → repeated-error lesson → unmastered words → quest/XP → tomorrow's plan.
- **Speaking loop:** listen → shadow → record → instant feedback → pronunciation analysis → save difficult items to SRS.
- **Writing loop:** write → error summary → fix errors one by one → compare original/improved → error tags to memory → targeted lesson.
- **Improvement loop:** baseline parallel task → training period → post task → gain per skill → why (activities between) → next step → re-measure in a week.
- **Teacher loop:** create class → share code → assign → monitor errors → feedback → report to student/parent.

## 6. Component system

Cards with clear borders and stable per-section colors; category pills; progress bars and rings; skill-score rows; feedback cards (score /100 + specific notes + better alternative); error-highlight chips by type; waveform visualizer; chat bubbles with listen buttons; checklist cards with «✅ حفظ تقدمي»; empty states that explain the next action instead of showing blank boxes; toasts that never block. Multiple-choice letters sit in a separate fixed circular badge with a clear gap from the word. Icons are inline SVG; no external images; mind maps/timelines/flowcharts are lightweight SVG.

## 7. Responsive and device rules

- Mobile-first at 360px and 390px verified with zero horizontal overflow; tablet and desktop widen grids, never stretch text lines.
- iPhone Safari is a first-class target: hosted same-origin audio (online TTS refused by iOS), mic diagnostics panel (secure context, recognition availability, permission state, WhatsApp-preview detection, step-by-step Safari settings), record/playback fallback, install card (Share → Add to Home Screen).
- Android Chrome: install prompt, recognition follows chosen accent en-US/en-GB.
- Weak connections: single-file offline capability today; PWA caching in the platform; audio prefetched and cached.
- Print/PDF: clean student sheet ≤4 pages with download/open fallback where `window.print()` is blocked.

## 8. Accessibility — WCAG 2.2 AA target

Visible `:focus-visible`, full keyboard navigation, screen-reader labels on every control (zero unlabelled buttons in audits), contrast-checked palette, touch targets ≥44px, `prefers-reduced-motion` respected, fieldset/labels and `aria-live` on assessment panels, alt text on meaningful images. Current state: foundations implemented ✅, full audit pending 🔄 — no conformance claim until audited.

## 9. Internationalization

Arabic/English UI first (RTL/LTR fully mirrored), then additional UI languages via a key-based dictionary (migrating ~979 inline `L(ar,en)` sites gradually). Learning content stays English in every locale; vocabulary translations are per-locale, optional, and off by default. Accent choice (US/UK) affects voice, hosted audio where covered, spelling variants, and pronunciation targets, and accepts the opposite spelling in answers.

## 10. Design acceptance checks

Every release: screenshot review at 390px for changed screens, click audit with zero empty/dead buttons, overflow check at 360/390px, mic and audio check on iPhone Safari path, honest-status label check (nothing 🟡 presented as live), and brand check (logo/robot/signature placement, phone block once).
