export type RootStackParamList = {
  Auth: undefined;
  Onboarding: undefined;
  Main: undefined;
  Home: undefined;
  Path: { trackId: string; pathId: string };
  Lesson: { trackId: string; pathId: string; lessonId: string };
  LessonComplete: { trackId: string; pathId: string; lessonId: string };
  Paywall: { reason?: 'no_hearts' | 'feature' };
  Profile: undefined;
};

export type TabParamList = {
  HomeTab: undefined;
  ProfileTab: undefined;
};
