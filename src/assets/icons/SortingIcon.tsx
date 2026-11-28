import React from 'react';
import type {IconProps} from './types';

const SortingIcon: React.FC<IconProps> = ({
  width = '10',
  height = '5',
  className,
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 10 5"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M0 5L5 0L10 5L0 5Z" />
  </svg>
);

export default SortingIcon;
