export interface FilterButtonOption {
    value: string;
    label: string;
    count?: number;
    disabled?: boolean;
}
export interface FilterButtonGroupProps {
    options: FilterButtonOption[];
    value: string[];
    onChange: (value: string[]) => void;
    disabled?: boolean;
    className?: string;
    'aria-label': string;
}
/** A controlled group of independently selectable filter buttons. */
export declare const FilterButtonGroup: ({ options, value, onChange, disabled, className, "aria-label": ariaLabel, }: FilterButtonGroupProps) => import("react/jsx-runtime").JSX.Element;
export default FilterButtonGroup;
