import { apiRequest } from './client';

export async function sendOtp(mobile: string) {
  return apiRequest('/sendOtp', {
    method: 'POST',
    body: JSON.stringify({ mobile }),
  });
}

export async function resendOtp(mobile: string) {
  return apiRequest(`/resendOtp?mobile=${encodeURIComponent(mobile)}`, {
    method: 'POST',
  });
}

export async function verifyOtp(mobile: string, otp: string) {
  return apiRequest(
    `/verifyOtp?mobile=${encodeURIComponent(mobile)}&otp=${encodeURIComponent(otp)}`,
    { method: 'POST' },
  );
}
