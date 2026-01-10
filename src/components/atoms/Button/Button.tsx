import React from 'react';
import styles from './Button.module.css';
import LoadingIndicator from "./LoadingIndicator/LoadingIndicator";

export enum ButtonType {
  BUTTON = 'button',
  SUBMIT = 'submit',
  RESET = 'reset'
}

export enum ButtonVariant {
  PRIMARY = 'primary',
  SECONDARY = 'secondary',
  DESTRUCTIVE = 'destructive'
}

export interface ButtonProps {
  /**
   * Button title text
   */
  title?: string;
  /**
   * Optional click handler
   */
  onClick?: () => void;
  /**
   * Button variant
   */
  variant?: ButtonVariant;
  /**
   * Optional additional className
   */
  className?: string;
  /**
   * Is the button disabled
   */
  disabled?: boolean;
  /**
   * Button type
   */
  type?: ButtonType;
  /**
   * Is button in loading state
   */
  loading?: boolean;
  /**
   * Optional icon to display in the button
   */
  icon?: React.ReactNode;
}

/**
 * Primary UI component for user interaction
 */
export const Button = ({
  title,
  variant = ButtonVariant.PRIMARY,
  className = '',
  disabled = false,
  loading = false,
  type = ButtonType.BUTTON,
  onClick,
  icon
}: ButtonProps) => {
  const isDisabled = disabled || loading;

  const buttonClasses = [
    styles.button,
    styles[variant],
    disabled && styles.disabled,
    loading && styles.loading,
    icon && !title && styles.iconOnly,
    className
  ].filter(Boolean).join(' ');

  return (
    <button
      type={type}
      className={buttonClasses}
      disabled={isDisabled}
      onClick={isDisabled ? undefined : onClick}
    >
      {loading && (<LoadingIndicator />)}
      {icon && <span className={styles.icon}>{icon}</span>}
      {title}
    </button>
  );
};

export default Button;
