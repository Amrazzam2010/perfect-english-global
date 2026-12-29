import { LocalStorageAdapter } from "../core/storage.ts";
import type { Lesson } from "../data/lessons.ts";
import { emptyLessonRecord, type LessonProgressRecord } from "../modules/lessonEngine.ts";

/**
 * Single storage interface for lesson progress. UI/engine code talks only to
 * this interface, so cloud sync can replace the adapter later without
 * rewriting lesson screens. Today: on-device local storage only.
 */
export interface LessonProgressRepository {
  loadAll(): Record<string, LessonProgressRecord>;
  load(lesson: Lesson): LessonProgressRecord;
  save(record: LessonProgressRecord): boolean;
  saveAll(records: Record<string, LessonProgressRecord>): boolean;
  clear(): void;
}

const KEY = "lessonProgress.v2";

export class LocalLessonProgressRepository implements LessonProgressRepository {
  private db: LocalStorageAdapter;
  constructor(db = new LocalStorageAdapter()) { this.db = db; }
  loadAll(): Record<string, LessonProgressRecord> {
    const raw = this.db.get<Record<string, LessonProgressRecord>>(KEY, {});
    return raw && typeof raw === "object" ? raw : {};
  }
  load(lesson: Lesson): LessonProgressRecord {
    return this.loadAll()[lesson.id] ?? emptyLessonRecord(lesson);
  }
  save(record: LessonProgressRecord): boolean {
    return this.saveAll({ ...this.loadAll(), [record.lessonId]: record });
  }
  saveAll(records: Record<string, LessonProgressRecord>): boolean {
    return this.db.set(KEY, records);
  }
  clear(): void { this.db.remove(KEY); }
}

/** Migrate the pre-engine shape {answers, step, completed} without losing work. */
export function migrateLegacyLessonProgress(
  legacy: Record<string, { answers?: Record<number, string>; step?: number; completed?: boolean }> | undefined,
  lessons: Lesson[],
): Record<string, LessonProgressRecord> {
  const out: Record<string, LessonProgressRecord> = {};
  if (!legacy) return out;
  for (const lesson of lessons) {
    const old = legacy[lesson.id];
    if (!old) continue;
    const at = new Date().toISOString();
    out[lesson.id] = {
      ...emptyLessonRecord(lesson),
      status: old.completed ? "completed" : "in-progress",
      masteryStatus: old.completed ? "due" : "not-assessed",
      xpAwarded: !!old.completed,
      currentAttempt: {
        id: `${lesson.id}@migrated`, lessonId: lesson.id, lessonVersion: lesson.version,
        startedAt: at, updatedAt: at, completedAt: old.completed ? at : null,
        currentStep: old.step ?? 0, answers: old.answers ?? {}, feedbackShown: {},
        tries: {}, hintsUsed: {}, exitResult: null, errors: [], reviewQueue: [],
      },
    };
  }
  return out;
}
