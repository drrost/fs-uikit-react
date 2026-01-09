import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import styles from './Button.module.css';
import { ButtonVariant } from "./ButtonVariant";
import { ButtonType } from "./ButtonType";
import LoadingIndicator from "./LoadingIndicator/LoadingIndicator";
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
