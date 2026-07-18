import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Flame } from 'lucide-react-native';
import { useStore } from '../lib/store';
import { colors, typography, spacing } from '../theme';

type Props = {
  size?: 'sm' | 'md' | 'lg';
};

const ICON_SIZES = { sm: 14, md: 20, lg: 28 } as const;
const TEXT_SIZES = { sm: 13, md: 16, lg: 24 } as const;

export function StreakFlame({ size = 'md' }: Props) {
  const { streak } = useStore();
  const count = streak.current;
  const iconSize = ICON_SIZES[size];
  const textSize = TEXT_SIZES[size];
  const activeColor = count > 0 ? colors.accentGold : colors.textMuted;

  return (
    <View style={styles.row} accessibilityLabel={`${count} day streak`}>
      <Flame size={iconSize} color={activeColor} strokeWidth={2} />
      <Text style={[styles.count, { fontSize: textSize, color: activeColor }]}>
        {count}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs / 2,
  },
  count: {
    fontWeight: typography.weights.bold,
  },
});
