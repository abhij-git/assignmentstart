import { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ApiError } from '../api/types';
import { sendOtp } from '../api/otp';
import {
  BrandMark,
  ErrorBanner,
  PrimaryButton,
  ScreenShell,
  SuccessBanner,
} from '../components/ui';
import { MobileInput } from '../components/inputs';
import { SendOtpScreenProps } from '../navigation/types';
import { colors } from '../theme/colors';
import {
  getMobileValidationError,
  sanitizeMobile,
} from '../utils/validation';

export function SendOtpScreen({ navigation }: SendOtpScreenProps) {
  const [mobile, setMobile] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const validationError = useMemo(
    () => (mobile.length === 10 ? getMobileValidationError(mobile) : null),
    [mobile],
  );

  const handleMobileChange = (value: string) => {
    setMobile(sanitizeMobile(value));
    setError(null);
    setSuccessMessage(null);
  };

  const handleSendOtp = async () => {
    const nextError = getMobileValidationError(mobile);

    if (nextError) {
      setError(nextError);
      return;
    }

    setLoading(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const response = await sendOtp(mobile);
      setSuccessMessage(response.msg ?? 'OTP sent successfully.');
      navigation.navigate('VerifyOtp', { mobile });
    } catch (err) {
      const message =
        err instanceof ApiError
          ? err.message
          : 'Unable to send OTP. Check your connection and try again.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenShell
      footer={
        <PrimaryButton
          label="Send OTP"
          loading={loading}
          onPress={handleSendOtp}
        />
      }
    >
      <BrandMark />

      <Text style={styles.title}>Login with OTP</Text>
      <Text style={styles.subtitle}>
        Enter your mobile number to receive a 4-digit verification code.
      </Text>

      {error ? <ErrorBanner message={error} /> : null}
      {successMessage ? <SuccessBanner message={successMessage} /> : null}

      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Mobile number</Text>
        <MobileInput
          value={mobile}
          onChange={handleMobileChange}
          hasError={Boolean(error || validationError)}
          disabled={loading}
        />
        {validationError ? (
          <Text style={styles.inlineError}>{validationError}</Text>
        ) : (
          <Text style={styles.helper}>India numbers only. No leading zero.</Text>
        )}
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  title: {
    color: colors.textPrimary,
    fontSize: 30,
    fontWeight: '800',
    marginBottom: 10,
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 24,
  },
  fieldGroup: {
    gap: 10,
  },
  label: {
    color: colors.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  helper: {
    color: colors.textMuted,
    fontSize: 13,
  },
  inlineError: {
    color: '#FCA5A5',
    fontSize: 13,
  },
});
