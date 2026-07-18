import type { FC } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, CircleAlert, FileQuestion, Plus, RefreshCw } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { formatQuestionCount, getQuiz, QuestionPreview, quizQueryKeys } from '@/entities/quiz';
import { getApiErrorMessage, getApiErrorStatus } from '@/shared/lib/api-error';
import { LoadingIndicator } from '@/shared/components/LoadingIndicator';
import { PageState } from '@/shared/components/PageState';
import './QuizDetailsPage.scss';

export const QuizDetailsPage: FC = () => {
  const { quizId = '' } = useParams();
  const quizQuery = useQuery({
    queryKey: quizQueryKeys.detail(quizId),
    queryFn: () => getQuiz(quizId),
  });

  if (quizQuery.isPending) {
    return <LoadingIndicator label="Loading quiz…" />;
  }

  if (quizQuery.isError) {
    const isMissing = getApiErrorStatus(quizQuery.error) === 404;

    return (
      <PageState
        icon={isMissing ? <FileQuestion size={24} /> : <CircleAlert size={24} />}
        title={isMissing ? 'Quiz not found' : 'Quiz could not be loaded'}
        description={
          isMissing
            ? 'This quiz may have been deleted or the link may be out of date.'
            : getApiErrorMessage(quizQuery.error, 'Something went wrong while loading this quiz.')
        }
        actions={
          <>
            {!isMissing ? (
              <button
                className="quiz-details-page__state-action quiz-details-page__state-action--secondary"
                type="button"
                onClick={() => void quizQuery.refetch()}
              >
                <RefreshCw size={18} aria-hidden="true" />
                Try again
              </button>
            ) : null}
            <Link className="quiz-details-page__state-action" to="/quizzes">
              <ArrowLeft size={18} aria-hidden="true" />
              Back to quizzes
            </Link>
          </>
        }
      />
    );
  }

  const quiz = quizQuery.data;
  const orderedQuestions = [...quiz.questions].sort(
    (first, second) => first.position - second.position,
  );

  return (
    <div className="quiz-details-page">
      <Link className="quiz-details-page__back" to="/quizzes">
        <ArrowLeft size={18} aria-hidden="true" />
        Back to quizzes
      </Link>

      <header className="quiz-details-page__header">
        <div>
          <p className="quiz-details-page__eyebrow">Quiz details</p>
          <h1 className="quiz-details-page__title">{quiz.title}</h1>
          <p className="quiz-details-page__meta">{formatQuestionCount(quiz.questions.length)}</p>
        </div>
        <Link className="quiz-details-page__create" to="/create">
          <Plus size={18} aria-hidden="true" />
          Create new quiz
        </Link>
      </header>

      <section className="quiz-details-page__questions" aria-label="Quiz questions">
        {orderedQuestions.map((question, index) => (
          <QuestionPreview question={question} number={index + 1} key={question.id} />
        ))}
      </section>
    </div>
  );
};
