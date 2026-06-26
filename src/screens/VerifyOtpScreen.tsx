import { useCallback, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { resendOtp, verifyOtp } from '../api/otp';
import { ApiError } from '../api/types';
import { OtpInput, TextLink } from '../components/inputs';
import {
  ErrorBanner,
  PrimaryButton,
  ScreenShell,
  SuccessBanner,
} from '../components/ui';
import { useResendCooldown } from '../hooks/useResendCooldown';
import { useSmsOtp } from '../hooks/useSmsOtp';
import { VerifyOtpScreenProps } from '../navigation/types';
import { colors } from '../theme/colors';
import { isValidOtp } from '../utils/validation';

export function VerifyOtpScreen({ navigation, route }: VerifyOtpScreenProps) {
  const { mobile } = route.params;
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const verifyInFlight = useRef(false);
  const { canResend, secondsLeft, restart } = useResendCooldown(60);

  const handleVerify = useCallback(
    async (nextOtp: string) => {
      if (verifyInFlight.current || loading) {
        return;
      }

      if (!isValidOtp(nextOtp)) {
        setError('Enter the 4-digit OTP');
        return;
      }

      verifyInFlight.current = true;
      setLoading(true);
      setError(null);
      setInfoMessage(null);

      try {
        await verifyOtp(mobile, nextOtp);
        navigation.replace('Success', { mobile });
      } catch (err) {
        const message =
          err instanceof ApiError
            ? err.message
            : 'Invalid OTP. Please try again.';
        setError(message);
        setOtp('');
      } finally {
        setLoading(false);
        verifyInFlight.current = false;
      }
    },
    [loading, mobile, navigation],
  );

  const handleOtpFromSms = useCallback(
    (receivedOtp: string) => {
      setOtp(receivedOtp);
      handleVerify(receivedOtp);
    },
    [handleVerify],
  );

  useSmsOtp(handleOtpFromSms);

  const handleResend = async () => {
    if (!canResend || resending) {
      return;
    }

    setResending(true);
    setError(null);
    setInfoMessage(null);
    setOtp('');

    try {
      const response = await resendOtp(mobile);
      setInfoMessage(response.msg ?? 'OTP resent successfully.');
      restart();
    } catch (err) {
      const message =
        err instanceof ApiError
          ? err.message
          : 'Unable to resend OTP. Please try again.';
      setError(message);
    } finally {
      setResending(false);
    }
  };

  const formattedMobile = `+91 ${mobile.slice(0, 5)} ${mobile.slice(5)}`;

  return (
    <ScreenShell
      footer={
        <View style={styles.footerActions}>
          <PrimaryButton
            label={
              canResend
                ? 'Resend OTP'
                : `Resend OTP in ${secondsLeft}s`
            }
            variant="ghost"
            disabled={!canResend}
            loading={resending}
            onPress={handleResend}
          />
          <TextLink
            label="Change number"
            disabled={loading || resending}
            onPress={() => navigation.goBack()}
          />
        </View>
      }
    >
      <Text style={styles.eyebrow}>Verification</Text>
      <Text style={styles.title}>Enter OTP</Text>
      <Text style={styles.subtitle}>
        We sent a 4-digit code to{' '}
        <Text style={styles.mobileHighlight}>{formattedMobile}</Text>
      </Text>

      {error ? <ErrorBanner message={error} /> : null}
      {infoMessage ? <SuccessBanner message={infoMessage} /> : null}

      <View style={styles.otpBlock}>
        <OtpInput
          value={otp}
          onChange={(value) => {
            setOtp(value);
            if (error) {
              setError(null);
            }
          }}
          onComplete={handleVerify}
          hasError={Boolean(error)}
          disabled={loading || resending}
        />
        {loading ? (
          <Text style={styles.verifyingText}>Verifying OTP...</Text>
        ) : (
          <Text style={styles.helper}>
            OTP auto-fills on Android when SMS arrives.
          </Text>
        )}
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  eyebrow: {
    color: colors.accent,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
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
  mobileHighlight: {
    color: colors.textPrimary,
    fontWeight: '700',
  },
  otpBlock: {
    gap: 14,
  },
  helper: {
    color: colors.textMuted,
    fontSize: 13,
    textAlign: 'center',
  },
  verifyingText: {
    color: colors.accent,
    fontSize: 13,
    textAlign: 'center',
    fontWeight: '600',
  },
  footerActions: {
    gap: 8,
  },
});
