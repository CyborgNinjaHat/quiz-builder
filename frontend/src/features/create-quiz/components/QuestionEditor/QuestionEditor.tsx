import type { FC } from 'react';
import { Plus, Trash, X } from 'lucide-react';
import clsx from 'clsx';
import {
  useFieldArray,
  type Control,
  type FieldErrors,
  type UseFormGetValues,
  type UseFormRegister,
} from 'react-hook-form';
import {
  formatQuestionNumber,
  questionTypeContent,
  questionTypes,
  type QuestionType,
} from '@/entities/quiz';
import {
  validateRequiredText,
  type QuestionFormValue,
  type QuizFormValues,
} from '../../model/quiz-form';
import './QuestionEditor.scss';

interface QuestionEditorProps {
  index: number;
  questionType: QuestionType;
  control: Control<QuizFormValues>;
  register: UseFormRegister<QuizFormValues>;
  getValues: UseFormGetValues<QuizFormValues>;
  errors: FieldErrors<QuestionFormValue> | undefined;
  onRemove: () => void;
}

export const QuestionEditor: FC<QuestionEditorProps> = ({
  index,
  questionType,
  control,
  register,
  getValues,
  errors,
  onRemove,
}) => {
  const content = questionTypeContent[questionType];
  const Icon = content.icon;
  const options = useFieldArray({ control, name: `questions.${index}.options` });

  const validateChoices = (): true | string => {
    const values = getValues(`questions.${index}.options`);
    const normalized = values.map((option) => option.text.trim().toLocaleLowerCase());

    if (values.length < 2) return 'Add at least two options.';
    if (normalized.some((option) => !option)) return true;
    if (new Set(normalized).size !== normalized.length) return 'Each option must be unique.';
    if (!values.some((option) => option.isCorrect)) return 'Mark at least one correct option.';

    return true;
  };

  return (
    <article className="question-editor">
      <header className="question-editor__header">
        <div className="question-editor__identity">
          <span className="question-editor__index">{formatQuestionNumber(index + 1)}</span>
          <span className="question-editor__type">
            <Icon size={16} aria-hidden="true" />
            {content.label}
          </span>
        </div>
        <button
          className="question-editor__remove"
          type="button"
          onClick={onRemove}
          aria-label={`Remove question ${index + 1}`}
        >
          <Trash size={18} aria-hidden="true" />
          <span className="question-editor__remove-label">Remove</span>
        </button>
      </header>

      <div className="question-editor__field">
        <label className="question-editor__label" htmlFor={`question-${index}-text`}>
          Question text
        </label>
        <textarea
          className={clsx('question-editor__textarea', {
            'question-editor__textarea--error': errors?.text,
          })}
          id={`question-${index}-text`}
          rows={3}
          required
          placeholder="Write a clear question"
          aria-invalid={Boolean(errors?.text)}
          {...register(`questions.${index}.text`, {
            validate: (value) => validateRequiredText(value, 'Enter the question text.'),
          })}
        />
        {errors?.text?.message ? (
          <p className="question-editor__error" role="alert">
            {errors.text.message}
          </p>
        ) : null}
      </div>

      {questionType === questionTypes.trueFalse ? (
        <fieldset className="question-editor__fieldset">
          <legend className="question-editor__legend">Correct answer</legend>
          <div className="question-editor__radio-group">
            {[
              { value: 'true', label: 'True' },
              { value: 'false', label: 'False' },
            ].map((answer) => (
              <label className="question-editor__radio-option" key={answer.value}>
                <input
                  className="question-editor__control"
                  type="radio"
                  value={answer.value}
                  {...register(`questions.${index}.booleanAnswer`, {
                    validate: (value) => value !== '' || 'Choose True or False.',
                  })}
                />
                <span className="question-editor__radio-label">{answer.label}</span>
              </label>
            ))}
          </div>
          {errors?.booleanAnswer?.message ? (
            <p className="question-editor__error" role="alert">
              {errors.booleanAnswer.message}
            </p>
          ) : null}
        </fieldset>
      ) : null}

      {questionType === questionTypes.shortText ? (
        <div className="question-editor__field question-editor__field--answer">
          <label className="question-editor__label" htmlFor={`question-${index}-answer`}>
            Correct answer
          </label>
          <input
            className={clsx('question-editor__input', {
              'question-editor__input--error': errors?.shortAnswer,
            })}
            id={`question-${index}-answer`}
            type="text"
            required
            placeholder="Enter the expected answer"
            aria-invalid={Boolean(errors?.shortAnswer)}
            {...register(`questions.${index}.shortAnswer`, {
              validate: (value) => validateRequiredText(value, 'Enter the correct answer.'),
            })}
          />
          {errors?.shortAnswer?.message ? (
            <p className="question-editor__error" role="alert">
              {errors.shortAnswer.message}
            </p>
          ) : null}
        </div>
      ) : null}

      {questionType === questionTypes.multipleChoice ? (
        <fieldset className="question-editor__fieldset">
          <div className="question-editor__options-heading">
            <div>
              <legend className="question-editor__legend">Answer options</legend>
              <p className="question-editor__help">Check every option that is correct.</p>
            </div>
            <button
              className="question-editor__add-option"
              type="button"
              onClick={() => options.append({ text: '', isCorrect: false })}
            >
              <Plus size={16} aria-hidden="true" />
              Add option
            </button>
          </div>

          <input
            type="hidden"
            {...register(`questions.${index}.choiceValidation`, { validate: validateChoices })}
          />

          <div className="question-editor__options">
            {options.fields.map((option, optionIndex) => (
              <div className="question-editor__option" key={option.id}>
                <label className="question-editor__correct-toggle">
                  <input
                    className="question-editor__control"
                    type="checkbox"
                    {...register(`questions.${index}.options.${optionIndex}.isCorrect`)}
                  />
                  <span>Correct</span>
                </label>

                <div className="question-editor__option-field">
                  <label
                    className="question-editor__option-label"
                    htmlFor={`question-${index}-option-${optionIndex}`}
                  >
                    Option {optionIndex + 1}
                  </label>
                  <div className="question-editor__option-input-row">
                    <input
                      className={clsx('question-editor__input', {
                        'question-editor__input--error': errors?.options?.[optionIndex]?.text,
                      })}
                      id={`question-${index}-option-${optionIndex}`}
                      type="text"
                      required
                      placeholder="Enter an answer option"
                      aria-invalid={Boolean(errors?.options?.[optionIndex]?.text)}
                      {...register(`questions.${index}.options.${optionIndex}.text`, {
                        validate: (value) => validateRequiredText(value, 'Enter this option.'),
                      })}
                    />
                    <button
                      className="question-editor__remove-option"
                      type="button"
                      onClick={() => options.remove(optionIndex)}
                      disabled={options.fields.length <= 2}
                      aria-label={`Remove option ${optionIndex + 1}`}
                    >
                      <X size={18} aria-hidden="true" />
                    </button>
                  </div>
                  {errors?.options?.[optionIndex]?.text?.message ? (
                    <p className="question-editor__error" role="alert">
                      {errors.options[optionIndex].text.message}
                    </p>
                  ) : null}
                </div>
              </div>
            ))}
          </div>

          {errors?.choiceValidation?.message ? (
            <p className="question-editor__error question-editor__error--summary" role="alert">
              {errors.choiceValidation.message}
            </p>
          ) : null}
        </fieldset>
      ) : null}
    </article>
  );
};
