import React, {ChangeEvent, useId} from 'react';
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
  /** Show the invalid state and an optional message. */
  error?: boolean;
  errorMessage?: string;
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
  error = false,
  errorMessage,
  size = CheckboxSize.MEDIUM,
  variant = CheckboxVariant.PRIMARY,
  className = '',
  onChange,
  id
}: CheckboxProps) => {
  const generatedId = useId();
  const checkboxId = id ?? generatedId;
  const messageId = error && errorMessage ? checkboxId + '-error' : undefined;

  const checkboxClasses = [
    styles.checkbox,
    styles[size],
    styles[variant],
  ].filter(Boolean).join(' ');

  const containerClasses = [
    styles.container,
    className
  ].filter(Boolean).join(' ');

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
        aria-invalid={error || undefined}
        aria-describedby={messageId}
        onChange={onChange}
      />
      {label && (
        <label htmlFor={checkboxId} className={styles.label}>
          {label}
        </label>
      )}
      {messageId && (
        <span className={styles.errorMessage} id={messageId}>
          {errorMessage}
        </span>
      )}
    </div>
  );
};

export default Checkbox;
