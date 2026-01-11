import './DatePicker.module.css';
export interface DatePickerProps {
    /**
     * Selected date value in dd.MM.YYYY format
     */
    value: string;
    /**
     * Placeholder text
     */
    placeholder?: string;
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
    onChange: (value: string) => void;
    /**
     * Optional additional className
     */
    className?: string;
}
/**
 * DatePicker component for selecting dates in dd.MM.YYYY format
 */
export declare const DatePicker: ({ value, placeholder, disabled, required, error, errorMessage, onChange, className, }: DatePickerProps) => import("react/jsx-runtime").JSX.Element;
export default DatePicker;
