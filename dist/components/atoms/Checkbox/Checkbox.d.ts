import React, { ChangeEvent } from 'react';
export declare enum CheckboxSize {
    SMALL = "small",
    MEDIUM = "medium",
    LARGE = "large"
}
export declare enum CheckboxVariant {
    PRIMARY = "primary",
    SECONDARY = "secondary"
}
export interface CheckboxProps {
    /**
     * Checkbox label
     */
    label?: React.ReactNode;
    /**
     * Checkbox checked state
     */
    checked?: boolean;
    /**
     * Checkbox default checked state (uncontrolled component)
     */
    defaultChecked?: boolean;
    /**
     * Checkbox name
     */
    name?: string;
    /**
     * Checkbox value
     */
    value?: string;
    /**
     * Checkbox disabled state
     */
    disabled?: boolean;
    /**
     * Checkbox required state
     */
    required?: boolean;
    /**
     * Checkbox size
     */
    size?: CheckboxSize;
    /**
     * Checkbox variant
     */
    variant?: CheckboxVariant;
    /**
     * Optional additional className
     */
    className?: string;
    /**
     * Checkbox change handler
     */
    onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
    /**
     * Checkbox id
     */
    id?: string;
}
/**
 * Checkbox component for user input
 */
export declare const Checkbox: ({ label, checked, defaultChecked, name, value, disabled, required, size, variant, className, onChange, id }: CheckboxProps) => import("react/jsx-runtime").JSX.Element;
export default Checkbox;
