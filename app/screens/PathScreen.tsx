import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { colors, spacing, typography, radius } from '../theme';
import { LessonNode } from '../components/LessonNode';
import { HeartsRow } from '../components/HeartsRow';
import { StreakFlame } from '../components/StreakFlame';
import { getPathById } from '../content';
import { useStore } from '../lib/store';
import { RootStackParamList } from '../navigation/types';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Path'>;
  route: RouteProp<RootStackParamList, 'Path'>;
};

export function PathScreen({ navigation, route }: Props) {
  const { trackId, pathId } = route.params;
  const path = getPathById(trackId, pathId);
  const { completedLessons, hearts } = useStore();

  if (!path) {
    return (
      <View style={styles.error}>
        <Text style={styles.errorText}>Path not found.</Text>
      </View>
    );
  }

  function getLessonState(lessonId: string, lessonOrder: number) {
    if (completedLessons.has(lessonId)) return 'completed';
    if (lessonOrder === 1) return 'unlocked';
    const prevLesson = path!.lessons.find((l) => l.order === lessonOrder - 1);
    if (prevLesson && completedLessons.has(prevLesson.id)) return 'unlocked';
    return 'locked';
  }

  function handleLessonPress(lessonId: string) {
    if (hearts.current === 0) {
      navigation.navigate('Paywall', { reason: 'no_hearts' });
      return;
    }
    navigation.navigate('Lesson', { trackId, pathId, lessonId });
  }

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>{path.title}</Text>
        </View>
        <View style={styles.headerRight}>
          <StreakFlame size="sm" />
          <HeartsRow />
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.pathDescription}>
          {path.lessons.length} lessons · Complete in any order once unlocked
        </Text>

        {/* Map layout — staggered zig-zag */}
        {path.lessons.map((lesson, index) => {
          const state = getLessonState(lesson.id, lesson.order);
          const isLeft = index % 2 === 0;

          return (
            <View
              key={lesson.id}
              style={[
                styles.nodeRow,
                isLeft ? styles.nodeLeft : styles.nodeRight,
              ]}
            >
              {/* Connector line */}
              {index < path.lessons.length - 1 && (
                <View
                  style={[
                    styles.connector,
                    isLeft ? styles.connectorLeft : styles.connectorRight,
                  ]}
                />
              )}

              <LessonNode
                title={lesson.title}
                lessonNumber={lesson.order}
                state={state}
                onPress={() => handleLessonPress(lesson.id)}
              />
            </View>
          );
        })}

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.sm,
  },
  backButton: {
    padding: spacing.xs,
  },
  backArrow: {
    fontSize: typography.sizes.xl,
    color: colors.textPrimary,
  },
  headerCenter: {
    flex: 1,
  },
  headerTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
  },
  headerRight: {
    alignItems: 'flex-end',
    gap: 4,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  pathDescription: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
    textAlign: 'center',
  },
  nodeRow: {
    position: 'relative',
    marginBottom: spacing.xl,
  },
  nodeLeft: {
    alignItems: 'flex-start',
    paddingLeft: spacing.lg,
  },
  nodeRight: {
    alignItems: 'flex-end',
    paddingRight: spacing.lg,
  },
  connector: {
    position: 'absolute',
    bottom: -spacing.xl,
    width: 2,
    height: spacing.xl,
    backgroundColor: colors.border,
  },
  connectorLeft: {
    left: spacing.lg + 35,
  },
  connectorRight: {
    right: spacing.lg + 35,
  },
  bottomSpacer: {
    height: spacing.xxl,
  },
});
