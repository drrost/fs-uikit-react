import React from 'react';
import { IconProps } from './types';

const EditIcon: React.FC<IconProps> = ({
  width = '24',
  height = '24',
  className
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Edit"
  >
    <path
      transform="translate(3 2.99749994)"
      fill="currentColor"
      d="M17.7099991 4.0425
         C18.0999985 3.65250015 18.0999985 3.00250006
          17.7099991 2.63250017
         L15.3700008 0.292499989
         C15.000001 -0.0974999964 14.3499994 -0.0974999964
          13.9599991 0.292499989
         L12.1199999 2.12249994
         L15.8700008 5.87249994
         M0 14.2524996
         L0 18.0025005
         L3.75 18.0025005
         L14.8099995 6.93250036
         L11.0600004 3.18249989
         L0 14.2524996Z"
    />
  </svg>
);

export default EditIcon;
