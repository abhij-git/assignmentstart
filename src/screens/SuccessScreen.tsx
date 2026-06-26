import { StyleSheet, Text, View } from 'react-native';
import {
  BrandMark,
  PrimaryButton,
  ScreenShell,
} from '../components/ui';
import { SuccessScreenProps } from '../navigation/types';
import { colors } from '../theme/colors';

export function SuccessScreen({ navigation, route }: SuccessScreenProps) {
  const { mobile } = route.params;
  const formattedMobile = `+91 ${mobile.slice(0, 5)} ${mobile.slice(5)}`;

  return (
    <ScreenShell
      footer={
        <PrimaryButton
          label="Continue"
          onPress={() =>
            navigation.reset({
              index: 0,
              routes: [{ name: 'SendOtp' }],
            })
          }
        />
      }
    >
      <BrandMark />

      <View style={styles.card}>
        <View style={styles.checkCircle}>
          <Text style={styles.checkMark}>✓</Text>
        </View>
        <Text style={styles.title}>You&apos;re in!</Text>
        <Text style={styles.subtitle}>
          {formattedMobile} has been verified successfully.
        </Text>
        <Text style={styles.caption}>
          Welcome to StapuBox. Your sports experience starts here.
        </Text>
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 28,
    alignItems: 'center',
    gap: 12,
  },
  checkCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.successSoft,
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  checkMark: {
    color: colors.success,
    fontSize: 34,
    fontWeight: '800',
  },
  title: {
    color: colors.textPrimary,
    fontSize: 28,
    fontWeight: '800',
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
  },
  caption: {
    color: colors.textMuted,
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: 4,
  },
});
