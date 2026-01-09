import { jsx as _jsx } from "react/jsx-runtime";
import "../../../styles/button.css";
export const ButtonV2 = ({ variant = "primary", className = "", children, ...rest }) => {
    const cls = ["fs-btn", `fs-btn--${variant}`, className].filter(Boolean).join(" ");
    return (_jsx("button", { className: cls, ...rest, children: children }));
};
