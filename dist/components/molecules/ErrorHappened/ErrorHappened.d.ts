export interface ErrorHappenedProps {
    /**
     * Optional error message to display
     */
    text?: string;
    /**
     * Optional additional className
     */
    className?: string;
}
/**
 * ErrorHappened component for displaying error states
 */
export declare const ErrorHappened: ({ text, className }: ErrorHappenedProps) => import("react/jsx-runtime").JSX.Element;
export default ErrorHappened;
