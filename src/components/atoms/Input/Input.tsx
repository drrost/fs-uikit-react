import styles from './Input.module.css';
import React, {ChangeEvent, useEffect, useRef, useState} from 'react';
import CopyIcon from '../../../assets/icons/CopyIcon';
import CloseIcon from '../../../assets/icons/CloseIcon';
import EyeIcon from '../../../assets/icons/EyeIcon';
import GearIcon from '../../../assets/icons/GearIcon';
import ChevronIcon from '../../../assets/icons/ChevronIcon';
import {cn} from '../../../utils/cn';
import {ColorPicker} from '../../organisms/ColorPicker';

export interface SelectOption {
  value: string;
  label: string;
}

export enum InputType {
  TEXT = 'text',
  PASSWORD = 'password',
  EMAIL = 'email',
  NUMBER = 'number',
  TEL = 'tel',
  URL = 'url',
  SELECT = 'select',
  SELECT_SEARCHABLE = 'select_searchable',
  MULTISELECT = 'multiselect',
  MULTISELECT_SEARCHABLE = 'multiselect_searchable',
  DATE = 'date',
  TIME = 'time',
  TEXT_AREA = 'textarea',
  COLOR_PICKER = 'color'
}


export interface InputProps {
  /**
   * Input value - string for regular inputs, string array for multiselect
   */
  value?: string | string[];
  /**
   * Placeholder text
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
   * Optional additional className
   */
  className?: string;
  /**
   * Options for a select input type
   */
  options?: SelectOption[];
  /**
   * Whether to show a copy button
   * @default false
   */
  showCopyButton?: boolean;
  /**
   * Type-specific settings
   * @default {}
   */
  typeSettings?: Record<string, any>;
  /**
   * Callback for when a password is generated
   */
  onGeneratePassword?: (password: string) => void;
  /**
   * Input name attribute
   */
  name?: string;
  /**
   * Icon component to display on the left side of the input
   */
  leftIcon?: React.ReactNode;
  /** Accessible name for the input. */
  'aria-label'?: string;
  /** Describes input validation errors. */
  'aria-describedby'?: string;
  /** Native validation pattern for text inputs. */
  pattern?: string;
}

/**
 * Input component for user text input with various styling options
 */
