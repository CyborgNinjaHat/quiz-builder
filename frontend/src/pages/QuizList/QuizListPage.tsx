import type { FC } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight, CircleAlert, ClipboardList, Plus, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatQuestionCount, getQuizzes, quizQueryKeys } from '@/entities/quiz';
import { DeleteQuizButton } from '@/features/delete-quiz';
import { getApiErrorMessage } from '@/shared/lib/api-error';
import { LoadingIndicator } from '@/shared/components/LoadingIndicator';
import { PageState } from '@/shared/components/PageState';
import './QuizListPage.scss';

export const QuizListPage: FC = () => {
  const quizzesQuery = useQuery({
    queryKey: quizQueryKeys.list(),
    queryFn: getQuizzes,
  });

  return (
    <div className="quiz-list-page">
      <header className="quiz-list-page__header">
        <div className="quiz-list-page__heading">
          <p className="quiz-list-page__eyebrow">Quiz library</p>
          <h1 className="quiz-list-page__title">Your quizzes</h1>
          <p className="quiz-list-page__description">
            Open any quiz to review its questions and correct answers.
          </p>
        </div>
        <Link className="quiz-list-page__create" to="/create">
          <Plus size={18} aria-hidden="true" />
          Create quiz
        </Link>
      </header>

      {quizzesQuery.isPending ? <LoadingIndicator label="Loading quizzes…" /> : null}

      {quizzesQuery.isError ? (
        <PageState
          compact
          icon={<CircleAlert size={24} />}
          title="Quizzes could not be loaded"
          description={getApiErrorMessage(
            quizzesQuery.error,
            'Something went wrong while loading your quiz library.',
          )}
          actions={
            <button
              className="quiz-list-page__retry"
              type="button"
              onClick={() => void quizzesQuery.refetch()}
            >
              <RefreshCw size={18} aria-hidden="true" />
              Try again
            </button>
          }
        />
      ) : null}

      {quizzesQuery.isSuccess && quizzesQuery.data.length === 0 ? (
        <PageState
          compact
          icon={<ClipboardList size={24} />}
          title="No quizzes yet"
          description="Create your first quiz and it will appear here."
          actions={
            <Link className="quiz-list-page__empty-action" to="/create">
              <Plus size={18} aria-hidden="true" />
              Create your first quiz
            </Link>
          }
        />
      ) : null}

      {quizzesQuery.isSuccess && quizzesQuery.data.length > 0 ? (
        <section className="quiz-list" aria-label="Available quizzes">
          <div className="quiz-list__header" aria-hidden="true">
            <span>Title</span>
            <span>Questions</span>
            <span className="quiz-list__header-actions">Actions</span>
          </div>
          <ul className="quiz-list__items">
            {quizzesQuery.data.map((quiz) => (
              <li className="quiz-card" key={quiz.id}>
                <Link className="quiz-card__link" to={`/quizzes/${quiz.id}`}>
                  <span className="quiz-card__title">{quiz.title}</span>
                  <span className="quiz-card__open-label">
                    Open quiz
                    <ArrowRight size={18} aria-hidden="true" />
                  </span>
                </Link>
                <span className="quiz-card__count">{formatQuestionCount(quiz.questionsCount)}</span>
                <div className="quiz-card__actions">
                  <DeleteQuizButton quizId={quiz.id} quizTitle={quiz.title} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
};
