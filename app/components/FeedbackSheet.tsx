import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
} from 'react-native';
import { Check, X } from 'lucide-react-native';
import { colors, spacing, typography, radius } from '../theme';
import { FeedbackSheetData } from '../types';

const SHEET_HEIGHT = 280;

type Props = {
  data: FeedbackSheetData | null;
  onContinue: () => void;
};

export function FeedbackSheet({ data, onContinue }: Props) {
  const translateY = useRef(new Animated.Value(SHEET_HEIGHT)).current;

  useEffect(() => {
    if (data) {
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
        tension: 80,
        friction: 12,
      }).start();
    } else {
      Animated.timing(translateY, {
        toValue: SHEET_HEIGHT,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [data]);

  if (!data) return null;

  const isCorrect = data.result === 'correct';
  const bgColor = isCorrect ? colors.successBg : colors.errorBg;
  const accentColor = isCorrect ? colors.success : colors.error;
  const title = isCorrect ? 'Correct!' : 'Incorrect';

  return (
    <Animated.View
      style={[
        styles.sheet,
        { backgroundColor: bgColor, transform: [{ translateY }] },
      ]}
    >
      <View style={styles.header}>
        <View style={[styles.iconBadge, { backgroundColor: accentColor }]}>
          {isCorrect
            ? <Check size={16} color="#fff" strokeWidth={2.5} />
            : <X size={16} color="#fff" strokeWidth={2.5} />
          }
        </View>
        <Text style={[styles.title, { color: accentColor }]}>{title}</Text>
      </View>

      {!isCorrect && data.correctOption && (
        <View style={[styles.correctAnswerBadge, { borderColor: accentColor }]}>
          <Text style={styles.correctLabel}>Correct answer: </Text>
          <Text style={[styles.correctAnswer, { color: accentColor }]}>
            {data.correctOption}
          </Text>
        </View>
      )}

      <Text style={styles.explanation}>{data.explanation}</Text>

      <TouchableOpacity
        style={[styles.continueButton, { backgroundColor: accentColor }]}
        onPress={onContinue}
        accessibilityRole="button"
        accessibilityLabel="Continue to next question"
        activeOpacity={0.85}
      >
        <Text style={styles.continueText}>Continue</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing.lg,
    paddingBottom: spacing.xl,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    minHeight: SHEET_HEIGHT,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  iconBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold,
  },
  correctAnswerBadge: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderWidth: 1,
    borderRadius: radius.sm,
    padding: spacing.sm,
    marginBottom: spacing.sm,
  },
  correctLabel: {
    color: colors.textSecondary,
    fontSize: typography.sizes.sm,
  },
  correctAnswer: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semibold,
  },
  explanation: {
    color: colors.textSecondary,
    fontSize: typography.sizes.md,
    lineHeight: typography.sizes.md * typography.lineHeights.relaxed,
    marginBottom: spacing.lg,
  },
  continueButton: {
    borderRadius: radius.lg,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  continueText: {
    color: '#fff',
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
  },
});
