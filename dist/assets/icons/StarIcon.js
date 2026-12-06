import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../../utils/cn';
import './StarIcon.css';
export const StarIcon = ({ width = 24, height = 24, className, filled = false, title, }) => (_jsxs("svg", { width: width, height: height, viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", className: cn('fs-star-icon', filled && 'fs-star-icon--filled', className), role: title ? 'img' : undefined, "aria-label": title, "aria-hidden": title ? undefined : true, focusable: "false", children: [title && _jsx("title", { children: title }), _jsx("path", { d: "M12 3 L14.8 8.7 L21 9.6 L16.5 14 L17.6 20.3\n         L12 17.3 L6.4 20.3 L7.5 14 L3 9.6 L9.2 8.7 Z", fill: filled ? 'currentColor' : 'none', stroke: "currentColor", strokeWidth: "1.8", strokeLinejoin: "round" })] }));
export default StarIcon;
