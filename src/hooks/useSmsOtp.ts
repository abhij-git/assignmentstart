import { useEffect, useRef } from 'react';
import { Platform } from 'react-native';
import { extractOtpFromSms } from '../utils/validation';

type OtpVerifyModule = {
  getHash: () => Promise<string[]>;
  startOtpListener: (handler: (message: string) => void) => Promise<unknown>;
  removeListener: () => void;
};

function getOtpVerifyModule(): OtpVerifyModule | null {
  if (Platform.OS !== 'android') {
    return null;
  }

  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    return require('react-native-otp-verify') as OtpVerifyModule;
  } catch {
    return null;
  }
}

export function useSmsOtp(onOtpReceived: (otp: string) => void) {
  const handlerRef = useRef(onOtpReceived);

  useEffect(() => {
    handlerRef.current = onOtpReceived;
  }, [onOtpReceived]);

  useEffect(() => {
    const module = getOtpVerifyModule();

    if (!module) {
      return;
    }

    let isMounted = true;

    const startListener = async () => {
      try {
        await module.getHash();
        await module.startOtpListener((message) => {
          const otp = extractOtpFromSms(message);

          if (otp && isMounted) {
            handlerRef.current(otp);
          }
        });
      } catch {
        // SMS Retriever is optional; manual OTP entry remains available.
      }
    };

    startListener();

    return () => {
      isMounted = false;

      try {
        module.removeListener();
      } catch {
        // Ignore cleanup errors.
      }
    };
  }, []);
}
