import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../../../utils/cn';
import styles from './FilterButton.module.css';
/** A filter toggle with an optional result count. */
export const FilterButton = ({ label, count, selected = false, disabled = false, onChange, className, }) => (_jsxs("button", { type: "button", className: cn(styles.button, selected && styles.selected, className), "aria-pressed": selected, disabled: disabled, onClick: disabled ? undefined : () => onChange?.(!selected), children: [_jsx("span", { className: styles.label, "data-label": label, children: _jsx("span", { className: styles.labelText, children: label }) }), count !== undefined && _jsxs("span", { children: ["(", count, ")"] })] }));
export default FilterButton;
