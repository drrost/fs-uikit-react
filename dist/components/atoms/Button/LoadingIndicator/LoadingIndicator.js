import { jsx as _jsx } from "react/jsx-runtime";
import styles from './LoadingIndicator.module.css';
const LoadingIndicator = () => (_jsx("span", { className: `${styles.loadingIndicator} fs-button__loading-indicator`, children: _jsx("svg", { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", children: _jsx("circle", { className: styles.loadingCircle, cx: "12", cy: "12", r: "10", fill: "none", stroke: "currentColor", strokeWidth: "2" }) }) }));
export default LoadingIndicator;
