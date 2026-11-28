import React from 'react';
import type {IconProps} from './types';

const SpinnerIcon: React.FC<IconProps> = ({
  width = '84',
  height = '84',
  className,
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 84 84"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      transform="translate(42 -3.90798505e-14)"
      fill="currentColor"
      fillRule="evenodd"
      d="M0 3.90798505e-14
         C5.51551867 -2.38418536e-7 10.9770269 1.08636165
          16.0727024 3.19705915
         C21.1683769 5.30775642 25.7984238 8.40145302
          29.6984844 12.3015146
         C33.5985451 16.2015743 36.6922455 20.8316212
          38.8029442 25.9272957
         C40.9136429 31.0229721 42 36.4844818 42 42
         L38 42
         C38 37.0097694 37.0171051 32.0684013 35.1074257 27.4580307
         C33.1977463 22.8476582 30.3986835 18.6585674
          26.8700581 15.129941
         C23.3414307 11.6013155 19.1523399 8.80225563
          14.5419683 6.89257717
         C9.9315958 4.98289871 4.99023104 3.99999976 0 4
         L0 3.90798505e-14Z"
    />
  </svg>
);

export default SpinnerIcon;
