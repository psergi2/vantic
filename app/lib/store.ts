import { create } from 'zustand';
import { HeartState, StreakState } from '../types';
import { HEARTS_MAX } from './heartsLogic';

type User = {
  id: string;
  email: string;
  name: string | null;
};

type AppState = {
  // Auth
  user: User | null;
  isAuthLoading: boolean;
  setUser: (user: User | null) => void;
  setAuthLoading: (loading: boolean) => void;

  // Hearts
  hearts: HeartState;
  setHearts: (hearts: HeartState) => void;
  decrementLocalHeart: () => void;

  // Streak
  streak: StreakState;
  setStreak: (streak: StreakState) => void;

  // Progress — which lesson IDs and path IDs this user has completed
  completedLessons: Set<string>;
  completedPaths: Set<string>;
  markLessonComplete: (lessonId: string) => void;
  markPathComplete: (pathId: string) => void;
  setProgress: (lessonIds: string[], pathIds: string[]) => void;
};

export const useStore = create<AppState>((set) => ({
  // Auth
  user: null,
  isAuthLoading: true,
  setUser: (user) => set({ user }),
  setAuthLoading: (loading) => set({ isAuthLoading: loading }),

  // Hearts — optimistic local state; always re-sync from server after mutations
  hearts: {
    current: HEARTS_MAX,
    max: HEARTS_MAX,
    lastLostAt: null,
    nextRegenAt: null,
  },
  setHearts: (hearts) => set({ hearts }),
  decrementLocalHeart: () =>
    set((state) => ({
      hearts: {
        ...state.hearts,
        current: Math.max(0, state.hearts.current - 1),
      },
    })),

  // Streak
  streak: { current: 0, longest: 0, lastCompletedDate: null },
  setStreak: (streak) => set({ streak }),

  // Progress
  completedLessons: new Set<string>(),
  completedPaths: new Set<string>(),
  markLessonComplete: (lessonId) =>
    set((state) => ({
      completedLessons: new Set([...state.completedLessons, lessonId]),
    })),
  markPathComplete: (pathId) =>
    set((state) => ({
      completedPaths: new Set([...state.completedPaths, pathId]),
    })),
  setProgress: (lessonIds, pathIds) =>
    set({
      completedLessons: new Set(lessonIds),
      completedPaths: new Set(pathIds),
    }),
}));