export const Input = ({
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
  showCopyButton = false,
  typeSettings = {},
  onGeneratePassword,
  name,
  leftIcon,
  'aria-label': ariaLabel,
  'aria-describedby': ariaDescribedBy,
  pattern
}: InputProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLabel, setSelectedLabel] = useState('');
  const [selectedValues, setSelectedValues] = useState<string[]>([]);
  const [selectedLabels, setSelectedLabels] = useState<string[]>([]);
  const [showPassword, setShowPassword] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);
  const [hiddenValueCount, setHiddenValueCount] = useState(0);
  const valuesRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = valuesRef.current;
    if (!container) return;

    const measure = () => {
      const chips = Array.from(container.children) as HTMLElement[];
      const overflow = container.scrollWidth > container.clientWidth;
      const availableWidth = container.clientWidth - (overflow ? 32 : 0);
      const hidden = chips.filter(chip =>
        chip.offsetLeft + chip.offsetWidth > availableWidth
      ).length;
      setHiddenValueCount(hidden);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
  }, [selectedValues, options, isOpen, type]);

  // Function to generate a random password
  const generatePassword = () => {
    const length = 12;
    const letters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numbers = "0123456789";
    const specialChars = "!@#$%^&*()_+~`|}{[]:;?><,./-=";
    const alphanumeric = letters + numbers;

    // Decide whether to include 1 or 2 special characters
    const specialCharCount = Math.floor(Math.random() * 2) + 1; // 1 or 2

    // Create an array to hold all characters of the password
    const passwordArray = new Array(length).fill('');

    // Randomly select positions for special characters
    const specialCharPositions: number[] = [];
    while (specialCharPositions.length < specialCharCount) {
      const pos = Math.floor(Math.random() * length);
      if (!specialCharPositions.includes(pos)) {
        specialCharPositions.push(pos);
      }
    }

    // Place special characters at the selected positions
    for (const pos of specialCharPositions) {
      const randomSpecialChar = specialChars[Math.floor(Math.random() * specialChars.length)];
      passwordArray[pos] = randomSpecialChar;
    }

    // Fill the rest with alphanumeric characters
    for (let i = 0; i < length; i++) {
      if (!specialCharPositions.includes(i)) {
        const randomChar = alphanumeric[Math.floor(Math.random() * alphanumeric.length)];
        passwordArray[i] = randomChar;
      }
    }

    // Join the array to create the password string
    const newPassword = passwordArray.join('');

    // Copy the generated password to clipboard
    navigator.clipboard.writeText(newPassword)
      .catch(err => {
        console.error('Failed to copy password to clipboard: ', err);
      });

    if (onChange) {
      // Create a synthetic event to maintain compatibility with existing onChange handlers
      const syntheticEvent = {
        target: {
          value: newPassword,
          name: name
        },
        currentTarget: {
          value: newPassword,
          name: name
        }
      } as unknown as ChangeEvent<HTMLInputElement>;

      onChange(syntheticEvent);
    }

    // Call the onGeneratePassword callback if provided
    if (onGeneratePassword) {
      onGeneratePassword(newPassword);
    }
  };

  // Function to handle copying the input value to clipboard
  const handleCopy = () => {
    if (value) {
      const textToCopy = Array.isArray(value) ? value.join(', ') : value;
      navigator.clipboard.writeText(textToCopy)
        .catch(err => {
          console.error('Failed to copy text: ', err);
        });
    }
  };

  const inputClasses = [
    styles.input,
    styles.medium,
    disabled ? styles.disabled : '',
    error ? styles.error : '',
    className
  ].filter(Boolean).join(' ');

  // Calculate the input type based on current type and password visibility
  const getInputType = (currentType: InputType, isPasswordVisible: boolean): InputType => {
    if (currentType === InputType.TIME) {
      return InputType.TEXT;
    }
    if (currentType === InputType.PASSWORD) {
      return isPasswordVisible ? InputType.TEXT : InputType.PASSWORD;
    }
    return currentType;
  };

  // Initialize selected values and labels for multiselect (including searchable)
  useEffect(() => {
    if ((type === InputType.MULTISELECT || type === InputType.MULTISELECT_SEARCHABLE) && options.length > 0) {
      if (Array.isArray(value) && value.length > 0) {
        const selectedOpts = options.filter(opt => value.includes(opt.value));
        setSelectedValues(selectedOpts.map(opt => opt.value));
        setSelectedLabels(selectedOpts.map(opt => opt.label));
      } else {
        setSelectedValues([]);
        setSelectedLabels([]);
      }
    }
  }, [value, options, type]);

  // Set the selected label based on the value for single select or rank selector
  useEffect(() => {
    if (type === InputType.SELECT || type === InputType.SELECT_SEARCHABLE) {
      const option = options.find(opt => opt.value === value);
      setSelectedLabel(option?.label || '');
    }
  }, [value, options, type]);

  // Handle outside click to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchQuery('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Handle option selection
  const handleOptionSelect = (option: SelectOption, event?: React.MouseEvent) => {
    // Prevent event propagation for multiselect to keep dropdown open
    if (event && (type === InputType.MULTISELECT || type === InputType.MULTISELECT_SEARCHABLE)) {
      event.stopPropagation();
    }

    if (type === InputType.MULTISELECT || type === InputType.MULTISELECT_SEARCHABLE) {
      // For multiselect, toggle the selected option
      let newSelectedValues: string[];
      let newSelectedLabels: string[];

      if (selectedValues.includes(option.value)) {
        // Remove the option if already selected
        newSelectedValues = selectedValues.filter(val => val !== option.value);
        newSelectedLabels = selectedLabels.filter(label => label !== option.label);
      } else {
        // Add the option if not already selected
        newSelectedValues = [...selectedValues, option.value];
        newSelectedLabels = [...selectedLabels, option.label];
      }

      setSelectedValues(newSelectedValues);
      setSelectedLabels(newSelectedLabels);

      if (onChange) {
        // Create a synthetic event to maintain compatibility with existing onChange handlers
        const syntheticEvent = {
          target: {
            value: newSelectedValues,
            name: name
          },
          currentTarget: {
            value: newSelectedValues,
            name: name
          }
        } as unknown as ChangeEvent<HTMLInputElement>;

        onChange(syntheticEvent);
      }

      // Clear search query after selection in searchable multiselect
      if (type === InputType.MULTISELECT_SEARCHABLE) {
        setSearchQuery('');
        searchRef.current?.focus();
      }

      // Don't close the dropdown for multiselect
    } else {
      // For single select, just set the selected option
      setSelectedLabel(option.label);
      setIsOpen(false);
      setSearchQuery('');

      if (onChange) {
        // Create a synthetic event to maintain compatibility with existing onChange handlers
        const syntheticEvent = {
          target: {
            value: option.value,
            name: name
          },
          currentTarget: {
            value: option.value,
            name: name
          }
        } as unknown as ChangeEvent<HTMLInputElement>;

        onChange(syntheticEvent);
      }
    }
  };

  if (type === InputType.COLOR_PICKER) {
    return (
      <ColorPicker
        value={value as string || ''}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        error={error}
        errorMessage={errorMessage}
        className={className}
        name={name}
        label={ariaLabel}
        palette={typeSettings.palette}
        onChange={(color) => {
          const target = {value: color, name};
          onChange?.({
            target,
            currentTarget: target
          } as unknown as ChangeEvent<HTMLInputElement>);
        }}
      />
    );
  }

  // Render date picker
  if (type === InputType.DATE) {
    return (
      <div className={styles.container}>
        {/*<DatePicker*/}
        {/*  value={value as string || ''}*/}
        {/*  placeholder={placeholder || 'дд.мм.рррр'}*/}
        {/*  disabled={disabled}*/}
        {/*  required={required}*/}
        {/*  error={error}*/}
        {/*  errorMessage={errorMessage}*/}
        {/*  onChange={(dateValue) => {*/}
        {/*    if (onChange) {*/}
        {/*      // Create a synthetic event to maintain compatibility with existing onChange handlers*/}
        {/*      const syntheticEvent = {*/}
        {/*        target: {*/}
        {/*          value: dateValue,*/}
        {/*          name: name*/}
        {/*        },*/}
        {/*        currentTarget: {*/}
        {/*          value: dateValue,*/}
        {/*          name: name*/}
        {/*        }*/}
        {/*      } as unknown as ChangeEvent<HTMLInputElement>;*/}

        {/*      onChange(syntheticEvent);*/}
        {/*    }*/}
        {/*  }}*/}
        {/*  className={className}*/}
        {/*/>*/}
      </div>
    );
  }

  // Render single and multiple selection fields, including search.
  if (
    type === InputType.SELECT || type === InputType.SELECT_SEARCHABLE ||
    type === InputType.MULTISELECT ||
    type === InputType.MULTISELECT_SEARCHABLE
  ) {
    const isMulti = type === InputType.MULTISELECT ||
      type === InputType.MULTISELECT_SEARCHABLE;
    const isSearchable = type === InputType.SELECT_SEARCHABLE ||
      type === InputType.MULTISELECT_SEARCHABLE;
    const hasCombobox = isMulti || isSearchable;

    // Filter options when searchable
    const filteredOptions = isSearchable
      ? options.filter(o =>
          (o.label?.toLowerCase().includes(searchQuery.toLowerCase())) ||
          (o.value?.toLowerCase().includes(searchQuery.toLowerCase()))
        )
      : options;

    const isTyping = isSearchable && isOpen;
    const handleSelectClick = () => {
      if (disabled) return;
      setIsOpen(!isOpen);
      setSearchQuery('');
    };
    const searchInput = (
      <input
        ref={searchRef}
        className={styles.multiselectSearch}
        type="text"
        value={searchQuery}
        onChange={(event) => setSearchQuery(event.target.value)}
        onClick={(event) => event.stopPropagation()}
        onKeyDown={(event) => {
          if (event.key === 'Enter' && filteredOptions.length === 1) {
            event.preventDefault();
            handleOptionSelect(filteredOptions[0]);
          }
        }}
        placeholder={isMulti && selectedValues.length ? '' : placeholder}
        aria-label={ariaLabel || placeholder || 'Пошук'}
        disabled={disabled}
        autoComplete="off"
        autoFocus
      />
    );

    return (
      <div className={styles.container} ref={dropdownRef}>
        {leftIcon && (
          <div className={styles.leftIcon}>
            {leftIcon}
          </div>
        )}
        <div
          className={cn(
            inputClasses,
            styles.select,
            hasCombobox && styles.selectMultiselect,
            isTyping && isMulti && styles.selectTyping
          )}
          onClick={handleSelectClick}
          tabIndex={hasCombobox && !disabled ? 0 : undefined}
          role={hasCombobox ? 'combobox' : undefined}
          aria-label={hasCombobox ? ariaLabel || placeholder : undefined}
          aria-expanded={hasCombobox ? isOpen : undefined}
          aria-disabled={hasCombobox ? disabled : undefined}
          aria-invalid={hasCombobox ? error : undefined}
          aria-describedby={hasCombobox ? ariaDescribedBy : undefined}
          onKeyDown={(event) => {
            if (!hasCombobox || disabled) return;
            if (event.key === 'Escape') {
              setIsOpen(false);
              setSearchQuery('');
              event.currentTarget.focus();
            }
            if (event.target !== event.currentTarget) return;
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              handleSelectClick();
            }
          }}
        >
          {isTyping && !isMulti ? (
            searchInput
          ) : isMulti ? (
            selectedValues.length > 0 ? (
              <div className={styles.valuesWrapper}>
                <div className={styles.chipsContainer} ref={valuesRef}>
                  {selectedValues.map((val) => {
                    const option = options.find(o => o.value === val);
                    const label = option?.label || val;
                    return (
                      <span
                        key={val}
                        className={styles.chip}
                        onClick={(event) => event.stopPropagation()}
                      >
                        {label}
                        <button
                          type="button"
                          className={styles.chipRemove}
                          disabled={disabled}
                          onClick={(event) => {
                            event.stopPropagation();
                            if (option) handleOptionSelect(option, event);
                          }}
                          aria-label={`Remove ${label}`}
                          title="Remove"
                        >
                          <CloseIcon width="16" height="16" />
                        </button>
                      </span>
                    );
                  })}
                </div>
                {hiddenValueCount > 0 && (
                  <span className={styles.moreValues}>
                    +{hiddenValueCount}
                  </span>
                )}
              </div>
            ) : !isTyping ? (
              <span className={styles.placeholder}>
                {placeholder || 'Оберіть значення'}
              </span>
            ) : null
          ) : (
            <span className={selectedLabel ? styles.selectLabel :
              styles.placeholder}>
              {selectedLabel || placeholder}
            </span>
          )}
          {isTyping && isMulti && searchInput}
          <ChevronIcon
            width="20"
            height="20"
            className={cn(styles.selectArrow, isOpen && styles.open)}
          />
        </div>

        {isOpen && !disabled && (
          <div
            className={cn(
              styles.selectDropdown,
              hasCombobox && styles.multiselectDropdown
            )}
            onClick={(event) => event.stopPropagation()}
            role={hasCombobox ? 'listbox' : undefined}
            aria-multiselectable={isMulti ? true : undefined}
          >
            {filteredOptions.length === 0 ? (
              <div className={cn(styles.selectOption, styles.noOptions)}>
                Нічого не знайдено
              </div>
            ) : (
              filteredOptions.map((option) => {
                const selected = isMulti
                  ? selectedValues.includes(option.value)
                  : value === option.value;
                return (
                  <div
                    key={option.value}
                    className={cn(
                      styles.selectOption,
                      selected && styles.selected
                    )}
                    role={hasCombobox ? 'option' : undefined}
                    aria-selected={hasCombobox ? selected : undefined}
                    onClick={(event) => handleOptionSelect(option, event)}
                  >
                    {isMulti && (
                      <span
                        className={styles.multiselectCheckbox}
                        aria-hidden="true"
                      />
                    )}
                    {option.label}
                  </div>
                );
              })
            )}
          </div>
        )}

        {error && errorMessage && (
          <div className={styles.errorMessage}>{errorMessage}</div>
        )}
      </div>
    );
  }

  // Render textarea
  if (type === InputType.TEXT_AREA) {
    return (
      <div className={styles.container}>
        <div className={styles.wrapper}>
          {leftIcon && (
            <div className={styles.leftIcon}>
              {leftIcon}
            </div>
          )}
          <textarea
            className={inputClasses}
            value={value as string}
            placeholder={placeholder}
            disabled={disabled}
            required={required}
            onChange={onChange}
            name={name}
          />
          {showCopyButton && value && (
            <div 
              className={styles.copyButton} 
              onClick={handleCopy}
              title="Copy to clipboard"
            >
              <CopyIcon width={16} height={16} />
            </div>
          )}
        </div>
        {error && errorMessage && (
          <div className={styles.errorMessage}>{errorMessage}</div>
        )}
      </div>
    );
  }

  // Render standard input
  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        {leftIcon && (
          <div className={styles.leftIcon}>
            {leftIcon}
          </div>
        )}
        <input
          className={inputClasses}
          type={getInputType(type, showPassword)}
          aria-label={ariaLabel}
          aria-describedby={ariaDescribedBy}
          aria-invalid={error || undefined}
          pattern={pattern}
          value={value}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          onChange={onChange}
          name={name}
        />
        {showCopyButton && value && (
          <div 
            className={styles.copyButton} 
            onClick={handleCopy}
            title="Copy to clipboard"
          >
            <CopyIcon width={16} height={16} />
          </div>
        )}
        {type === InputType.PASSWORD && (
          <div 
            className={styles.eyeButton} 
            onClick={() => { setShowPassword(!showPassword); }}
            title={showPassword ? "Hide password" : "Show password"}
          >
            <EyeIcon width={20} height={20} active={showPassword} />
          </div>
        )}
        {type === InputType.PASSWORD && typeSettings.showGeneratePasswordIcon && (
          <div 
            className={styles.generatePasswordButton} 
            onClick={generatePassword}
            title="Generate password"
          >
            <GearIcon width={20} height={20} />
          </div>
        )}
      </div>
      {error && errorMessage && (
        <div className={styles.errorMessage}>{errorMessage}</div>
      )}
    </div>
  );
};

export default Input;
