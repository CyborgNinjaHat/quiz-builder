import { useState, type FC } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { CircleCheckBig } from 'lucide-react';
import { useFieldArray, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { createQuiz, quizQueryKeys, type QuestionType } from '@/entities/quiz';
import { getApiErrorMessage } from '@/shared/lib/api-error';
import { Spinner } from '@/shared/components/Spinner';
import {
  createQuestion,
  toCreateQuizPayload,
  validateRequiredText,
  type QuizFormValues,
} from '../../model/quiz-form';
import { QuestionEditor } from '../QuestionEditor/QuestionEditor';
import { QuestionTypeChooser } from '../QuestionTypeChooser/QuestionTypeChooser';
import { SectionHeading } from '../SectionHeading/SectionHeading';
import './QuizForm.scss';

export const QuizForm: FC = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [questionListError, setQuestionListError] = useState<string | null>(null);
  const {
    control,
    register,
    getValues,
    handleSubmit,
    formState: { errors },
  } = useForm<QuizFormValues>({
    defaultValues: { title: '', questions: [] },
    mode: 'onBlur',
    reValidateMode: 'onChange',
    shouldFocusError: true,
  });
  const questions = useFieldArray({ control, name: 'questions' });
  const createMutation = useMutation({
    mutationFn: createQuiz,
    onSuccess: (quiz) => {
      queryClient.setQueryData(quizQueryKeys.detail(quiz.id), quiz);
      void queryClient.invalidateQueries({ queryKey: quizQueryKeys.list() });
      navigate(`/quizzes/${quiz.id}`);
    },
  });

  const addQuestion = (type: QuestionType) => {
    questions.append(createQuestion(type));
    setQuestionListError(null);
  };

  const submitQuiz = handleSubmit((values) => {
    if (!values.questions.length) {
      setQuestionListError('Add at least one question before creating the quiz.');
      return;
    }

    setQuestionListError(null);
    createMutation.mutate(toCreateQuizPayload(values));
  });

  return (
    <form className="quiz-form" onSubmit={(event) => void submitQuiz(event)} noValidate>
      <section className="quiz-form__details">
        <SectionHeading step="01" title="Quiz details">
          Give your quiz a clear, useful title.
        </SectionHeading>
        <div className="quiz-form__field">
          <label className="quiz-form__label" htmlFor="quiz-title">
            Quiz title
          </label>
          <input
            className={`quiz-form__input${errors.title ? ' quiz-form__input--error' : ''}`}
            id="quiz-title"
            type="text"
            required
            placeholder="For example, JavaScript fundamentals"
            aria-invalid={Boolean(errors.title)}
            {...register('title', {
              validate: (value) => validateRequiredText(value, 'Enter a quiz title.'),
            })}
          />
          {errors.title?.message ? (
            <p className="quiz-form__error" role="alert">
              {errors.title.message}
            </p>
          ) : null}
        </div>
      </section>

      <section className="quiz-form__questions-section">
        <SectionHeading step="02" title="Questions">
          Mix question formats to match what you want to assess.
        </SectionHeading>

        {questions.fields.length ? (
          <div className="quiz-form__question-list">
            {questions.fields.map((field, index) => (
              <QuestionEditor
                control={control}
                errors={errors.questions?.[index]}
                getValues={getValues}
                index={index}
                key={field.id}
                onRemove={() => questions.remove(index)}
                questionType={field.type}
                register={register}
              />
            ))}
          </div>
        ) : null}

        <QuestionTypeChooser onAdd={addQuestion} />

        {questionListError ? (
          <p className="quiz-form__question-error" role="alert">
            {questionListError}
          </p>
        ) : null}
      </section>

      <div className="quiz-form__submit-area">
        <div className="quiz-form__submit-copy">
          <strong className="quiz-form__submit-title">Ready to save?</strong>
          <span className="quiz-form__submit-description">
            You can review every answer on the quiz detail page.
          </span>
        </div>
        <button className="quiz-form__submit" type="submit" disabled={createMutation.isPending}>
          {createMutation.isPending ? <Spinner /> : <CircleCheckBig size={18} aria-hidden="true" />}
          {createMutation.isPending ? 'Creating quiz…' : 'Create quiz'}
        </button>
      </div>

      {createMutation.isError ? (
        <p className="quiz-form__server-error" role="alert">
          {getApiErrorMessage(createMutation.error, 'The quiz could not be created. Try again.')}
        </p>
      ) : null}
    </form>
  );
};
