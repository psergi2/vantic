export type Track = {
  id: string;
  title: string;
  subject: string;
  paths: Path[];
};

export type Path = {
  id: string;
  title: string;
  order: number;
  lessons: Lesson[];
};

export type Lesson = {
  id: string;
  pathId: string;
  title: string;
  order: number;
  concepts: Concept[];
};

export type Concept = {
  id: string;
  title: string;
  teachingCard: {
    explanation: string;
    example?: string;
  };
  questions: Question[];
};

export type Question = {
  id: string;
  conceptId: string;
  prompt: string;
  format: 'multiple_choice' | 'fill_blank';
  options?: string[];          // multiple_choice only
  correctAnswer: string;       // exact string match for fill_blank; text of correct option for multiple_choice
  explanationCorrect: string;
  explanationIncorrect: string;
  difficulty: 1 | 2 | 3;
};

export type UserProgress = {
  userId: string;
  completedLessons: string[];
  completedPaths: string[];
  currentStreak: number;
  longestStreak: number;
  lastCompletedDate: string | null;
  hearts: number;
  lastHeartLostAt: string | null;
};

export type HeartState = {
  current: number;
  max: number;
  lastLostAt: string | null;
  nextRegenAt: string | null;
};

export type StreakState = {
  current: number;
  longest: number;
  lastCompletedDate: string | null;
};

export type AnswerResult = 'correct' | 'incorrect' | null;

export type FeedbackSheetData = {
  result: AnswerResult;
  explanation: string;
  correctOption?: string;
};

// Supabase table row types
export type UserHeartsRow = {
  user_id: string;
  current_hearts: number;
  last_heart_lost_at: string | null;
  updated_at: string;
};

export type UserStreaksRow = {
  user_id: string;
  current_streak: number;
  longest_streak: number;
  last_completed_date: string | null;
  updated_at: string;
};

export type UserProgressRow = {
  id: string;
  user_id: string;
  lesson_id: string;
  path_id: string;
  track_id: string;
  completed_at: string;
};
