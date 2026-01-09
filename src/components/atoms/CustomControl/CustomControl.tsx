import React from "react";

export interface CustomControlProps extends React.LabelHTMLAttributes<HTMLLabelElement> {}

export const CustomControl: React.FC<CustomControlProps> = ({ className = "", children, ...rest }) => {
  const cls = ["fs-label", className].filter(Boolean).join(" ");
  return (
    <label className={cls} {...rest}>
      {children}
    </label>
  );
};
