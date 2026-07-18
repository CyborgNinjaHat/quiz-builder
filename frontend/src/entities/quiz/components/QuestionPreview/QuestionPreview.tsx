import type { FC } from 'react';
import { Check } from 'lucide-react';
import clsx from 'clsx';
import { questionTypeContent } from '../../config/question-type-content';
import { formatQuestionNumber } from '../../lib/quiz-formatters';
import { questionTypes, type QuizQuestion } from '../../model/types';
import './QuestionPreview.scss';

interface QuestionPreviewProps {
  number: number;
  question: QuizQuestion;
}

export const QuestionPreview: FC<QuestionPreviewProps> = ({ number, question }) => {
  const fieldName = `question-${question.id}`;
  const content = questionTypeContent[question.type];
  const Icon = content.icon;

  return (
    <article className="question-preview">
      <div className="question-preview__heading">
        <span className="question-preview__number">{formatQuestionNumber(number)}</span>
        <span className="question-preview__type">
          <Icon size={16} aria-hidden="true" />
          {content.label}
        </span>
      </div>

      <h2 className="question-preview__text">{question.text}</h2>

      {question.type === questionTypes.multipleChoice ? (
        <div className="question-preview__options">
          {question.options.length > 0 ? (
            question.options.map((option, index) => {
              const isCorrect = Array.isArray(question.correctAnswer)
                ? question.correctAnswer.includes(option)
                : false;

              return (
                <label
                  className={clsx('question-preview__option', {
                    'question-preview__option--correct': isCorrect,
                  })}
                  key={`${option}-${index}`}
                >
                  <input
                    className="question-preview__control"
                    type="checkbox"
                    checked={isCorrect}
                    disabled
                  />
                  <span>{option}</span>
                  {isCorrect ? (
                    <span className="question-preview__correct-label">
                      <Check size={14} aria-hidden="true" />
                      Correct
                    </span>
                  ) : null}
                </label>
              );
            })
          ) : (
            <p className="question-preview__empty">No options were saved for this question.</p>
          )}
        </div>
      ) : null}

      {question.type === questionTypes.trueFalse ? (
        <div className="question-preview__options question-preview__options--inline">
          {[true, false].map((value) => {
            const isCorrect = question.correctAnswer === value;

            return (
              <label
                className={clsx('question-preview__option', {
                  'question-preview__option--correct': isCorrect,
                })}
                key={String(value)}
              >
                <input
                  className="question-preview__control"
                  type="radio"
                  name={fieldName}
                  checked={isCorrect}
                  disabled
                />
                <span>{value ? 'True' : 'False'}</span>
                {isCorrect ? (
                  <span className="question-preview__correct-label">Correct</span>
                ) : null}
              </label>
            );
          })}
        </div>
      ) : null}

      {question.type === questionTypes.shortText ? (
        <div className="question-preview__answer">
          <label className="question-preview__answer-label" htmlFor={fieldName}>
            Correct answer
          </label>
          <input
            className="question-preview__answer-input"
            id={fieldName}
            value={typeof question.correctAnswer === 'string' ? question.correctAnswer : ''}
            readOnly
          />
        </div>
      ) : null}
    </article>
  );
};
