import React, {ChangeEvent} from 'react';
import styles from './Checkbox.module.css';

export enum CheckboxSize {
  SMALL = 'small',
  MEDIUM = 'medium',
  LARGE = 'large',
}

export enum CheckboxVariant {
  PRIMARY = 'primary',
  SECONDARY = 'secondary',
}

export interface CheckboxProps {
  /**
   * Checkbox label
   */
  label?: React.ReactNode;
  /**
   * Checkbox checked state
   */
  checked?: boolean;
  /**
   * Checkbox default checked state (uncontrolled component)
   */
  defaultChecked?: boolean;
  /**
   * Checkbox name
   */
  name?: string;
  /**
   * Checkbox value
   */
  value?: string;
  /**
   * Checkbox disabled state
   */
  disabled?: boolean;
  /**
   * Checkbox required state
   */
  required?: boolean;
  /**
   * Checkbox size
   */
  size?: CheckboxSize;
  /**
   * Checkbox variant
   */
  variant?: CheckboxVariant;
  /**
   * Optional additional className
   */
  className?: string;
  /**
   * Checkbox change handler
   */
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  /**
   * Checkbox id
   */
  id?: string;
}

/**
 * Checkbox component for user input
 */
export const Checkbox = ({
  label,
  checked,
  defaultChecked,
  name,
  value,
  disabled = false,
  required = false,
  size = CheckboxSize.MEDIUM,
  variant = CheckboxVariant.PRIMARY,
  className = '',
  onChange,
  id
}: CheckboxProps) => {
  const disabledClass = disabled ? styles.disabled : '';

  const checkboxClasses = [
    styles.checkbox,
    styles[size],
    styles[variant],
    disabledClass,
  ].filter(Boolean).join(' ');

  const containerClasses = [
    styles.container,
    className
  ].filter(Boolean).join(' ');

  // Generate a unique ID if none is provided
  const checkboxId = id || `checkbox-${Math.random().toString(36).substring(2, 9)}`;

  return (
    <div className={containerClasses}>
      <input
        type="checkbox"
        id={checkboxId}
        className={checkboxClasses}
        checked={checked}
        defaultChecked={defaultChecked}
        name={name}
        value={value}
        disabled={disabled}
        required={required}
        onChange={onChange}
      />
      {label && (
        <label 
          htmlFor={checkboxId}
          className={styles.label}
        >
          {label}
        </label>
      )}
    </div>
  );
};

export default Checkbox;
