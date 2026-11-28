export declare const DEFAULT_COLOR_PALETTE: readonly string[];
export interface ColorPickerProps {
    value: string;
    onChange: (value: string) => void;
    palette?: readonly string[];
    placeholder?: string;
    disabled?: boolean;
    required?: boolean;
    error?: boolean;
    errorMessage?: string;
    className?: string;
    name?: string;
    /** Accessible name for the HEX input and palette. */
    label?: string;
}
export declare const ColorPicker: ({ value, onChange, palette, placeholder, disabled, required, error, errorMessage, className, name, label }: ColorPickerProps) => import("react/jsx-runtime").JSX.Element;
export default ColorPicker;
