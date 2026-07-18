import type { FC } from 'react';
import { ArrowRight, ListChecks, PlusCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import './HomePage.scss';

const homeActions = [
  {
    to: '/create',
    label: 'Start something new',
    title: 'Create a quiz',
    description: 'Add as many questions as you need and choose the right format for each one.',
    icon: PlusCircle,
  },
  {
    to: '/quizzes',
    label: 'Your quiz library',
    title: 'Browse quizzes',
    description: 'Review question structures, check answers, or remove quizzes you no longer need.',
    icon: ListChecks,
  },
];

export const HomePage: FC = () => {
  return (
    <div className="home-page">
      <section className="home-hero">
        <p className="home-hero__eyebrow">Quiz Builder</p>
        <h1 className="home-hero__title">Create your quiz!</h1>
        <p className="home-hero__description">
          Add true or false, short answer, and multiple choice questions in one simple form.
        </p>
      </section>

      <div className="home-actions">
        {homeActions.map((action) => {
          const Icon = action.icon;

          return (
            <Link className="home-action" to={action.to} key={action.to}>
              <span className="home-action__icon" aria-hidden="true">
                <Icon size={24} />
              </span>
              <span className="home-action__content">
                <span className="home-action__label">{action.label}</span>
                <span className="home-action__title">{action.title}</span>
                <span className="home-action__description">{action.description}</span>
              </span>
              <ArrowRight className="home-action__arrow" size={22} aria-hidden="true" />
            </Link>
          );
        })}
      </div>
    </div>
  );
};
