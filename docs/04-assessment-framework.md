# 04 — Assessment Framework · Perfect English

**PERFECT ENGLISH — Learn · Practice · Improve · Achieve**
*Global AI-Powered English Learning & Assessment Platform*
Prepared by Mr. Amr Azzam · AI in Education Academy · Version 2.0 · 29 December 2026

> This is the platform's differentiator: an **independent Cambridge-style Assessment Framework** — the move from Quiz App to Assessment Platform. Official criteria are a reference for assessment; the AI is **not** an official examiner, and no result implies endorsement or accreditation by Cambridge, IELTS, the British Council, Oxford, or the Council of Europe.
>
> **Binding rules:** (1) Every automated result is an educational **training estimate** with evidence and limits, validated against samples scored by independent human raters before any reliability claim. (2) **Never** convert an average of percentages directly into a CEFR level — level boundaries come from benchmark tests, statistical calibration, and validity analysis. (3) Pronunciation is assessed only from actual microphone audio, otherwise "not assessed from text". (4) XP and badges are motivation, never evidence of level.
>
> Status legend: ✅ live · 🟡 prepared · 🔄 in progress · ⚪ planned.

---

## 1. CEFR learning framework — a real map, not labels

CEFR (Council of Europe) A1 Beginner · A2 Elementary · B1 Intermediate · B2 Upper Intermediate · C1 Advanced · C2 Proficient — including **online interaction and mediation** from the CEFR Companion Volume, beyond the traditional four skills.

For each level the framework defines: learning outcomes · can-do statements · vocabulary range · grammar competencies · listening, reading, speaking, and writing competencies · assessment tasks · observable mastery evidence. Every lesson shows its outcomes, target vocabulary/grammar, level rationale, and what mastery looks like; comprehension questions are written from the lesson's own content.

Honest gaps (29 Dec 2026 audit): no C2 reading stories, C2 vocabulary only 121 entries, some stories tagged as ranges instead of single levels, topic tagging is not yet formal frequency analysis. Classification is a teacher estimate against CEFR descriptors — not official alignment accreditation — until classroom trial and calibration with qualified examiners.

## 2. Five assessment engines

| Engine | Function | Status |
|---|---|---|
| **Placement Engine** | Adaptive level determination (206-item bank, 24-question adaptive set) | ✅ |
| **Formative Engine** | Continuous in-lesson checks with instant feedback and error tags | ✅ |
| **Summative Engine** | End-of-unit/course tests and timed mocks (STEP, IELTS) | ✅ |
| **Diagnostic Engine** | Weakness analysis: skill mastery, repeated errors, unmastered words | ✅ |
| **Progress Engine** | Growth over time: parallel pre/post tasks, weekly snapshots, learning gain | ✅ |

## 3. Speaking assessment (IELTS four criteria)

Feedback is distributed across **Fluency & Coherence · Lexical Resource · Grammatical Range & Accuracy · Pronunciation**, following official IELTS assessment criteria as a reference (British Council IELTS guidance used for understanding only).

Implemented evidence model ✅: actual audio capture per answer — duration, recognition transcript and confidence, speech/silence ratio, pauses and long pauses. Fluency from relevance, development, linking variety, repetition, fillers, words-per-minute, and silence, with explicit caps (long irrelevant/repetitive answers capped; relevance below threshold caps the overall estimate). Lexical resource from length-adjusted diversity, collocations, topic vocabulary, repetition penalty. Grammar from structures present versus error density per 100 words, with caps. Pronunciation only from microphone recognition confidence with sufficient words/coverage, as an intelligibility indicator; otherwise excluded and reweighted, labelled "not assessed from text".

Anti-inflation verified: a 1,410-word repetitive off-topic answer scores 3.5; a concise good 212-word written answer scores 6.5 with pronunciation unassessed; the same by microphone at 88% confidence scores 7. Results are labelled «تقدير تدريبي» per criterion with numeric evidence, declared caps, and a weakest-first development plan. Not a reliable band until validated against qualified examiners.

