// Analytics stub — wire up to Mixpanel, Amplitude, PostHog, etc. when ready.
// All calls are no-ops for now but type-safe so the integration point is clear.

type EventName =
  | 'lesson_started'
  | 'lesson_completed'
  | 'question_answered'
  | 'heart_lost'
  | 'streak_incremented'
  | 'paywall_shown'
  | 'onboarding_completed'
  | 'signup'
  | 'login';

type EventProperties = Record<string, string | number | boolean | null>;

export function track(event: EventName, properties?: EventProperties): void {
  if (__DEV__) {
    console.log('[Analytics]', event, properties ?? {});
  }
  // TODO: Replace with real analytics call, e.g.:
  // analytics.track(event, properties);
}

export function identify(userId: string, traits?: EventProperties): void {
  if (__DEV__) {
    console.log('[Analytics] identify', userId, traits ?? {});
  }
  // TODO: analytics.identify(userId, traits);
}

export function reset(): void {
  if (__DEV__) {
    console.log('[Analytics] reset');
  }
  // TODO: analytics.reset();
}
