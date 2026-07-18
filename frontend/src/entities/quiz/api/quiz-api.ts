import { httpClient } from '@/shared/api/http-client';
import type { CreateQuizPayload, QuizDetail, QuizSummary } from '../model/types';

export const getQuizzes = async (): Promise<QuizSummary[]> => {
  const response = await httpClient.get<QuizSummary[]>('/quizzes');
  return response.data;
};

export const getQuiz = async (id: string): Promise<QuizDetail> => {
  const response = await httpClient.get<QuizDetail>(`/quizzes/${encodeURIComponent(id)}`);
  return response.data;
};

export const createQuiz = async (payload: CreateQuizPayload): Promise<QuizDetail> => {
  const response = await httpClient.post<QuizDetail>('/quizzes', payload);
  return response.data;
};

export const deleteQuiz = async (id: string): Promise<void> => {
  await httpClient.delete(`/quizzes/${encodeURIComponent(id)}`);
};
