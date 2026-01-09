import React from 'react';
import { ButtonVariant } from "./ButtonVariant";
import { ButtonType } from "./ButtonType";
export interface ButtonProps {
    /**
     * Button title text
     */
    title?: string;
    /**
     * Optional click handler
     */
    onClick?: () => void;
    /**
     * Button variant
     */
    variant?: ButtonVariant;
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
    type?: ButtonType;
    /**
     * Is button in loading state
     */
    loading?: boolean;
    /**
     * Optional icon to display in the button
     */
    icon?: React.ReactNode;
}
/**
 * Primary UI component for user interaction
 */
export declare const Button: ({ title, variant, className, disabled, loading, type, onClick, icon }: ButtonProps) => import("react/jsx-runtime").JSX.Element;
export default Button;