Voice Tutor and Pronunciation Analysis follow the same honesty: total/pronunciation/intonation/fluency/completeness with the measurement basis written on screen — recognition confidence, pitch variation when data suffices (else "not measured"), speaking rate, scenario-word coverage; per-word percentages are estimates, not phonemic analysis.

## 4. Writing assessment

Four separate criteria with evidence — Task Achievement/Response, Coherence & Cohesion, Lexical Resource, Grammatical Range & Accuracy — each with a development step. No reward for length; mechanical linkers and memorized off-topic text are penalized. Up to 12 sentence corrections with reasons, a full rewrite preserving the student's idea, position, and examples at a slightly higher level, key changes with why, next steps, and error tags feeding the learner's error memory. Cloud engine prepared 🟡 (server-side key only); the on-device rule check is labelled insufficient for academic/IELTS judgement. Grammar Tutor adds the fix-it-yourself loop: error-type summary, highlighted errors, one-by-one correction, estimated score range before/after fixing.

## 5. Student assessment report

CEFR level with skill bars (Listening, Reading, Writing, Speaking, plus Grammar and Vocabulary) from the learner's real data — or a clearly labelled illustrative example when no data exists — and **Recommended Learning Actions** for the weakest skills (e.g., speaking fluency practice, grammar accuracy activities, vocabulary in context, guided writing), each linking directly to training. Percentages describe performance on platform tasks; they are never averaged into a CEFR level (§7).

## 6. Improvement evidence — the success criterion

Parallel pre/post tasks (same blueprint: vocabulary, grammar, reading, coherence) measure gain overall and per skill. "Why improved" is shown from activity between measurements (XP, extra tasks, extra mastered words) with honest wording: evidence consistent with training causing the gain, not laboratory causal proof. The next educational step targets the weakest measured skill, with re-measurement after a week. This panel is the operational form of the platform's success criterion: improved, why, and what next.

## 7. Psychometrics and calibration roadmap

Required before any reliability or level claim:

- **Item Difficulty** and **Item Discrimination** from response data, per item, with retirement/revision rules.
- **Reliability** — internal consistency and test-retest stability per engine.
- **Validity** — content (blueprint vs outcomes), construct (does the score behave like the skill), and criterion validity against external benchmarks.
- **Standard Setting** — cut scores set by benchmark tests and expert judgement procedures, reviewed as data grows; never by averaging percentages.
- **Human Rater Agreement** — independent qualified raters score samples; automated estimates are compared (exact/adjacent agreement, mean deviation) and recalibrated; agreement statistics are published internally before any external claim.
- **Fairness checks** — performance by first language, age band, device, and accent (US/UK), with bias review of items and prompts.

Current state: engines rebuilt with evidence and caps ✅; calibration against human raters 🟡 pending (Bandwise sample comparison also pending its approval); item statistics begin once cloud attempt data exists 🟡.

## 8. Content quality for assessment

Every assessed item carries the metadata schema (Document 02 §6): ID, CEFR level, skill, outcome, difficulty, answer key, explanation, audio/media, review status, version, source, error tags. Audit actions from the 29 Dec 2026 recount: rebalance C2 vocabulary (121 → ≥400) and review C1 inflation; verify hosted-audio coverage line by line; placement item analysis; grammar outcome/assessment linking; single-level reading tags and new C2 stories; correct the IELTS mock count (3 base objects, variants generated — rebuild to true variety); STEP/IELTS items labelled original training simulations, not official papers. **No content enters the global version without quality review.**

## 9. Roles and governance

Assessment Specialist owns blueprints, standard setting, and calibration; ELT Academic Lead owns content quality; QA Engineer owns the five test suites (functional, performance, security, educational validation, cross-device); Product Owner (Mr. Amr Azzam) approves any change to scoring claims. Review is separated from production: whoever writes an item does not solely approve it. The platform is not globally ready until performance, security, and educational assessment validation all pass.
