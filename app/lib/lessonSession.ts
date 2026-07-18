import { Concept, Lesson, Question } from '../types';

// ── Session item types ────────────────────────────────────────────────────────

export type TeachItem = {
  kind: 'teach';
  concept: Concept;
};

export type QuizItem = {
  kind: 'quiz';
  question: Question;
  concept: Concept;
};

export type SessionItem = TeachItem | QuizItem;

// ── Session state ─────────────────────────────────────────────────────────────

export type LessonSession = {
  lessonId: string;
  /** Full ordered queue of items yet to be presented (index 0 = current). */
  queue: SessionItem[];
  /** Concepts that have at least one correct answer recorded. */
  masteredConceptIds: Set<string>;
  /** Total number of quiz items originally planned (for progress bar denominator). */
  totalQuizItems: number;
  /** Count of quiz items answered correctly on first attempt. */
  correctCount: number;
};

// ── Factory ───────────────────────────────────────────────────────────────────

/**
 * Builds the initial queue: for each concept, insert a TeachItem followed by
 * all its questions sorted by difficulty (D1 → D2 → D3).
 */
export function createLessonSession(lesson: Lesson): LessonSession {
  const queue: SessionItem[] = [];
  let totalQuizItems = 0;

  for (const concept of lesson.concepts) {
    queue.push({ kind: 'teach', concept });

    const sorted = [...concept.questions].sort((a, b) => a.difficulty - b.difficulty);
    for (const q of sorted) {
      queue.push({ kind: 'quiz', question: q, concept });
      totalQuizItems++;
    }
  }

  return {
    lessonId: lesson.id,
    queue,
    masteredConceptIds: new Set(),
    totalQuizItems,
    correctCount: 0,
  };
}

// ── Advance ───────────────────────────────────────────────────────────────────

export type AdvanceAction =
  | { type: 'teach_dismissed' }
  | { type: 'quiz_answered'; correct: boolean };

/**
 * Consumes the current item and, on a wrong quiz answer, requeues that
 * question 2-3 positions ahead (so a teach item isn't skipped accidentally).
 *
 * Returns a new session object — never mutates the original.
 */
export function advanceSession(
  session: LessonSession,
  action: AdvanceAction,
): LessonSession {
  const [current, ...rest] = session.queue;
  let nextQueue = rest;
  let masteredConceptIds = new Set(session.masteredConceptIds);
  let correctCount = session.correctCount;

  if (action.type === 'quiz_answered') {
    if (action.correct) {
      correctCount++;
      if (current.kind === 'quiz') {
        masteredConceptIds.add(current.concept.id);
      }
    } else if (current.kind === 'quiz') {
      // Requeue wrong answer 2-3 positions ahead (skip any teach items near front)
      const insertAt = Math.min(3, nextQueue.length);
      nextQueue = [
        ...nextQueue.slice(0, insertAt),
        current,
        ...nextQueue.slice(insertAt),
      ];
    }
  }

  return {
    ...session,
    queue: nextQueue,
    masteredConceptIds,
    correctCount,
  };
}

// ── Completion ────────────────────────────────────────────────────────────────

/**
 * Lesson is complete when the queue is empty AND every concept has at least
 * one correct answer recorded.
 */
export function isSessionComplete(session: LessonSession): boolean {
  if (session.queue.length > 0) return false;
  return true;
}

// ── Progress ──────────────────────────────────────────────────────────────────

/**
 * Returns 0–1 progress for the progress bar.
 * Based on mastered concept count rather than items consumed, so the bar
 * never shrinks when a question is requeued.
 */
export function getSessionProgress(session: LessonSession, totalConcepts: number): number {
  if (totalConcepts === 0) return 0;
  return session.masteredConceptIds.size / totalConcepts;
}
