import type { Lesson, LessonStep } from "../data/lessons.ts";

export const normalizeAnswer = (s: string) =>
  s.trim().toLowerCase().replace(/[’‘]/g, "'").replace(/[.!?]+$/g, "").replace(/\s+/g, " ").trim();

/** Evaluate one step. Returns null for steps that are not auto-scored (explanation/listening/speaking = evidence for human/self review). */
export function evaluateStep(step: LessonStep, answer: string): { correct: boolean; feedback: string } | null {
  if ((step.type === "multipleChoice" || step.type === "fillBlank") && !answer.trim())
    return { correct: false, feedback: "Answer this question first — choose or type an answer, then check." };
  if (step.type === "multipleChoice") {
    const i = Number(answer);
    if (!Number.isInteger(i) || i < 0 || i >= step.options.length) return { correct: false, feedback: "Choose one option." };
    return { correct: i === step.answer, feedback: step.feedback[i] ?? step.feedback[step.answer] ?? "" };
  }
  if (step.type === "fillBlank") {
    const accepted = step.answer.split("|").map(normalizeAnswer);
    const ok = accepted.includes(normalizeAnswer(answer));
    return { correct: ok, feedback: ok ? `Correct: ${step.answer.split("|")[0]}` : `Not yet. Expected: ${step.answer.split("|")[0]}${step.hint ? " — " + step.hint : ""}` };
  }
  return null;
}

export const scoredStepIndexes = (lesson: Lesson) =>
  lesson.steps.map((s, i) => (s.type === "multipleChoice" || s.type === "fillBlank" ? i : -1)).filter(i => i >= 0);

/** A lesson is complete only with evidence: every scored step answered correctly (retries allowed) and the exit step correct. */
export function lessonEvidence(lesson: Lesson, answers: Record<number, string>) {
  const scored = scoredStepIndexes(lesson);
  const results = scored.map(i => ({ index: i, phase: lesson.stepPhases[i], ...(evaluateStep(lesson.steps[i], answers[i] ?? "")!) }));
  const exitIndex = lesson.stepPhases.lastIndexOf("exit");
  return {
    scored: results,
    correct: results.filter(r => r.correct).length,
    total: results.length,
    mistakes: results.filter(r => !r.correct).map(r => r.index),
    exitCorrect: exitIndex >= 0 ? evaluateStep(lesson.steps[exitIndex], answers[exitIndex] ?? "")?.correct === true : false,
    complete: results.every(r => r.correct),
  };
}

export function validateLesson(lesson: Lesson): string[] {
  const problems: string[] = [];
  if (!lesson.outcome || !lesson.prerequisites.length || !lesson.evidenceOfLearning) problems.push("missing outcome/prerequisites/evidence");
  if (lesson.stepPhases.length !== lesson.steps.length) problems.push("stepPhases must match steps");
  for (const phase of ["diagnostic", "explanation", "examples", "guided", "independent", "feedback", "exit", "review"])
    if (!lesson.stepPhases.includes(phase)) problems.push(`missing phase: ${phase}`);
  lesson.steps.forEach((s, i) => {
    if (s.type === "multipleChoice" && (s.feedback.length !== s.options.length || s.answer < 0 || s.answer >= s.options.length))
      problems.push(`step ${i}: feedback/answer mismatch`);
    if (s.type === "fillBlank" && !s.answer.trim()) problems.push(`step ${i}: empty answer`);
  });
  if (!lesson.masteryCheck || lesson.masteryCheck.feedback.length !== lesson.masteryCheck.options.length)
    problems.push("masteryCheck feedback/options mismatch");
  if (!lesson.review?.author || !lesson.review.checklist) problems.push("missing review template metadata");
  if (lesson.reviewStatus === "reviewed" && !lesson.review.reviewer) problems.push("reviewed lesson needs a named reviewer");
  return problems;
}

