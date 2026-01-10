import styles from './FormItem.module.css';
import {ChangeEvent} from 'react';
import {Label} from "../../atoms/Label";
import {ParagraphSize} from "../../atoms/Label/Label";
import {Input} from "../../atoms/Input";
import {InputType} from "../../atoms/Input/Input";

export interface FormItemProps {
  /**
   * Label for the form item
   */
  label: string;
  /**
   * Input value - string for regular inputs, string array for multiselect
   */
  value?: string | string[];
  /**
   * Placeholder text for the input
   */
  placeholder?: string;
  /**
   * Input type
   * @default InputType.TEXT
   */
  type?: InputType;
  /**
   * Whether the input is disabled
   * @default false
   */
  disabled?: boolean;
  /**
   * Whether the input is required
   * @default false
   */
  required?: boolean;
  /**
   * Whether the input has an error
   * @default false
   */
  error?: boolean;
  /**
   * Error message to display
   */
  errorMessage?: string;
  /**
   * Callback for value changes
   */
  onChange?: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  /**
   * Optional additional className for the container
   */
  className?: string;
  /**
   * Options for select and multiselect input types
   */
  options?: { value: string; label: string }[];
  /**
   * Type-specific settings
   * @default {}
   */
  typeSettings?: Record<string, any>;
  /**
   * Callback for when a password is generated
   */
  onGeneratePassword?: (password: string) => void;
}

/**
 * FormItem component combining Label and Input for form fields
 */
export const FormItem = ({
  label,
  value,
  placeholder,
  type = InputType.TEXT,
  disabled = false,
  required = false,
  error = false,
  errorMessage,
  onChange,
  className = '',
  options = [],
  typeSettings = {},
  onGeneratePassword
}: FormItemProps) => {
  const containerClasses = [
    styles.formItem,
    disabled ? styles.disabled : '',
    error ? styles.error : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={containerClasses}>
      <div className={styles.label}>
        <Label
          text={label}
          paragraphSize={ParagraphSize.SIZE_12}
        />
        {required &&
            <Label
                text={'*'}
                className={styles.required}
                paragraphSize={ParagraphSize.SIZE_12}
            />}
      </div>
      <Input
        value={value}
        placeholder={placeholder}
        type={type}
        disabled={disabled}
        required={required}
        error={error}
        errorMessage={errorMessage}
        onChange={onChange}
        options={options}
        typeSettings={typeSettings}
        onGeneratePassword={onGeneratePassword}
      />
    </div>
  );
};

export default FormItem;
