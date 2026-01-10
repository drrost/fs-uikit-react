export interface EmptyStateProps {
    /**
     * Text to display in the empty state
     */
    text?: string;
    /**
     * Optional additional className
     */
    className?: string;
}
/**
 * EmptyState component for displaying when no data is available
 */
export declare const EmptyState: ({ text, className }: EmptyStateProps) => import("react/jsx-runtime").JSX.Element;
export default EmptyState;