/** Completion ≠ mastery. XP is motivation only, never a level measure. */
export type LessonStatus = "not-started" | "in-progress" | "completed";
export type MasteryStatus = "not-assessed" | "due" | "evidenced" | "needs-review";
export interface LessonAttempt {
  id: string; lessonId: string; lessonVersion: number;
  startedAt: string; updatedAt: string; completedAt: string | null;
  currentStep: number;
  answers: Record<number, string>;
  feedbackShown: Record<number, string>;
  tries: Record<number, number>;
  hintsUsed: Record<number, number>;
  exitResult: { correct: number; total: number; exitCorrect: boolean; at: string } | null;
  errors: { stepIndex: number; phase: string; answer: string; feedback: string; at: string }[];
  reviewQueue: string[];
}
export interface LessonProgressRecord {
  lessonId: string; lessonVersion: number;
  status: LessonStatus; masteryStatus: MasteryStatus;
  currentAttempt: LessonAttempt | null;
  attempts: LessonAttempt[]; // archived attempts (retry never erases history)
  xpAwarded: boolean;
  reviewDueAt: string | null;
  masteryEvidence: { at: string; correct: boolean; delayed: boolean } | null;
}
const iso = (now: Date | string) => (typeof now === "string" ? now : now.toISOString());
export const emptyLessonRecord = (lesson: Lesson): LessonProgressRecord => ({
  lessonId: lesson.id, lessonVersion: lesson.version, status: "not-started",
  masteryStatus: "not-assessed", currentAttempt: null, attempts: [],
  xpAwarded: false, reviewDueAt: null, masteryEvidence: null,
});
export function startLessonAttempt(lesson: Lesson, now: Date | string = new Date()): LessonProgressRecord {
  const at = iso(now);
  return { ...emptyLessonRecord(lesson), status: "in-progress",
    currentAttempt: { id: `${lesson.id}@${at}`, lessonId: lesson.id, lessonVersion: lesson.version,
      startedAt: at, updatedAt: at, completedAt: null, currentStep: 0, answers: {},
      feedbackShown: {}, tries: {}, hintsUsed: {}, exitResult: null, errors: [], reviewQueue: [] } };
}
/** Retry archives the previous attempt; XP already awarded is never awarded twice. */
export function retryLesson(lesson: Lesson, prev: LessonProgressRecord, now: Date | string = new Date()): LessonProgressRecord {
  const fresh = startLessonAttempt(lesson, now);
  return { ...fresh, attempts: prev.currentAttempt ? [...prev.attempts, prev.currentAttempt] : prev.attempts,
    xpAwarded: prev.xpAwarded, masteryStatus: prev.masteryStatus,
    reviewDueAt: prev.reviewDueAt, masteryEvidence: prev.masteryEvidence };
}
export function recordHint(rec: LessonProgressRecord, stepIndex: number, now: Date | string = new Date()): LessonProgressRecord {
  if (!rec.currentAttempt) return rec;
  const a = rec.currentAttempt;
  return { ...rec, currentAttempt: { ...a, updatedAt: iso(now),
    hintsUsed: { ...a.hintsUsed, [stepIndex]: (a.hintsUsed[stepIndex] ?? 0) + 1 } } };
}
/** Record one checked answer. Blank answers prompt, they are not scored as errors. */
export function recordAnswer(lesson: Lesson, rec: LessonProgressRecord, stepIndex: number,
  answer: string, now: Date | string = new Date()): { record: LessonProgressRecord; result: { correct: boolean; feedback: string } | null } {
  const at = iso(now);
  const base = rec.currentAttempt ? rec : startLessonAttempt(lesson, at);
  const a = base.currentAttempt!;
  const step = lesson.steps[stepIndex];
  if ((step.type === "multipleChoice" || step.type === "fillBlank") && !answer.trim()) {
    const feedback = "Answer this question first — choose or type an answer, then check.";
    return { record: { ...base, status: "in-progress",
      currentAttempt: { ...a, updatedAt: at, currentStep: stepIndex,
        feedbackShown: { ...a.feedbackShown, [stepIndex]: feedback } } },
      result: { correct: false, feedback } };
  }
  const result = evaluateStep(step, answer);
  const answers = { ...a.answers, [stepIndex]: answer };
  const errors = result && !result.correct
    ? [...a.errors, { stepIndex, phase: lesson.stepPhases[stepIndex], answer, feedback: result.feedback, at }]
    : a.errors;
  const reviewQueue = [...new Set([...a.reviewQueue,
    ...(result && !result.correct ? [`${lesson.title}: step ${stepIndex + 1} (${lesson.stepPhases[stepIndex]})`] : [])])];
  return { record: { ...base, status: base.status === "completed" ? "completed" : "in-progress",
    currentAttempt: { ...a, updatedAt: at, currentStep: stepIndex, answers, errors, reviewQueue,
      tries: { ...a.tries, [stepIndex]: (a.tries[stepIndex] ?? 0) + (result ? 1 : 0) },
      feedbackShown: result ? { ...a.feedbackShown, [stepIndex]: result.feedback } : a.feedbackShown } },
    result };
}
/** Finish only on evidence. Completion schedules delayed mastery review (+1 day). */
export function finishLesson(lesson: Lesson, rec: LessonProgressRecord, now: Date | string = new Date()) {
  const at = iso(now);
  const a = rec.currentAttempt ?? startLessonAttempt(lesson, at).currentAttempt!;
  const ev = lessonEvidence(lesson, a.answers);
  const attempt: LessonAttempt = { ...a, updatedAt: at,
    exitResult: { correct: ev.correct, total: ev.total, exitCorrect: ev.exitCorrect, at },
    completedAt: ev.complete ? at : a.completedAt,
    reviewQueue: [...new Set([...a.reviewQueue, ...ev.mistakes.map(i => `${lesson.title}: step ${i + 1} (${lesson.stepPhases[i]})`)])] };
  const due = new Date(new Date(at).getTime() + 24 * 3600 * 1000).toISOString();
  return { evidence: ev, record: { ...rec, lessonVersion: lesson.version,
    status: (ev.complete ? "completed" : "in-progress") as LessonStatus,
    masteryStatus: (ev.complete && rec.masteryStatus !== "evidenced" ? "due" : rec.masteryStatus) as MasteryStatus,
    reviewDueAt: ev.complete ? due : rec.reviewDueAt, currentAttempt: attempt } };
}
/** Mastery needs delayed evidence in a later session — opening/finishing/XP never counts. */
export function recordMasteryCheck(lesson: Lesson, rec: LessonProgressRecord, answer: string, now: Date | string = new Date()) {
  const at = iso(now);
  const result = evaluateStep(lesson.masteryCheck, answer)!;
  const delayed = !!rec.reviewDueAt && new Date(at) >= new Date(rec.reviewDueAt);
  const evidenced = rec.status === "completed" && delayed && result.correct;
  return { result, delayed, record: { ...rec,
    masteryStatus: (evidenced ? "evidenced" : delayed && !result.correct ? "needs-review" : rec.masteryStatus) as MasteryStatus,
    masteryEvidence: { at, correct: result.correct, delayed } } };
}
export const lessonStatusLabel = (s: LessonStatus, lang: "ar" | "en") =>
  lang === "ar" ? ({ "not-started": "لم يبدأ", "in-progress": "بدأ ولم يكتمل", completed: "أُكمل" }[s])
                : ({ "not-started": "Not started", "in-progress": "In progress", completed: "Completed" }[s]);
export const masteryLabel = (s: MasteryStatus, lang: "ar" | "en") =>
  lang === "ar" ? ({ "not-assessed": "الإتقان: لا دليل بعد", due: "الإتقان: مراجعة لاحقة مستحقة", evidenced: "الإتقان: مثبت بمراجعة لاحقة", "needs-review": "الإتقان: يحتاج مراجعة" }[s])
                : ({ "not-assessed": "Mastery: no evidence yet", due: "Mastery: delayed review due", evidenced: "Mastery: evidenced by delayed review", "needs-review": "Mastery: needs review" }[s]);
