import React from 'react';
import { ModalSize } from './ModalContext';
export interface ModalPopupV2Props {
    /**
     * Modal title
     */
    title: string;
    /**
     * Modal content
     */
    content: React.ReactNode;
    /**
     * Callback when the modal is closed
     */
    onClose: () => void;
    /**
     * Modal size
     * @default ModalSize.SMALL
     */
    size?: ModalSize;
    /**
     * Optional additional className
     */
    className?: string;
}
/**
 * ModalPopupV2 component for displaying modal dialogs with header and content
 */
export declare const ModalPopupV2: React.FC<ModalPopupV2Props>;
export default ModalPopupV2;
