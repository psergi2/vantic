import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Lock } from 'lucide-react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { colors, spacing, typography, radius, shadows } from '../theme';
import { HeartsRow } from '../components/HeartsRow';
import { StreakFlame } from '../components/StreakFlame';
import { ALL_TRACKS } from '../content';
import { useStore } from '../lib/store';
import { RootStackParamList } from '../navigation/types';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};

export function HomeScreen({ navigation }: Props) {
  const { completedPaths, completedLessons } = useStore();

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.appName}>Vantic</Text>
          <Text style={styles.subtitle}>Daily Finance Skills</Text>
        </View>
        <View style={styles.headerStats}>
          <StreakFlame size="md" />
          <HeartsRow />
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {ALL_TRACKS.map((track) => (
          <View key={track.id}>
            <Text style={styles.trackTitle}>{track.title}</Text>

            {track.paths.map((path) => {
              const completedCount = path.lessons.filter((l) =>
                completedLessons.has(l.id)
              ).length;
              const isPathComplete = completedPaths.has(path.id);
              const isUnlocked = path.order === 1 || completedPaths.has(
                track.paths.find((p) => p.order === path.order - 1)?.id ?? ''
              );

              return (
                <TouchableOpacity
                  key={path.id}
                  style={[
                    styles.pathCard,
                    !isUnlocked && styles.pathCardLocked,
                    isPathComplete && styles.pathCardComplete,
                    shadows.md,
                  ]}
                  onPress={() =>
                    isUnlocked &&
                    navigation.navigate('Path', {
                      trackId: track.id,
                      pathId: path.id,
                    })
                  }
                  disabled={!isUnlocked}
                  activeOpacity={0.8}
                  accessibilityRole="button"
                  accessibilityLabel={`${path.title}, ${completedCount} of ${path.lessons.length} lessons complete. ${isUnlocked ? 'Available' : 'Locked'}.`}
                >
                  <View style={styles.pathCardInner}>
                    <View style={styles.pathMeta}>
                      <Text style={styles.pathOrder}>Path {path.order}</Text>
                      {isPathComplete && (
                        <View style={styles.completeBadge}>
                          <Text style={styles.completeBadgeText}>Complete</Text>
                        </View>
                      )}
                      {!isUnlocked && (
                        <View style={styles.lockLabel}>
                          <Lock size={11} color={colors.lockedText} strokeWidth={2} />
                          <Text style={styles.lockLabelText}>Locked</Text>
                        </View>
                      )}
                    </View>
                    <Text
                      style={[
                        styles.pathTitle,
                        { color: isUnlocked ? colors.textPrimary : colors.lockedText },
                      ]}
                    >
                      {path.title}
                    </Text>
                    <Text style={styles.pathProgress}>
                      {completedCount}/{path.lessons.length} lessons
                    </Text>

                    {/* Progress bar */}
                    <View style={styles.progressTrack}>
                      <View
                        style={[
                          styles.progressFill,
                          {
                            width: `${(completedCount / path.lessons.length) * 100}%`,
                            backgroundColor: isPathComplete
                              ? colors.completed
                              : colors.primary,
                          },
                        ]}
                      />
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  appName: {
    fontSize: typography.sizes.xxl,
    fontWeight: typography.weights.extrabold,
    color: colors.textPrimary,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  headerStats: {
    alignItems: 'flex-end',
    gap: spacing.xs,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    gap: spacing.md,
    paddingBottom: spacing.xxl,
  },
  trackTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: spacing.sm,
  },
  pathCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  pathCardLocked: {
    opacity: 0.5,
  },
  pathCardComplete: {
    borderColor: colors.completed,
  },
  pathCardInner: {
    padding: spacing.lg,
    gap: spacing.xs,
  },
  pathMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  pathOrder: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semibold,
    color: colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  completeBadge: {
    backgroundColor: colors.completedBg,
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  completeBadgeText: {
    color: colors.completed,
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semibold,
  },
  lockLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  lockLabelText: {
    fontSize: typography.sizes.xs,
    color: colors.lockedText,
  },
  pathTitle: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold,
    marginTop: 2,
  },
  pathProgress: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  progressTrack: {
    height: 6,
    backgroundColor: colors.surfaceElevated,
    borderRadius: radius.full,
    overflow: 'hidden',
    marginTop: spacing.xs,
  },
  progressFill: {
    height: '100%',
    borderRadius: radius.full,
    minWidth: 2,
  },
});
