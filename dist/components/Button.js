import React from "react";
import "../styles/button.css";

export const Button = ({ variant = "primary", className = "", children, ...rest }) => {
  const cls = ["fs-btn", `fs-btn--${variant}`, className].filter(Boolean).join(" ");
  return React.createElement("button", { className: cls, ...rest }, children);
};
