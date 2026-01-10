import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Label } from '../../atoms/Label';
import styles from './ErrorHappened.module.css';
/**
 * ErrorHappened component for displaying error states
 */
export const ErrorHappened = ({ text = 'An error occurred', className = '' }) => {
    const containerClasses = [
        styles.container,
        className
    ].filter(Boolean).join(' ');
    return (_jsxs("div", { className: containerClasses, children: [_jsx("div", { className: styles.errorIcon, children: _jsxs("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", children: [_jsx("circle", { cx: "12", cy: "12", r: "10", fill: "none", stroke: "currentColor", strokeWidth: "2" }), _jsx("line", { x1: "8", y1: "8", x2: "16", y2: "16", stroke: "currentColor", strokeWidth: "2" }), _jsx("line", { x1: "16", y1: "8", x2: "8", y2: "16", stroke: "currentColor", strokeWidth: "2" })] }) }), _jsx(Label, { text: text })] }));
};
export default ErrorHappened;
