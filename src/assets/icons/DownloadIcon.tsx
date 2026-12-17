import React from 'react';
import type { IconProps } from './types';

export interface DownloadIconProps extends IconProps {
  /** Accessible label; omitted when the icon is decorative. */
  title?: string;
}

export const DownloadIcon: React.FC<DownloadIconProps> = ({
  width = 24,
  height = 24,
  className,
  title,
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role={title ? 'img' : undefined}
    aria-label={title}
    aria-hidden={title ? undefined : true}
    focusable="false"
  >
    {title && <title>{title}</title>}
    <path
      d="M5 20H19V18H5V20ZM19 9H15V3H9V9H5L12 16L19 9Z"
      fill="currentColor"
    />
  </svg>
);

export default DownloadIcon;
