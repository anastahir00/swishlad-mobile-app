import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, styles as s } from './controls';

export const fields = ['name', 'phone', 'address', 'city'] as const;
export type Field = (typeof fields)[number];
const labels = {
  name: 'Full name',
  phone: 'Phone number',
  address: 'Street address',
  city: 'City',
};

export function validate(field: Field, text: string) {
  const value = text.trim();
  if (!value) {
    return 'Enter your ' + labels[field].toLowerCase() + '.';
  }
  // Sprint 1 uses Pakistani mobile numbers until a shared validator is available.
  if (
    field === 'phone' &&
    (!/^\+?\d+(?:[ -]+\d+)*$/.test(value) ||
      !/^(?:0|\+92)3\d{9}$/.test(value.replace(/[ -]/g, '')))
  ) {
    return 'Enter a valid mobile number starting with 03 or +92 3.';
  }
  return '';
}

type Props = {
  field: Field;
  value: string;
  error?: string;
  inputRef: React.Ref<React.ComponentRef<typeof TextInput>>;
  onChangeText: (value: string) => void;
  onNext?: () => void;
};

export function DeliveryInput({
  field,
  value,
  error,
  inputRef,
  onChangeText,
  onNext,
}: Props) {
  const [focused, setFocused] = useState(false);
  const address = field === 'address';
  return (
    <View style={s.compact}>
      <Text style={s.label}>{labels[field]}</Text>
      <TextInput
        placeholder={
          {
            name: 'First and last name',
            phone: '03XX XXXXXXX',
            address: 'House, street and area',
            city: 'Your city',
          }[field]
        }
        placeholderTextColor={colors.muted}
        ref={inputRef}
        value={value}
        accessibilityLabel={labels[field]}
        accessibilityHint={error || undefined}
        onChangeText={onChangeText}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        keyboardType={field === 'phone' ? 'phone-pad' : 'default'}
        autoCapitalize={field === 'phone' ? 'none' : 'words'}
        multiline={address}
        returnKeyType={address ? 'default' : onNext ? 'next' : 'done'}
        onSubmitEditing={onNext}
        style={[
          s.body,
          styles.input,
          address && styles.address,
          focused && styles.focus,
          error ? styles.invalid : null,
        ]}
      />
      {error ? (
        <Text accessibilityLiveRegion="polite" style={s.error}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderRadius: 12,
    borderColor: '#A5AEC0',
    backgroundColor: '#FAFBFE',
    padding: 12,
    minHeight: 48,
  },
  address: { minHeight: 96, textAlignVertical: 'top' },
  focus: { borderColor: colors.accent, borderWidth: 2, padding: 11 },
  invalid: { borderColor: colors.error },
});
