import React, { ChangeEvent } from 'react';
export interface SelectOption {
    value: string;
    label: string;
}
export declare enum InputType {
    TEXT = "text",
    PASSWORD = "password",
    EMAIL = "email",
    NUMBER = "number",
    TEL = "tel",
    URL = "url",
    SELECT = "select",
    SELECT_SEARCHABLE = "select_searchable",
    MULTISELECT = "multiselect",
    MULTISELECT_SEARCHABLE = "multiselect_searchable",
    DATE = "date",
    TIME = "time",
    TEXT_AREA = "textarea",
    COLOR_PICKER = "color"
}
export interface InputProps {
    /**
     * Input value - string for regular inputs, string array for multiselect
     */
    value?: string | string[];
    /**
     * Placeholder text
     */
    placeholder?: string;
    /**
     * Input type
     * @default InputType.TEXT
     */
    type?: InputType;
    /**
     * Whether the input is disabled
     * @default false
     */
    disabled?: boolean;
    /**
     * Whether the input is required
     * @default false
     */
    required?: boolean;
    /**
     * Whether the input has an error
     * @default false
     */
    error?: boolean;
    /**
     * Error message to display
     */
    errorMessage?: string;
    /**
     * Callback for value changes
     */
    onChange?: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    /**
     * Optional additional className
     */
    className?: string;
    /**
     * Options for a select input type
     */
    options?: SelectOption[];
    /**
     * Whether to show a copy button
     * @default false
     */
    showCopyButton?: boolean;
    /**
     * Type-specific settings
     * @default {}
     */
    typeSettings?: Record<string, any>;
    /**
     * Callback for when a password is generated
     */
    onGeneratePassword?: (password: string) => void;
    /**
     * Input name attribute
     */
    name?: string;
    /**
     * Icon component to display on the left side of the input
     */
    leftIcon?: React.ReactNode;
    /** Accessible name for the input. */
    'aria-label'?: string;
    /** Describes input validation errors. */
    'aria-describedby'?: string;
    /** Native validation pattern for text inputs. */
    pattern?: string;
}
/**
 * Input component for user text input with various styling options
 */
export declare const Input: ({ value, placeholder, type, disabled, required, error, errorMessage, onChange, className, options, showCopyButton, typeSettings, onGeneratePassword, name, leftIcon, "aria-label": ariaLabel, "aria-describedby": ariaDescribedBy, pattern }: InputProps) => import("react/jsx-runtime").JSX.Element;
export default Input;
