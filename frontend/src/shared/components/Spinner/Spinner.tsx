import type { FC } from 'react';
import { LoaderCircle } from 'lucide-react';
import './Spinner.scss';

interface SpinnerProps {
  size?: number;
}

export const Spinner: FC<SpinnerProps> = ({ size = 18 }) => {
  return <LoaderCircle className="spinner" size={size} aria-hidden="true" />;
};
