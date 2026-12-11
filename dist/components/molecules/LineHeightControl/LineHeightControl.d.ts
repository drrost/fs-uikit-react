export interface LineHeightControlProps {
    /** Unitless line height relative to the font size. */
    value: number;
    onChange: (value: number) => void;
    min?: number;
    max?: number;
    step?: number;
    disabled?: boolean;
    className?: string;
    'aria-label'?: string;
    decreaseLabel?: string;
    increaseLabel?: string;
}
/** Decrease and increase line spacing with compact paired buttons. */
export declare const LineHeightControl: ({ value, onChange, min, max, step, disabled, className, "aria-label": ariaLabel, decreaseLabel, increaseLabel, }: LineHeightControlProps) => import("react/jsx-runtime").JSX.Element;
export default LineHeightControl;
