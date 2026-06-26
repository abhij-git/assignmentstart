import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from './routes';

export type SendOtpScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'SendOtp'
>;

export type VerifyOtpScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'VerifyOtp'
>;

export type SuccessScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Success'
>;
