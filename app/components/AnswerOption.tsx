import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors, typography, spacing, radius, shadows } from '../theme';

type SelectionState = 'idle' | 'selected' | 'correct' | 'incorrect';

type Props = {
  label: string;
  index: number;
  state: SelectionState;
  onPress: () => void;
  disabled: boolean;
};

export function AnswerOption({ label, index, state, onPress, disabled }: Props) {
  const optionLetters = ['A', 'B', 'C', 'D'];
  const letter = optionLetters[index] ?? String(index + 1);

  const bgColor =
    state === 'correct'
      ? colors.successBg
      : state === 'incorrect'
      ? colors.errorBg
      : state === 'selected'
      ? colors.surfaceElevated
      : colors.surface;

  const borderColor =
    state === 'correct'
      ? colors.success
      : state === 'incorrect'
      ? colors.error
      : state === 'selected'
      ? colors.primary
      : colors.border;

  const letterBg =
    state === 'correct'
      ? colors.success
      : state === 'incorrect'
      ? colors.error
      : state === 'selected'
      ? colors.primary
      : colors.surfaceElevated;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
      accessibilityRole="radio"
      accessibilityLabel={`Option ${letter}: ${label}`}
      accessibilityState={{ selected: state === 'selected' || state === 'correct' || state === 'incorrect' }}
      style={[
        styles.container,
        {
          backgroundColor: bgColor,
          borderColor,
        },
        state !== 'idle' && shadows.sm,
      ]}
    >
      <View style={[styles.letterBadge, { backgroundColor: letterBg }]}>
        <Text style={styles.letter}>{letter}</Text>
      </View>
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
}

import { View } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 2,
  },
  letterBadge: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  letter: {
    color: colors.textPrimary,
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
  },
  label: {
    color: colors.textPrimary,
    fontSize: typography.sizes.md,
    lineHeight: typography.sizes.md * typography.lineHeights.normal,
    flex: 1,
  },
});
