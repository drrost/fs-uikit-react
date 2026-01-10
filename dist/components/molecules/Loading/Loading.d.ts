export interface LoadingProps {
    /**
     * Optional text to display with the loading spinner
     */
    text?: string;
    /**
     * Optional additional className
     */
    className?: string;
}
/**
 * Loading component for displaying loading states
 */
export declare const Loading: ({ text, className }: LoadingProps) => import("react/jsx-runtime").JSX.Element;
export default Loading;
