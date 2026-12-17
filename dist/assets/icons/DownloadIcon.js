import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export const DownloadIcon = ({ width = 24, height = 24, className, title, }) => (_jsxs("svg", { width: width, height: height, viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", className: className, role: title ? 'img' : undefined, "aria-label": title, "aria-hidden": title ? undefined : true, focusable: "false", children: [title && _jsx("title", { children: title }), _jsx("path", { d: "M5 20H19V18H5V20ZM19 9H15V3H9V9H5L12 16L19 9Z", fill: "currentColor" })] }));
export default DownloadIcon;
