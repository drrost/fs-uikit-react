import React from 'react';
import type { IconProps } from './types';
export interface DownloadIconProps extends IconProps {
    /** Accessible label; omitted when the icon is decorative. */
    title?: string;
}
export declare const DownloadIcon: React.FC<DownloadIconProps>;
export default DownloadIcon;
