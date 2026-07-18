import type { FC } from 'react';
import { ArrowLeft, FileQuestion } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageState } from '@/shared/components/PageState';
import './NotFoundPage.scss';

export const NotFoundPage: FC = () => {
  return (
    <PageState
      icon={<FileQuestion size={24} />}
      title="Page not found"
      description="The page you are looking for does not exist or may have moved."
      actions={
        <Link className="not-found-page__action" to="/">
          <ArrowLeft size={18} aria-hidden="true" />
          Return home
        </Link>
      }
    />
  );
};
