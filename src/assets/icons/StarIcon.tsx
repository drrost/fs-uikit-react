import React from 'react';
import type { IconProps } from './types';
import { cn } from '../../utils/cn';
import './StarIcon.css';

export interface StarIconProps extends IconProps {
  /** Whether the star is filled to indicate a favorite. */
  filled?: boolean;
  /** Accessible label; omitted when the icon is decorative. */
  title?: string;
}

export const StarIcon: React.FC<StarIconProps> = ({
  width = 24,
  height = 24,
  className,
  filled = false,
  title,
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    className={cn('fs-star-icon', filled && 'fs-star-icon--filled', className)}
    role={title ? 'img' : undefined}
    aria-label={title}
    aria-hidden={title ? undefined : true}
    focusable="false"
  >
    {title && <title>{title}</title>}
    <path
      d="M12 3 L14.8 8.7 L21 9.6 L16.5 14 L17.6 20.3
         L12 17.3 L6.4 20.3 L7.5 14 L3 9.6 L9.2 8.7 Z"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
);

export default StarIcon;
