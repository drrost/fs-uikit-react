import React from 'react';
import './StickyPanel.module.css';
export interface StickyPanelProps {
    /**
     * Primary button text
     */
    primaryButtonText?: string;
    /**
     * Primary button click handler
     */
    onPrimaryButtonClick?: () => void;
    /**
     * Is primary button disabled
     */
    primaryButtonDisabled?: boolean;
    /**
     * Is primary button in loading state
     */
    primaryButtonLoading?: boolean;
    /**
     * Secondary button text
     */
    secondaryButtonText?: string;
    /**
     * Secondary button click handler
     */
    onSecondaryButtonClick?: () => void;
    /**
     * Destructive button text
     */
    destructiveButtonText?: string;
    /**
     * Destructive button click handler
     */
    onDestructiveButtonClick?: () => void;
    /**
     * Optional additional className
     */
    className?: string;
    /**
     * Optional children to render in the panel
     */
    children?: React.ReactNode;
}
/**
 * StickyPanel component that sticks to the bottom of the page
 * Used for form actions like save, cancel, delete
 */
export declare const StickyPanel: ({ primaryButtonText, onPrimaryButtonClick, primaryButtonDisabled, primaryButtonLoading, secondaryButtonText, onSecondaryButtonClick, destructiveButtonText, onDestructiveButtonClick, className, children, }: StickyPanelProps) => import("react/jsx-runtime").JSX.Element;
export default StickyPanel;
