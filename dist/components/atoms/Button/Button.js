import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import styles from './Button.module.css';
import LoadingIndicator from "./LoadingIndicator/LoadingIndicator";
export var ButtonType;
(function (ButtonType) {
    ButtonType["BUTTON"] = "button";
    ButtonType["SUBMIT"] = "submit";
    ButtonType["RESET"] = "reset";
})(ButtonType || (ButtonType = {}));
export var ButtonVariant;
(function (ButtonVariant) {
    ButtonVariant["PRIMARY"] = "primary";
    ButtonVariant["SECONDARY"] = "secondary";
    ButtonVariant["DESTRUCTIVE"] = "destructive";
})(ButtonVariant || (ButtonVariant = {}));
/**
 * Primary UI component for user interaction
 */
export const Button = ({ title, variant = ButtonVariant.PRIMARY, className = '', disabled = false, loading = false, type = ButtonType.BUTTON, onClick, icon }) => {
    const isDisabled = disabled || loading;
    const buttonClasses = [
        styles.button,
        styles[variant],
        disabled && styles.disabled,
        loading && styles.loading,
        icon && !title && styles.iconOnly,
        className
    ].filter(Boolean).join(' ');
    return (_jsxs("button", { type: type, className: buttonClasses, disabled: isDisabled, onClick: isDisabled ? undefined : onClick, children: [loading && (_jsx(LoadingIndicator, {})), icon && _jsx("span", { className: styles.icon, children: icon }), title] }));
};
export default Button;
