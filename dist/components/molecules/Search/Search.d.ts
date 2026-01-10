export interface SearchProps {
    /**
     * Input value
     */
    value?: string;
    /**
     * Placeholder text for the search input
     */
    placeholder?: string;
    /**
     * Callback for value changes
     */
    onChange?: (value: string) => void;
    /**
     * Optional additional className for the container
     */
    className?: string;
}
/**
 * Search component for search functionality
 */
export declare const Search: ({ value, placeholder, onChange, className }: SearchProps) => import("react/jsx-runtime").JSX.Element;
export default Search;
