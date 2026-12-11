import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../../../utils/cn';
import styles from '../FontSizeControl/FontSizeControl.module.css';
function LinesIcon({ expanded }) {
    const positions = expanded ? [4, 10, 16] : [7, 10, 13];
    return (_jsx("svg", { width: "20", height: "20", viewBox: "0 0 20 20", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", "aria-hidden": "true", focusable: "false", children: positions.map(y => _jsx("path", { d: `M3 ${y}h14` }, y)) }));
}
/** Decrease and increase line spacing with compact paired buttons. */
export const LineHeightControl = ({ value, onChange, min = 1, max = 3, step = 0.1, disabled = false, className, 'aria-label': ariaLabel = 'Line spacing', decreaseLabel = 'Decrease line spacing', increaseLabel = 'Increase line spacing', }) => {
    function change(delta) {
        const next = Number((value + delta).toFixed(3));
        onChange(Math.min(max, Math.max(min, next)));
    }
    return (_jsxs("div", { className: cn(styles.control, className), role: "group", "aria-label": ariaLabel, children: [_jsx("button", { type: "button", className: styles.button, "aria-label": decreaseLabel, title: decreaseLabel, disabled: disabled || value <= min, onClick: () => change(-step), children: _jsx(LinesIcon, { expanded: false }) }), _jsx("button", { type: "button", className: styles.button, "aria-label": increaseLabel, title: increaseLabel, disabled: disabled || value >= max, onClick: () => change(step), children: _jsx(LinesIcon, { expanded: true }) })] }));
};
export default LineHeightControl;
