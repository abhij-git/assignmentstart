const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;

export function sanitizeMobile(value: string): string {
  return value.replace(/\D/g, '').slice(0, 10);
}

export function isValidIndianMobile(mobile: string): boolean {
  return INDIAN_MOBILE_REGEX.test(mobile);
}

export function getMobileValidationError(mobile: string): string | null {
  if (!mobile) {
    return 'Enter your mobile number';
  }

  if (mobile.length < 10) {
    return 'Mobile number must be 10 digits';
  }

  if (!INDIAN_MOBILE_REGEX.test(mobile)) {
    return 'Enter a valid Indian mobile number';
  }

  return null;
}

export function isValidOtp(otp: string): boolean {
  return /^\d{4}$/.test(otp);
}

export function extractOtpFromSms(message: string): string | null {
  const match = message.match(/\b(\d{4})\b/);
  return match?.[1] ?? null;
}
