import { jsx as _jsx } from "react/jsx-runtime";
export const CustomControl = ({ className = "", children, ...rest }) => {
    const cls = ["fs-label", className].filter(Boolean).join(" ");
    return (_jsx("label", { className: cls, ...rest, children: children }));
};
