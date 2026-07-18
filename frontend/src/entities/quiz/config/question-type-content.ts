import { CheckSquare, TextCursorInput, ToggleLeft, type LucideIcon } from 'lucide-react';
import { questionTypes, type QuestionType } from '../model/types';

interface QuestionTypeContent {
  label: string;
  description: string;
  icon: LucideIcon;
}

export const questionTypeContent: Record<QuestionType, QuestionTypeContent> = {
  [questionTypes.trueFalse]: {
    label: 'True / False',
    description: 'Choose one correct statement value.',
    icon: ToggleLeft,
  },
  [questionTypes.shortText]: {
    label: 'Short answer',
    description: 'Set a concise written answer.',
    icon: TextCursorInput,
  },
  [questionTypes.multipleChoice]: {
    label: 'Multiple choice',
    description: 'Add options and mark every correct one.',
    icon: CheckSquare,
  },
};

export const questionTypeOrder: QuestionType[] = [
  questionTypes.trueFalse,
  questionTypes.shortText,
  questionTypes.multipleChoice,
];
