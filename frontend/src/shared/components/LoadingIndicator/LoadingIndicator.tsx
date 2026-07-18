import type { FC } from 'react';
import { Spinner } from '@/shared/components/Spinner';
import './LoadingIndicator.scss';

interface LoadingIndicatorProps {
  label: string;
}

export const LoadingIndicator: FC<LoadingIndicatorProps> = ({ label }) => {
  return (
    <div className="loading-indicator" role="status">
      <span className="loading-indicator__spinner">
        <Spinner size={28} />
      </span>
      <span className="loading-indicator__label">{label}</span>
    </div>
  );
};
