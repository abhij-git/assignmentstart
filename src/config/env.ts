const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_BASE_URL ?? 'https://stapubox.com/trial';

const API_TOKEN = process.env.EXPO_PUBLIC_API_TOKEN ?? '';

export const env = {
  apiBaseUrl: API_BASE_URL.replace(/\/$/, ''),
  apiToken: API_TOKEN,
  isConfigured: API_TOKEN.length > 0,
};
