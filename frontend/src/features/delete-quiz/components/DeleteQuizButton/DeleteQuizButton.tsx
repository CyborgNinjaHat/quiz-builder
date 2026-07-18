import type { FC } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Trash2 } from 'lucide-react';
import clsx from 'clsx';
import { deleteQuiz, quizQueryKeys, type QuizSummary } from '@/entities/quiz';
import { getApiErrorMessage } from '@/shared/lib/api-error';
import { Spinner } from '@/shared/components/Spinner';
import './DeleteQuizButton.scss';

interface DeleteQuizButtonProps {
  quizId: string;
  quizTitle: string;
}

export const DeleteQuizButton: FC<DeleteQuizButtonProps> = ({ quizId, quizTitle }) => {
  const queryClient = useQueryClient();
  const deleteMutation = useMutation({
    mutationFn: deleteQuiz,
    onSuccess: (_data, deletedId) => {
      queryClient.setQueryData<QuizSummary[]>(quizQueryKeys.list(), (current) =>
        current?.filter((quiz) => quiz.id !== deletedId),
      );
      void queryClient.invalidateQueries({ queryKey: quizQueryKeys.list() });
      queryClient.removeQueries({ queryKey: quizQueryKeys.detail(deletedId) });
    },
  });

  const handleDelete = () => {
    const shouldDelete = window.confirm(`Delete “${quizTitle}”? This action cannot be undone.`);

    if (shouldDelete) {
      deleteMutation.mutate(quizId);
    }
  };

  return (
    <div className="delete-quiz">
      <button
        className={clsx('delete-quiz__button', {
          'delete-quiz__button--pending': deleteMutation.isPending,
        })}
        type="button"
        onClick={handleDelete}
        disabled={deleteMutation.isPending}
        aria-label={`Delete ${quizTitle}`}
      >
        {deleteMutation.isPending ? <Spinner /> : <Trash2 size={18} aria-hidden="true" />}
      </button>
      {deleteMutation.isError ? (
        <p className="delete-quiz__error" role="alert">
          {getApiErrorMessage(deleteMutation.error, 'Could not delete this quiz.')}
        </p>
      ) : null}
    </div>
  );
};
