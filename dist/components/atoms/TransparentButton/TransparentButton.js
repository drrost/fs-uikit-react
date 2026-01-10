import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import styles from './TransparentButton.module.css';
export var TransparentButtonVariant;
(function (TransparentButtonVariant) {
    TransparentButtonVariant["PRIMARY"] = "primary";
    TransparentButtonVariant["DESTRUCTIVE"] = "destructive";
    TransparentButtonVariant["TERTIARY"] = "tertiary";
})(TransparentButtonVariant || (TransparentButtonVariant = {}));
/**
 * Transparent button component with an icon and optional text
 */
export const TransparentButton = ({ title, variant = TransparentButtonVariant.PRIMARY, className = '', disabled = false, onClick, icon }) => {
    const variantClass = styles[variant];
    const disabledClass = disabled ? styles.disabled : '';
    const textOnlyClass = !title ? styles.iconOnly : '';
    const buttonClasses = [
        styles.button,
        variantClass,
        disabledClass,
        textOnlyClass,
        className
    ].filter(Boolean).join(' ');
    return (_jsxs("div", { className: buttonClasses, role: "button", "aria-disabled": disabled, tabIndex: disabled ? -1 : 0, onClick: disabled ? undefined : onClick, onKeyDown: (e) => {
            if (!disabled && (e.key === 'Enter' || e.key === ' ')) {
                onClick?.();
            }
        }, children: [_jsx("span", { className: styles.icon, children: icon }), title && _jsx("span", { className: styles.text, children: title })] }));
};
export default TransparentButton;
