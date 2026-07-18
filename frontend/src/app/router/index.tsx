import { createBrowserRouter } from 'react-router-dom';
import { AppLayout } from '@/app/layouts/AppLayout/AppLayout';
import { CreateQuizPage } from '@/pages/CreateQuiz';
import { HomePage } from '@/pages/Home';
import { NotFoundPage } from '@/pages/NotFound';
import { QuizDetailsPage } from '@/pages/QuizDetails';
import { QuizListPage } from '@/pages/QuizList';

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'create', element: <CreateQuizPage /> },
      { path: 'quizzes', element: <QuizListPage /> },
      { path: 'quizzes/:quizId', element: <QuizDetailsPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
