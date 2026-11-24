export interface NoResultsFoundProps {
    /**
     * Text to display when no results are found
     */
    text?: string;
    /**
     * Optional additional className
     */
    className?: string;
    /**
     * Optional description below the text
     */
    description?: string;
}
/**
 * NoResultsFound component for displaying when search returns no results
 */
export declare const NoResultsFound: ({ text, className, description, }: NoResultsFoundProps) => import("react/jsx-runtime").JSX.Element;
export default NoResultsFound;
