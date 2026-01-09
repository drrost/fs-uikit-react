import React from "react";
import "../../../styles/button.css";

export type ButtonVariant = "primary" | "secondary" | "ghost";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export const ButtonV2: React.FC<ButtonProps> = ({ variant = "primary", className = "", children, ...rest }) => {
  const cls = ["fs-btn", `fs-btn--${variant}`, className].filter(Boolean).join(" ");
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
};
