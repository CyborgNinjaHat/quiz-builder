import type { FC } from 'react';
import { CirclePlus } from 'lucide-react';
import { questionTypeContent, questionTypeOrder, type QuestionType } from '@/entities/quiz';
import './QuestionTypeChooser.scss';

interface QuestionTypeChooserProps {
  onAdd: (type: QuestionType) => void;
}

export const QuestionTypeChooser: FC<QuestionTypeChooserProps> = ({ onAdd }) => {
  return (
    <div className="question-chooser">
      <div className="question-chooser__heading">
        <span className="question-chooser__title">Add a question</span>
        <span className="question-chooser__hint">Choose a format</span>
      </div>
      <div className="question-chooser__options">
        {questionTypeOrder.map((type) => {
          const content = questionTypeContent[type];
          const Icon = content.icon;

          return (
            <button
              className="question-chooser__button"
              type="button"
              onClick={() => onAdd(type)}
              key={type}
            >
              <span className="question-chooser__icon" aria-hidden="true">
                <Icon size={22} />
              </span>
              <span className="question-chooser__button-content">
                <span className="question-chooser__button-title">{content.label}</span>
                <span className="question-chooser__button-description">{content.description}</span>
              </span>
              <CirclePlus className="question-chooser__plus" size={20} aria-hidden="true" />
            </button>
          );
        })}
      </div>
    </div>
  );
};
