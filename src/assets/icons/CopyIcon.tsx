import React from 'react';
import { IconProps } from './types';

const CopyIcon: React.FC<IconProps> = ({ 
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
      <path d="M6 18.975V1.97501H20V18.975H6ZM7.5 17.475H18.5V3.47501H7.5V17.475ZM3 21.975V5.40001H4.5V20.475H16.35V21.975H3ZM7.5 17.475V3.47501V17.475Z" fill="black"/>

    </svg>
  );
};

export default CopyIcon;
