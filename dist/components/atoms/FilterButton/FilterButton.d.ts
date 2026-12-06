export interface FilterButtonProps {
    label: string;
    count?: number;
    selected?: boolean;
    disabled?: boolean;
    onChange?: (selected: boolean) => void;
    className?: string;
}
/** A filter toggle with an optional result count. */
export declare const FilterButton: ({ label, count, selected, disabled, onChange, className, }: FilterButtonProps) => import("react/jsx-runtime").JSX.Element;
export default FilterButton;
