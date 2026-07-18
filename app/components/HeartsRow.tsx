import React from 'react';
import { View, StyleSheet } from 'react-native';
import { HeartIcon } from './HeartIcon';
import { useStore } from '../lib/store';
import { spacing } from '../theme';

export function HeartsRow() {
  const { hearts } = useStore();

  return (
    <View style={styles.row} accessibilityLabel={`${hearts.current} of ${hearts.max} hearts remaining`}>
      {Array.from({ length: hearts.max }).map((_, i) => (
        <HeartIcon key={i} filled={i < hearts.current} size={22} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.xs,
    alignItems: 'center',
  },
});
