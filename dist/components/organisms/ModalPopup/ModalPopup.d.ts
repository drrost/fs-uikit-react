import React from 'react';
import './ModalPopup.module.css';
export declare enum ModalSizeV1 {
    SMALL = "SMALL",
    BIG = "BIG",
    FULLSCREEN = "FULLSCREEN"
}
export interface ModalPopupProps {
    /**
     * Modal title
     */
    title: string;
    /**
     * Modal content
     */
    children: React.ReactNode;
    /**
     * Callback when the modal is closed
     */
    onClose: () => void;
    /**
     * Modal size
     * @default ModalSize.SMALL
     */
    size?: ModalSizeV1;
    /**
     * Primary button text
     */
    primaryButtonText?: string;
    /**
     * Primary button click handler
     */
    onPrimaryButtonClick?: () => void;
    /**
     * Whether the primary button is disabled
     * @default false
     */
    primaryButtonDisabled?: boolean;
    /**
     * Secondary button text
     */
    secondaryButtonText?: string;
    /**
     * Secondary button click handler
     */
    onSecondaryButtonClick?: () => void;
    /**
     * Optional additional className
     */
    className?: string;
}
/**
 * ModalPopup component for displaying modal dialogs with header, content, and footer
 */
export declare const ModalPopup: ({ title, children, onClose, size, primaryButtonText, onPrimaryButtonClick, primaryButtonDisabled, secondaryButtonText, onSecondaryButtonClick, className, ...props }: ModalPopupProps) => import("react/jsx-runtime").JSX.Element;
export default ModalPopup;
