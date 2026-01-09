import React from 'react';
import { IconProps } from './types';

const UploadIcon: React.FC<IconProps> = ({
  width = "20", 
  height = "20", 
  className 
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
        <path d="M9 16V10H5L12 3L19 10H15V16H9ZM5 20V18H19V20H5Z" fill="black"/>
    </svg>
  );
};

export default UploadIcon;
