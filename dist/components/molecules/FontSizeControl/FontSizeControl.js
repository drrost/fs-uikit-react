import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../../../utils/cn';
import styles from './FontSizeControl.module.css';
/** Books-style text size buttons using the UI kit theme. */
export const FontSizeControl = ({ value, onChange, min = 12, max = 48, step = 2, disabled = false, className, 'aria-label': ariaLabel = 'Font size', decreaseLabel = 'Decrease font size', increaseLabel = 'Increase font size', }) => (_jsxs("div", { className: cn(styles.control, className), role: "group", "aria-label": ariaLabel, children: [_jsx("button", { type: "button", className: cn(styles.button, styles.small), "aria-label": decreaseLabel, title: decreaseLabel, disabled: disabled || value <= min, onClick: () => onChange(Math.max(min, value - step)), children: _jsx("span", { "aria-hidden": "true", children: "A" }) }), _jsx("button", { type: "button", className: cn(styles.button, styles.large), "aria-label": increaseLabel, title: increaseLabel, disabled: disabled || value >= max, onClick: () => onChange(Math.min(max, value + step)), children: _jsx("span", { "aria-hidden": "true", children: "A" }) })] }));
export default FontSizeControl;
