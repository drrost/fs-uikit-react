import React from 'react';
import styles from './TransparentButton.module.css';

export enum TransparentButtonVariant {
  PRIMARY = 'primary',
  DESTRUCTIVE = 'destructive',
  TERTIARY = 'tertiary'
}

export interface TransparentButtonProps {
  /**
   * Optional button title text
   */
  title?: string;
  /**
   * Optional click handler
   */
  onClick?: () => void;
  /**
   * Button variant
   */
  variant?: TransparentButtonVariant;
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
  type?: 'button' | 'submit' | 'reset';
  /**
   * Icon to display on the left side of the button
   */
  icon: React.ReactNode;
}

/**
 * Transparent button component with an icon and optional text
 */
export const TransparentButton = ({
  title,
  variant = TransparentButtonVariant.PRIMARY,
  className = '',
  disabled = false,
  onClick,
  icon
}: TransparentButtonProps) => {
  const variantClass = styles[variant];
  const disabledClass = disabled ? styles.disabled : '';
  const textOnlyClass = !title ? styles.iconOnly : '';

  const buttonClasses = [
    styles.button,
    variantClass,
    disabledClass,
    textOnlyClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <div
      className={buttonClasses}
      role="button"
      aria-disabled={disabled}
      tabIndex={disabled ? -1 : 0}
      onClick={disabled ? undefined : onClick}
      onKeyDown={(e) => {
        if (!disabled && (e.key === 'Enter' || e.key === ' ')) {
          onClick?.();
        }
      }}
    >
      <span className={styles.icon}>{icon}</span>
      {title && <span className={styles.text}>{title}</span>}
    </div>
  );
};

export default TransparentButton;
