import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { X } from 'lucide-react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { colors, spacing, typography, radius } from '../theme';
import { ProgressBar } from '../components/ProgressBar';
import { AnswerOption } from '../components/AnswerOption';
import { FeedbackSheet } from '../components/FeedbackSheet';
import { HeartsRow } from '../components/HeartsRow';
import { TeachingCard } from '../components/TeachingCard';
import { getLessonById } from '../content';
import { useStore } from '../lib/store';
import { decrementHeart, fetchHeartState } from '../lib/heartsLogic';
import { recordLessonComplete } from '../lib/streakLogic';
import { supabase } from '../lib/supabase';
import { track } from '../lib/analytics';
import { FeedbackSheetData } from '../types';
import { RootStackParamList } from '../navigation/types';
import {
  LessonSession,
  createLessonSession,
  advanceSession,
  isSessionComplete,
  getSessionProgress,
} from '../lib/lessonSession';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Lesson'>;
  route: RouteProp<RootStackParamList, 'Lesson'>;
};

export function LessonScreen({ navigation, route }: Props) {
  const { trackId, pathId, lessonId } = route.params;
  const lesson = getLessonById(trackId, pathId, lessonId);

  const { user, setHearts, setStreak, markLessonComplete, hearts } = useStore();

  const [session, setSession] = useState<LessonSession | null>(null);
  const [feedback, setFeedback] = useState<FeedbackSheetData | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [fillInput, setFillInput] = useState('');

  // Initialize session
  useEffect(() => {
    if (lesson) {
      setSession(createLessonSession(lesson));
      track('lesson_started', { trackId, pathId, lessonId, title: lesson.title });
    }
  }, []);

  if (!lesson) {
    return (
      <View style={styles.error}>
        <Text style={styles.errorText}>Lesson not found.</Text>
      </View>
    );
  }

  if (!session) return null;

  const current = session.queue[0];
  const totalConcepts = lesson.concepts.length;
  const progress = getSessionProgress(session, totalConcepts);

  // ── Teach phase ─────────────────────────────────────────────────────────────

  if (current?.kind === 'teach') {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.topBar}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            accessibilityRole="button"
            accessibilityLabel="Exit lesson"
            style={styles.exitButton}
          >
            <X size={20} color={colors.textSecondary} strokeWidth={2} />
          </TouchableOpacity>
          <View style={styles.progressContainer}>
            <ProgressBar current={Math.round(progress * totalConcepts)} total={totalConcepts} />
          </View>
          <HeartsRow />
        </View>

        <TeachingCard
          concept={current.concept}
          onDismiss={() => {
            setSession((s) =>
              s ? advanceSession(s, { type: 'teach_dismissed' }) : s
            );
          }}
        />
      </SafeAreaView>
    );
  }

  // ── Quiz phase ───────────────────────────────────────────────────────────────

  if (!current || current.kind !== 'quiz') return null;

  const { question, concept } = current;
  const isFillBlank = question.format === 'fill_blank';

  function normalizeAnswer(s: string): string {
    return s.trim().toLowerCase().replace(/[^a-z0-9.%]/g, '');
  }

  async function handleAnswer(rawAnswer: string, optionIndex?: number) {
    if (isAnswered || !question) return;

    if (optionIndex !== undefined) setSelectedIndex(optionIndex);
    setIsAnswered(true);

    const isCorrect =
      normalizeAnswer(rawAnswer) === normalizeAnswer(question.correctAnswer);

    track('question_answered', {
      lessonId,
      questionId: question.id,
      correct: isCorrect,
      format: question.format,
    });

    if (!isCorrect && user) {
      track('heart_lost', { lessonId, questionId: question.id });
      useStore.getState().decrementLocalHeart();
      const updatedHearts = await decrementHeart();
      if (updatedHearts) setHearts(updatedHearts);

      if ((updatedHearts?.current ?? 0) === 0) {
        setFeedback({
          result: 'incorrect',
          explanation: question.explanationIncorrect,
          correctOption: question.correctAnswer,
        });
        return;
      }
    }

    setFeedback({
      result: isCorrect ? 'correct' : 'incorrect',
      explanation: isCorrect
        ? question.explanationCorrect
        : question.explanationIncorrect,
      correctOption: !isCorrect ? question.correctAnswer : undefined,
    });
  }

  async function handleContinue() {
    if (!session || !feedback) return;

    // If no hearts left, gate before advancing
    if (hearts.current === 0 && user) {
      const refreshed = await fetchHeartState();
      if (refreshed) setHearts(refreshed);
      if ((refreshed?.current ?? 0) === 0) {
        navigation.replace('Paywall', { reason: 'no_hearts' });
        return;
      }
    }

    const isCorrect = feedback.result === 'correct';
    const nextSession = advanceSession(session, {
      type: 'quiz_answered',
      correct: isCorrect,
    });

    // Reset local UI state
    setFeedback(null);
    setIsAnswered(false);
    setSelectedIndex(null);
    setFillInput('');

    if (isSessionComplete(nextSession)) {
      await finishLesson();
    } else {
      setSession(nextSession);
    }
  }

  async function finishLesson() {
    if (user) {
      track('lesson_completed', { trackId, pathId, lessonId });

      await supabase.from('user_progress').upsert(
        {
          user_id: user.id,
          lesson_id: lessonId,
          path_id: pathId,
          track_id: trackId,
          completed_at: new Date().toISOString(),
        },
        { onConflict: 'user_id,lesson_id' },
      );

      markLessonComplete(lessonId);

      const updatedStreak = await recordLessonComplete(user.id);
      if (updatedStreak) {
        setStreak(updatedStreak);
        if (updatedStreak.current > useStore.getState().streak.current) {
          track('streak_incremented', { newStreak: updatedStreak.current });
        }
      }
    }

    navigation.replace('LessonComplete', { trackId, pathId, lessonId });
  }

  function getOptionState(idx: number): 'idle' | 'selected' | 'correct' | 'incorrect' {
    if (!question.options) return 'idle';
    if (!isAnswered) return selectedIndex === idx ? 'selected' : 'idle';
    if (question.options[idx] === question.correctAnswer) return 'correct';
    if (idx === selectedIndex) return 'incorrect';
    return 'idle';
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Top bar */}
        <View style={styles.topBar}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            accessibilityRole="button"
            accessibilityLabel="Exit lesson"
            style={styles.exitButton}
          >
            <X size={20} color={colors.textSecondary} strokeWidth={2} />
          </TouchableOpacity>
          <View style={styles.progressContainer}>
            <ProgressBar
              current={Math.round(progress * totalConcepts)}
              total={totalConcepts}
            />
          </View>
          <HeartsRow />
        </View>

        {/* Question */}
        <View style={styles.content}>
          <Text style={styles.conceptLabel}>{concept.title}</Text>
          <Text style={styles.prompt}>{question.prompt}</Text>

          {isFillBlank ? (
            <TextInput
              style={[
                styles.fillInput,
                isAnswered &&
                  (feedback?.result === 'correct'
                    ? styles.fillInputCorrect
                    : styles.fillInputIncorrect),
              ]}
              value={fillInput}
              onChangeText={setFillInput}
              placeholder="Type your answer…"
              placeholderTextColor={colors.textMuted}
              autoCapitalize="none"
              autoCorrect={false}
              editable={!isAnswered}
              returnKeyType="done"
              onSubmitEditing={() => {
                if (!isAnswered && fillInput.trim().length > 0) {
                  handleAnswer(fillInput);
                }
              }}
            />
          ) : (
            <View style={styles.options}>
              {(question.options ?? []).map((option, i) => (
                <AnswerOption
                  key={i}
                  label={option}
                  index={i}
                  state={getOptionState(i)}
                  onPress={() => handleAnswer(option, i)}
                  disabled={isAnswered}
                />
              ))}
            </View>
          )}

          {/* Submit button for fill_blank */}
          {isFillBlank && !isAnswered && (
            <TouchableOpacity
              style={[
                styles.submitButton,
                fillInput.trim().length === 0 && styles.submitButtonDisabled,
              ]}
              onPress={() => {
                if (fillInput.trim().length > 0) handleAnswer(fillInput);
              }}
              disabled={fillInput.trim().length === 0}
              accessibilityRole="button"
              accessibilityLabel="Submit answer"
            >
              <Text style={styles.submitText}>Check</Text>
            </TouchableOpacity>
          )}
        </View>

        <FeedbackSheet data={feedback} onContinue={handleContinue} />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  error: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorText: {
    color: colors.textSecondary,
    fontSize: typography.sizes.lg,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.md,
  },
  exitButton: {
    padding: spacing.xs,
  },
  progressContainer: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  conceptLabel: {
    fontSize: typography.sizes.xs,
    color: colors.primary,
    fontWeight: typography.weights.bold,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: spacing.sm,
  },
  prompt: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
    lineHeight: typography.sizes.xl * typography.lineHeights.normal,
    marginBottom: spacing.xl,
  },
  options: {
    gap: spacing.md,
  },
  fillInput: {
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.md,
    fontSize: typography.sizes.lg,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  fillInputCorrect: {
    borderColor: colors.success,
    backgroundColor: colors.successBg,
  },
  fillInputIncorrect: {
    borderColor: colors.error,
    backgroundColor: colors.errorBg,
  },
  submitButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  submitButtonDisabled: {
    opacity: 0.4,
  },
  submitText: {
    color: '#fff',
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
  },
});
