const fallbackApiUrl = 'http://localhost:3000';

const normalizeBaseUrl = (value: string): string => value.trim().replace(/\/+$/, '');

export const env = {
  apiBaseUrl: normalizeBaseUrl(import.meta.env.VITE_API_BASE_URL || fallbackApiUrl),
} as const;
