import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId } from 'react';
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
export const Checkbox = ({ label, checked, defaultChecked, name, value, disabled = false, required = false, error = false, errorMessage, size = CheckboxSize.MEDIUM, variant = CheckboxVariant.PRIMARY, className = '', onChange, id }) => {
    const generatedId = useId();
    const checkboxId = id ?? generatedId;
    const messageId = error && errorMessage ? checkboxId + '-error' : undefined;
    const checkboxClasses = [
        styles.checkbox,
        styles[size],
        styles[variant],
    ].filter(Boolean).join(' ');
    const containerClasses = [
        styles.container,
        className
    ].filter(Boolean).join(' ');
    return (_jsxs("div", { className: containerClasses, children: [_jsx("input", { type: "checkbox", id: checkboxId, className: checkboxClasses, checked: checked, defaultChecked: defaultChecked, name: name, value: value, disabled: disabled, required: required, "aria-invalid": error || undefined, "aria-describedby": messageId, onChange: onChange }), label && (_jsx("label", { htmlFor: checkboxId, className: styles.label, children: label })), messageId && (_jsx("span", { className: styles.errorMessage, id: messageId, children: errorMessage }))] }));
};
export default Checkbox;
