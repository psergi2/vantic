import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../theme';

type Props = {
  filled: boolean;
  size?: number;
};

export function HeartIcon({ filled, size = 22 }: Props) {
  return (
    <View style={[styles.heart, { width: size, height: size }]}>
      <View
        style={[
          styles.leftHalf,
          {
            width: size * 0.5,
            height: size * 0.6,
            borderRadius: size * 0.3,
            top: size * 0.08,
            left: 0,
            backgroundColor: filled ? colors.accent : colors.border,
          },
        ]}
      />
      <View
        style={[
          styles.rightHalf,
          {
            width: size * 0.5,
            height: size * 0.6,
            borderRadius: size * 0.3,
            top: size * 0.08,
            right: 0,
            backgroundColor: filled ? colors.accent : colors.border,
          },
        ]}
      />
      <View
        style={[
          styles.bottom,
          {
            width: size * 0.8,
            height: size * 0.8,
            borderRadius: size * 0.06,
            bottom: 0,
            left: size * 0.1,
            backgroundColor: filled ? colors.accent : colors.border,
            transform: [{ rotate: '45deg' }],
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  heart: {
    position: 'relative',
  },
  leftHalf: {
    position: 'absolute',
  },
  rightHalf: {
    position: 'absolute',
  },
  bottom: {
    position: 'absolute',
  },
});
