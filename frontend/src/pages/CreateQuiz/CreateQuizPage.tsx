import type { FC } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { QuizForm } from '@/features/create-quiz';
import './CreateQuizPage.scss';

export const CreateQuizPage: FC = () => {
  return (
    <div className="create-quiz-page">
      <Link className="create-quiz-page__back" to="/quizzes">
        <ArrowLeft size={18} aria-hidden="true" />
        Back to quizzes
      </Link>
      <header className="create-quiz-page__header">
        <p className="create-quiz-page__eyebrow">New quiz</p>
        <h1 className="create-quiz-page__title">Build your quiz</h1>
        <p className="create-quiz-page__description">
          Add the questions you need, mark the correct answers, and save everything in one pass.
        </p>
      </header>
      <QuizForm />
    </div>
  );
};
