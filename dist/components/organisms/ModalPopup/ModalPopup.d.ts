import React from 'react';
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
     * Show a fullscreen toggle for small and big modals.
     * @default false
     */
    expandable?: boolean;
    /** Accessible label for the expand button. */
    expandLabel?: string;
    /** Accessible label for the restore button. */
    restoreLabel?: string;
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
     * Run the primary action on Enter outside multiline controls.
     * @default true
     */
    submitOnEnter?: boolean;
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
 * Modal dialog with header, content, footer and optional fullscreen toggle.
 */
export declare const ModalPopup: ({ title, children, onClose, size, expandable, expandLabel, restoreLabel, primaryButtonText, onPrimaryButtonClick, primaryButtonDisabled, submitOnEnter, secondaryButtonText, onSecondaryButtonClick, className, ...props }: ModalPopupProps) => import("react/jsx-runtime").JSX.Element;
export default ModalPopup;
