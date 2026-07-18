export const quizQueryKeys = {
  all: ['quizzes'] as const,
  list: () => [...quizQueryKeys.all, 'list'] as const,
  detail: (id: string) => [...quizQueryKeys.all, 'detail', id] as const,
};
