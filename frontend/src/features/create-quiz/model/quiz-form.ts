import { questionTypes, type CreateQuizPayload, type QuestionType } from '@/entities/quiz';

interface ChoiceOptionFormValue {
  text: string;
  isCorrect: boolean;
}

export interface QuestionFormValue {
  type: QuestionType;
  text: string;
  booleanAnswer: '' | 'true' | 'false';
  shortAnswer: string;
  options: ChoiceOptionFormValue[];
  choiceValidation: string;
}

export interface QuizFormValues {
  title: string;
  questions: QuestionFormValue[];
}

export const createQuestion = (type: QuestionType): QuestionFormValue => {
  return {
    type,
    text: '',
    booleanAnswer: '',
    shortAnswer: '',
    options:
      type === questionTypes.multipleChoice
        ? [
            { text: '', isCorrect: false },
            { text: '', isCorrect: false },
          ]
        : [],
    choiceValidation: '',
  };
};

export const toCreateQuizPayload = (values: QuizFormValues): CreateQuizPayload => {
  return {
    title: values.title.trim(),
    questions: values.questions.map((question) => {
      const baseQuestion = { text: question.text.trim(), type: question.type };

      if (question.type === questionTypes.trueFalse) {
        return { ...baseQuestion, correctAnswer: question.booleanAnswer === 'true' };
      }

      if (question.type === questionTypes.shortText) {
        return { ...baseQuestion, correctAnswer: question.shortAnswer.trim() };
      }

      const options = question.options.map((option) => ({
        text: option.text.trim(),
        isCorrect: option.isCorrect,
      }));

      return {
        ...baseQuestion,
        options: options.map((option) => option.text),
        correctAnswer: options.filter((option) => option.isCorrect).map((option) => option.text),
      };
    }),
  };
};

export const validateRequiredText = (value: string, message: string): true | string =>
  value.trim().length > 0 || message;
