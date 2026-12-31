import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Local equivalents of #5 until the shared theme is merged.
export const colors = {
  ink: '#171717',
  muted: '#525965',
  accent: '#244BDB',
  border: '#D8DBE3',
  error: '#B42318',
  surface: '#FFFFFF',
  tint: '#EEF3FF',
};
export const styles = StyleSheet.create({
  wide: { padding: 32 },
  stack: { flexDirection: 'row', paddingLeft: 10 },
  mini: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 2,
    borderColor: '#142248',
    marginLeft: -10,
    backgroundColor: colors.tint,
  },
  screen: { flex: 1, backgroundColor: '#F4F6FA' },
  banner: {
    backgroundColor: '#142248',
    borderRadius: 18,
    padding: 20,
    gap: 12,
  },
  eyebrow: {
    fontSize: 12,
    letterSpacing: 1.4,
    fontWeight: '700',
    color: '#C4D5FF',
  },
  amount: {
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -1,
    color: colors.surface,
  },
  line: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  grow: { flex: 1, gap: 4 },
  photo: {
    width: 56,
    height: 68,
    borderRadius: 10,
    backgroundColor: colors.tint,
  },
  badge: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.accent,
    backgroundColor: colors.tint,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  note: {
    fontSize: 14,
    color: colors.muted,
    lineHeight: 21,
    textAlign: 'center',
  },
  content: {
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
    padding: 16,
    paddingBottom: 32,
    gap: 16,
  },
  group: { gap: 16 },
  compact: { gap: 4 },
  title: { fontWeight: '800', fontSize: 24, color: colors.ink },
  heading: { fontWeight: '700', fontSize: 20, color: colors.ink },
  body: { fontSize: 16, color: colors.ink },
  label: { fontSize: 16, fontWeight: '600', color: colors.ink },
  hint: { fontSize: 14, color: colors.muted },
  error: { fontSize: 14, color: colors.error },
  panel: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 16,
    gap: 16,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    gap: 8,
  },
  rule: { borderTopWidth: 1, borderColor: colors.border, paddingTop: 16 },
  accent: { color: colors.accent },
  action: {
    minHeight: 48,
    borderRadius: 12,
    backgroundColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 12,
  },
  secondary: { backgroundColor: colors.tint },
  disabled: { backgroundColor: colors.muted },
  pressed: { opacity: 0.76 },
  white: { color: colors.surface },
  center: { textAlign: 'center' },
  hero: {
    alignItems: 'center',
    gap: 12,
    padding: 24,
    backgroundColor: '#142248',
    borderRadius: 18,
  },
  check: {
    fontSize: 32,
    color: colors.accent,
    backgroundColor: colors.tint,
    borderRadius: 48,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
});

export function Page({ children }: React.PropsWithChildren) {
  return (
    <SafeAreaView style={styles.screen} edges={['left', 'right', 'bottom']}>
      {children}
    </SafeAreaView>
  );
}

export function Action({
  title,
  onPress,
  disabled = false,
  secondary = false,
}: {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  secondary?: boolean;
}) {
  return (
    <Pressable
      accessibilityLabel={title}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.action,
        secondary && styles.secondary,
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      <Text
        style={[
          styles.label,
          styles.center,
          secondary && !disabled ? styles.accent : styles.white,
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}

export function money(paisa: number) {
  const fraction = paisa % 100;
  return (
    'Rs ' +
    Math.floor(paisa / 100).toLocaleString('en-US') +
    (fraction ? '.' + String(fraction).padStart(2, '0') : '')
  );
}

export function Detail({
  label,
  value,
  total = false,
}: {
  label: string;
  value: string;
  total?: boolean;
}) {
  return (
    <View style={[styles.row, total && styles.rule]}>
      <Text style={total ? styles.heading : styles.body}>{label}</Text>
      <Text style={total ? [styles.heading, styles.accent] : styles.label}>
        {value}
      </Text>
    </View>
  );
}
