import type { FC } from 'react';
import './SectionHeading.scss';

interface SectionHeadingProps {
  step: string;
  title: string;
  children: string;
}

export const SectionHeading: FC<SectionHeadingProps> = ({ step, title, children }) => {
  return (
    <div className="section-heading">
      <span className="section-heading__step">{step}</span>
      <div>
        <h2 className="section-heading__title">{title}</h2>
        <p className="section-heading__description">{children}</p>
      </div>
    </div>
  );
};
