import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, spacing, radius, typography } from '../../theme';

type Props = {
  title: string;
  accessibilityLabel?: string;
  onPress: () => void;
  disabled?: boolean;
};

export function PrimaryButton({
  title,
  accessibilityLabel = title,
  onPress,
  disabled = false,
}: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: radius,
    backgroundColor: colors.accent,
    minWidth: 48,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.sm,
  },
  pressed: { opacity: 0.8 },
  disabled: { backgroundColor: colors.muted },
  text: { ...typography.label, color: colors.surface, textAlign: 'center' },
});
