import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import styles from './Checkbox.module.css';
export var CheckboxSize;
(function (CheckboxSize) {
    CheckboxSize["SMALL"] = "small";
    CheckboxSize["MEDIUM"] = "medium";
    CheckboxSize["LARGE"] = "large";
})(CheckboxSize || (CheckboxSize = {}));
export var CheckboxVariant;
(function (CheckboxVariant) {
    CheckboxVariant["PRIMARY"] = "primary";
    CheckboxVariant["SECONDARY"] = "secondary";
})(CheckboxVariant || (CheckboxVariant = {}));
/**
 * Checkbox component for user input
 */
export const Checkbox = ({ label, checked, defaultChecked, name, value, disabled = false, required = false, size = CheckboxSize.MEDIUM, variant = CheckboxVariant.PRIMARY, className = '', onChange, id }) => {
    const disabledClass = disabled ? styles.disabled : '';
    const checkboxClasses = [
        styles.checkbox,
        styles[size],
        styles[variant],
        disabledClass,
    ].filter(Boolean).join(' ');
    const containerClasses = [
        styles.container,
        className
    ].filter(Boolean).join(' ');
    // Generate a unique ID if none is provided
    const checkboxId = id || `checkbox-${Math.random().toString(36).substring(2, 9)}`;
    return (_jsxs("div", { className: containerClasses, children: [_jsx("input", { type: "checkbox", id: checkboxId, className: checkboxClasses, checked: checked, defaultChecked: defaultChecked, name: name, value: value, disabled: disabled, required: required, onChange: onChange }), label && (_jsx("label", { htmlFor: checkboxId, className: styles.label, children: label }))] }));
};
export default Checkbox;
