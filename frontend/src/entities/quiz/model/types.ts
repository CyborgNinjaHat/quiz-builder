export const questionTypes = {
  multipleChoice: 'MULTIPLE_CHOICE',
  trueFalse: 'TRUE_FALSE',
  shortText: 'SHORT_TEXT',
} as const;

export type QuestionType = (typeof questionTypes)[keyof typeof questionTypes];
type CorrectAnswer = string | string[] | boolean;

export interface QuizSummary {
  id: string;
  title: string;
  questionsCount: number;
}

export interface QuizQuestion {
  id: string;
  text: string;
  type: QuestionType;
  options: string[];
  correctAnswer: CorrectAnswer;
  position: number;
}

export interface QuizDetail {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  questions: QuizQuestion[];
}

interface CreateQuestionPayload {
  text: string;
  type: QuestionType;
  options?: string[];
  correctAnswer: CorrectAnswer;
}

export interface CreateQuizPayload {
  title: string;
  questions: CreateQuestionPayload[];
}
