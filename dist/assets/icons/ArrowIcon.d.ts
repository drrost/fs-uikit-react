import React from 'react';
import { IconProps } from './types';
interface ArrowIconProps extends IconProps {
    direction?: 'up' | 'down' | 'right' | 'left';
}
declare const ArrowIcon: React.FC<ArrowIconProps>;
export default ArrowIcon;
