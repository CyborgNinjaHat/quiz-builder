export const formatQuestionCount = (count: number): string =>
  `${count} ${count === 1 ? 'question' : 'questions'}`;

export const formatQuestionNumber = (number: number): string => String(number).padStart(2, '0');
