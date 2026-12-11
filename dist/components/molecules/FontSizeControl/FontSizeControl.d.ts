export interface FontSizeControlProps {
    /** Current font size in pixels. */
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
/** Books-style text size buttons using the UI kit theme. */
export declare const FontSizeControl: ({ value, onChange, min, max, step, disabled, className, "aria-label": ariaLabel, decreaseLabel, increaseLabel, }: FontSizeControlProps) => import("react/jsx-runtime").JSX.Element;
export default FontSizeControl;
