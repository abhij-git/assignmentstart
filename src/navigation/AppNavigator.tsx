import {
  createNativeStackNavigator,
  NativeStackNavigationOptions,
} from '@react-navigation/native-stack';
import { SendOtpScreen } from '../screens/SendOtpScreen';
import { SuccessScreen } from '../screens/SuccessScreen';
import { VerifyOtpScreen } from '../screens/VerifyOtpScreen';
import { colors } from '../theme/colors';
import { RootStackParamList } from './routes';

const Stack = createNativeStackNavigator<RootStackParamList>();

const screenOptions: NativeStackNavigationOptions = {
  headerShown: false,
  animation: 'slide_from_right',
  contentStyle: { backgroundColor: colors.background },
};

export function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="SendOtp" screenOptions={screenOptions}>
      <Stack.Screen name="SendOtp" component={SendOtpScreen} />
      <Stack.Screen name="VerifyOtp" component={VerifyOtpScreen} />
      <Stack.Screen
        name="Success"
        component={SuccessScreen}
        options={{ animation: 'fade' }}
      />
    </Stack.Navigator>
  );
}
