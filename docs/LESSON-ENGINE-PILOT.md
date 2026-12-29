# Lesson Engine — one complete lesson, pilot with real learners

## Principle
A module card means “open a lesson with an objective, practice, feedback and
evidence of learning” — never “tap to record completion”. No AI/server needed
for this step; first prove one complete lesson with real learners.

## Schema (exact)
`src/data/lessons.ts` defines `LessonStep` (explanation / multipleChoice /
fillBlank / listening / speakingPrompt) and `Lesson` (id, moduleId, level,
title, outcome, estimatedMinutes, steps, reviewStatus, version), plus
pedagogical metadata: skill, prerequisites, evidenceOfLearning, commonErrors,
stepPhases, optional arabicHelp, nextStepSuggestion.
`src/modules/lessonEngine.ts` is the reusable engine: evaluateStep,
lessonEvidence, validateLesson — new lessons are data, not new UI.

## Pedagogical cycle (every lesson)
diagnostic → explanation (small, clear) → worked examples → guided practice
(hints) → independent practice → explanatory feedback (why right/wrong) →
exit task measuring the outcome → review of mistakes + next step.
Arabic help is an optional toggle, off by default.

## Pilot lesson
B1 Grammar — “Future Plans with the First Conditional” (12 min, draft v1,
pending human review). Outcome: describe a future plan/result with
If + present simple, will + base verb. XP (+10) only when every scored step
including the exit task is correct; mistakes are listed for review.
Progress (answers + current step) persists on-device across language switch
and reload.

## Pilot protocol (real learners)
1. 3–5 learners at/near B1; observe without helping; note where they stall.
2. Record: completion, exit-task success, common errors actually made,
   time taken vs 12 min estimate, Arabic-help usage.
3. Success bar before scaling: ≥80% finish unaided and pass the exit task;
   no step misunderstood by more than one learner.
4. Fix wording/feedback, bump version, only then mark reviewStatus reviewed
   after a specialist check. Then author the next lessons as data.

## Extension: states, attempts, mastery, storage interface
- Three completion states only: `not-started` (لم يبدأ), `in-progress`
  (بدأ ولم يكتمل), `completed` (أُكمل = required steps + exit task correct).
  **Mastery is separate** (`not-assessed` → `due` → `evidenced` /
  `needs-review`): it needs a delayed review check in a later session
  (due +1 day). Opening a lesson, finishing it, or earning XP never counts
  as mastery; XP is motivation only, not a level measure.
- Every attempt records: lesson id + version, start/update/completion dates,
  current step, answers, feedback shown, tries and hints per step, exit
  result, errors (step, phase, answer, feedback, date) and a review queue.
  Retry archives the previous attempt instead of erasing it, and XP is
  awarded once per lesson ever.
- Blank answers prompt (“Answer this question first”) and are not scored
  as errors. Hints are on-demand and counted.
- All reads/writes go through `LessonProgressRepository`
  (`src/services/lessonProgressRepository.ts`); today it is on-device local
  storage, later cloud sync can implement the same interface without
  rewriting lesson screens. Legacy `{answers, step, completed}` progress is
  migrated without loss.
- Module → B1 pilot lesson list (state + mastery shown) → lesson. Retry is
  available from the list and inside the lesson.

## B1 pilot set (6 lessons, one level)
First conditional · present perfect experiences · comparing choices ·
giving advice (should) · telling a story (past continuous) · future plans
(going to). All `draft`, pending human review with
`docs/LESSON-REVIEW-TEMPLATE.md`. Do not publish large lesson counts before
this sample is tried with real learners and the template is improved.

## Tests
`tests/lessons.test.mjs` covers: every answer key scoring correct, blank
handling, correct-vs-wrong feedback, state/mastery transitions incl.
delayed evidence, retry archiving, storage-interface resume after reload,
legacy migration, bilingual labels, labelled buttons, keyboard/screen-reader
hooks (native controls, aria-live feedback, progressbar, focus-visible,
48px targets, no horizontal overflow). Real-device iPhone/Android and
screen-reader passes remain a manual QA step before release claims.
