import React from "react";
import "../../../styles/button.css";
export type ButtonVariant = "primary" | "secondary" | "ghost";
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
}
export declare const ButtonV2: React.FC<ButtonProps>;
