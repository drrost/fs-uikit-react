import { ChangeEvent } from 'react';
import { InputType } from "../../atoms/Input/Input";
export interface FormItemProps {
    /**
     * Label for the form item
     */
    label: string;
    /**
     * Input value - string for regular inputs, string array for multiselect
     */
    value?: string | string[];
    /**
     * Placeholder text for the input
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
     * Optional additional className for the container
     */
    className?: string;
    /**
     * Options for select and multiselect input types
     */
    options?: {
        value: string;
        label: string;
    }[];
    /**
     * Type-specific settings
     * @default {}
     */
    typeSettings?: Record<string, any>;
    /**
     * Callback for when a password is generated
     */
    onGeneratePassword?: (password: string) => void;
}
/**
 * FormItem component combining Label and Input for form fields
 */
export declare const FormItem: ({ label, value, placeholder, type, disabled, required, error, errorMessage, onChange, className, options, typeSettings, onGeneratePassword }: FormItemProps) => import("react/jsx-runtime").JSX.Element;
export default FormItem;
