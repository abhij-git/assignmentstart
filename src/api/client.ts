import { env } from '../config/env';
import { ApiError, ApiResponse } from './types';

async function parseResponse<T>(response: Response): Promise<ApiResponse<T>> {
  const text = await response.text();

  try {
    return JSON.parse(text) as ApiResponse<T>;
  } catch {
    throw new ApiError(
      response.ok
        ? 'Unexpected server response'
        : `Request failed (${response.status})`,
    );
  }
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
): Promise<ApiResponse<T>> {
  if (!env.isConfigured) {
    throw new ApiError(
      'Missing API token. Set EXPO_PUBLIC_API_TOKEN in your .env file.',
      'MISSING_TOKEN',
    );
  }

  const headers = new Headers(options.headers);
  headers.set('X-Api-Token', env.apiToken);

  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(`${env.apiBaseUrl}${path}`, {
    ...options,
    headers,
  });

  const payload = await parseResponse<T>(response);

  if (payload.status !== 'success') {
    throw new ApiError(
      payload.msg ?? 'Something went wrong. Please try again.',
      payload.err,
    );
  }

  return payload;
}
