export type ApiStatus = 'success' | 'failed' | string;

export interface ApiResponse<T = unknown> {
  status: ApiStatus;
  msg?: string;
  err?: string;
  data?: T;
}

export class ApiError extends Error {
  code?: string;

  constructor(message: string, code?: string) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
  }
}
