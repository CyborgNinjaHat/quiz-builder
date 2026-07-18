import type { FC, ReactNode } from 'react';
import './PageState.scss';

interface PageStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  actions?: ReactNode;
  compact?: boolean;
}

export const PageState: FC<PageStateProps> = ({
  icon,
  title,
  description,
  actions,
  compact = false,
}) => {
  return (
    <section className={`page-state${compact ? ' page-state--compact' : ''}`}>
      <div className="page-state__icon" aria-hidden="true">
        {icon}
      </div>
      <h1 className="page-state__title">{title}</h1>
      <p className="page-state__description">{description}</p>
      {actions ? <div className="page-state__actions">{actions}</div> : null}
    </section>
  );
};
