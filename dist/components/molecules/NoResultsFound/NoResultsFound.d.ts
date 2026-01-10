export interface NoResultsFoundProps {
    /**
     * Text to display when no results are found
     */
    text?: string;
    /**
     * Optional additional className
     */
    className?: string;
}
/**
 * NoResultsFound component for displaying when search returns no results
 */
export declare const NoResultsFound: ({ text, className }: NoResultsFoundProps) => import("react/jsx-runtime").JSX.Element;
export default NoResultsFound;
