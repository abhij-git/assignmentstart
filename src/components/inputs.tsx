import { useEffect, useRef, useState } from 'react';
import {
  NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputKeyPressEventData,
  View,
} from 'react-native';
import { colors } from '../theme/colors';

type OtpInputProps = {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  onComplete?: (value: string) => void;
  hasError?: boolean;
  disabled?: boolean;
};

export function OtpInput({
  length = 4,
  value,
  onChange,
  onComplete,
  hasError = false,
  disabled = false,
}: OtpInputProps) {
  const inputRefs = useRef<Array<TextInput | null>>([]);
  const [digits, setDigits] = useState<string[]>(
    Array.from({ length }, (_, index) => value[index] ?? ''),
  );

  useEffect(() => {
    setDigits(Array.from({ length }, (_, index) => value[index] ?? ''));
  }, [length, value]);

  const updateDigits = (nextDigits: string[]) => {
    setDigits(nextDigits);
    const nextValue = nextDigits.join('');
    onChange(nextValue);

    if (nextValue.length === length && nextDigits.every(Boolean)) {
      onComplete?.(nextValue);
    }
  };

  const focusInput = (index: number) => {
    inputRefs.current[index]?.focus();
  };

  const handleChange = (text: string, index: number) => {
    const sanitized = text.replace(/\D/g, '');

    if (!sanitized) {
      const nextDigits = [...digits];
      nextDigits[index] = '';
      updateDigits(nextDigits);
      return;
    }

    if (sanitized.length > 1) {
      const pastedDigits = sanitized.slice(0, length).split('');
      const nextDigits = Array.from({ length }, (_, digitIndex) => {
        return pastedDigits[digitIndex] ?? digits[digitIndex] ?? '';
      });
      updateDigits(nextDigits);

      const nextFocusIndex = Math.min(pastedDigits.length, length - 1);
      focusInput(nextFocusIndex);
      return;
    }

    const nextDigits = [...digits];
    nextDigits[index] = sanitized;
    updateDigits(nextDigits);

    if (index < length - 1) {
      focusInput(index + 1);
    }
  };

  const handleKeyPress = (
    event: NativeSyntheticEvent<TextInputKeyPressEventData>,
    index: number,
  ) => {
    if (event.nativeEvent.key !== 'Backspace') {
      return;
    }

    if (digits[index]) {
      const nextDigits = [...digits];
      nextDigits[index] = '';
      updateDigits(nextDigits);
      return;
    }

    if (index > 0) {
      focusInput(index - 1);
    }
  };

  return (
    <View style={styles.container}>
      {digits.map((digit, index) => (
        <TextInput
          key={index}
          ref={(ref) => {
            inputRefs.current[index] = ref;
          }}
          value={digit}
          onChangeText={(text) => handleChange(text, index)}
          onKeyPress={(event) => handleKeyPress(event, index)}
          keyboardType="number-pad"
          maxLength={length}
          editable={!disabled}
          selectTextOnFocus
          style={[
            styles.input,
            digit ? styles.inputFilled : null,
            hasError ? styles.inputError : null,
            disabled ? styles.inputDisabled : null,
          ]}
          textContentType="oneTimeCode"
          autoComplete="sms-otp"
        />
      ))}
    </View>
  );
}

type MobileInputProps = {
  value: string;
  onChange: (value: string) => void;
  hasError?: boolean;
  disabled?: boolean;
};

export function MobileInput({
  value,
  onChange,
  hasError = false,
  disabled = false,
}: MobileInputProps) {
  return (
    <View
      style={[
        styles.mobileContainer,
        hasError ? styles.mobileContainerError : null,
        disabled ? styles.mobileContainerDisabled : null,
      ]}
    >
      <View style={styles.prefix}>
        <Text style={styles.prefixText}>+91</Text>
      </View>
      <TextInput
        value={value}
        onChangeText={onChange}
        keyboardType="number-pad"
        maxLength={10}
        editable={!disabled}
        placeholder="10-digit mobile number"
        placeholderTextColor={colors.textMuted}
        style={styles.mobileInput}
        textContentType="telephoneNumber"
        autoComplete="tel"
      />
    </View>
  );
}

export function TextLink({
  label,
  onPress,
  disabled = false,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.linkButton,
        disabled && styles.linkDisabled,
        pressed && !disabled && styles.linkPressed,
      ]}
    >
      <Text style={styles.linkText}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  input: {
    flex: 1,
    minHeight: 58,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    color: colors.textPrimary,
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
  },
  inputFilled: {
    borderColor: 'rgba(34, 197, 94, 0.45)',
    backgroundColor: colors.surfaceElevated,
  },
  inputError: {
    borderColor: colors.borderError,
    backgroundColor: colors.errorSoft,
  },
  inputDisabled: {
    opacity: 0.7,
  },
  mobileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 14,
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },
  mobileContainerError: {
    borderColor: colors.borderError,
    backgroundColor: colors.errorSoft,
  },
  mobileContainerDisabled: {
    opacity: 0.7,
  },
  prefix: {
    paddingHorizontal: 16,
    borderRightWidth: 1,
    borderRightColor: colors.border,
    height: '100%',
    justifyContent: 'center',
  },
  prefixText: {
    color: colors.textSecondary,
    fontSize: 16,
    fontWeight: '600',
  },
  mobileInput: {
    flex: 1,
    minHeight: 58,
    paddingHorizontal: 16,
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '600',
  },
  linkButton: {
    alignSelf: 'center',
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  linkDisabled: {
    opacity: 0.5,
  },
  linkPressed: {
    opacity: 0.75,
  },
  linkText: {
    color: colors.accent,
    fontSize: 15,
    fontWeight: '600',
  },
});
