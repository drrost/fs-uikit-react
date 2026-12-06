import React from 'react';
import type { IconProps } from './types';
import './StarIcon.css';
export interface StarIconProps extends IconProps {
    /** Whether the star is filled to indicate a favorite. */
    filled?: boolean;
    /** Accessible label; omitted when the icon is decorative. */
    title?: string;
}
export declare const StarIcon: React.FC<StarIconProps>;
export default StarIcon;
