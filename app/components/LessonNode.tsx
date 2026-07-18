import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { Check, Lock } from 'lucide-react-native';
import { colors, typography, radius, shadows } from '../theme';

type NodeState = 'locked' | 'unlocked' | 'completed';

type Props = {
  title: string;
  lessonNumber: number;
  state: NodeState;
  onPress: () => void;
};

export function LessonNode({ title, lessonNumber, state, onPress }: Props) {
  const isLocked = state === 'locked';
  const isCompleted = state === 'completed';

  const nodeColor = isLocked
    ? colors.locked
    : isCompleted
    ? colors.completed
    : colors.primary;

  const textColor = isLocked ? colors.lockedText : colors.textPrimary;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isLocked}
      activeOpacity={0.8}
      accessibilityRole="button"
      accessibilityLabel={`Lesson ${lessonNumber}: ${title}. ${state === 'locked' ? 'Locked' : state === 'completed' ? 'Completed' : 'Available'}`}
      style={styles.wrapper}
    >
      <View
        style={[
          styles.node,
          { backgroundColor: nodeColor },
          !isLocked && shadows.primary,
        ]}
      >
        {isCompleted ? (
          <Check size={28} color={colors.textPrimary} strokeWidth={2.5} />
        ) : isLocked ? (
          <Lock size={22} color={colors.lockedText} strokeWidth={2} />
        ) : (
          <Text style={[styles.number, { color: colors.textPrimary }]}>
            {lessonNumber}
          </Text>
        )}
      </View>
      <Text style={[styles.title, { color: textColor }]} numberOfLines={2}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    gap: 8,
    width: 90,
  },
  node: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  number: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.extrabold,
  },
  title: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semibold,
    textAlign: 'center',
    maxWidth: 80,
  },
});
