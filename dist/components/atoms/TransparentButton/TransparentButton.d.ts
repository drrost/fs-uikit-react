import React from 'react';
export declare enum TransparentButtonVariant {
    PRIMARY = "primary",
    DESTRUCTIVE = "destructive",
    TERTIARY = "tertiary"
}
export interface TransparentButtonProps {
    /**
     * Optional button title text
     */
    title?: string;
    /**
     * Optional click handler
     */
    onClick?: () => void;
    /**
     * Button variant
     */
    variant?: TransparentButtonVariant;
    /**
     * Optional additional className
     */
    className?: string;
    /**
     * Is the button disabled
     */
    disabled?: boolean;
    /**
     * Button type
     */
    type?: 'button' | 'submit' | 'reset';
    /**
     * Icon to display on the left side of the button
     */
    icon: React.ReactNode;
}
/**
 * Transparent button component with an icon and optional text
 */
export declare const TransparentButton: ({ title, variant, className, disabled, onClick, icon }: TransparentButtonProps) => import("react/jsx-runtime").JSX.Element;
export default TransparentButton;
