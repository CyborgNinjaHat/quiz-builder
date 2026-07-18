import axios from 'axios';

interface ApiErrorBody {
  error?: string;
  message?: string | string[];
}

export const getApiErrorMessage = (error: unknown, fallback: string): string => {
  if (!axios.isAxiosError<ApiErrorBody>(error)) {
    return fallback;
  }

  if (!error.response) {
    return 'The API is unavailable. Check that the backend is running and try again.';
  }

  const message = error.response.data?.message;

  if (Array.isArray(message)) {
    return message[0] || fallback;
  }

  return message || error.response.data?.error || fallback;
};

export const getApiErrorStatus = (error: unknown): number | undefined =>
  axios.isAxiosError(error) ? error.response?.status : undefined;
