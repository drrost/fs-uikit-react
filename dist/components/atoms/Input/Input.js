import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import styles from './Input.module.css';
import { useEffect, useRef, useState } from 'react';
import CopyIcon from '../../../assets/icons/CopyIcon';
import CloseIcon from '../../../assets/icons/CloseIcon';
import EyeIcon from '../../../assets/icons/EyeIcon';
import GearIcon from '../../../assets/icons/GearIcon';
import ChevronIcon from '../../../assets/icons/ChevronIcon';
import { cn } from '../../../utils/cn';
import { ColorPicker } from '../../organisms/ColorPicker';
export var InputType;
(function (InputType) {
    InputType["TEXT"] = "text";
    InputType["PASSWORD"] = "password";
    InputType["EMAIL"] = "email";
    InputType["NUMBER"] = "number";
    InputType["TEL"] = "tel";
    InputType["URL"] = "url";
    InputType["SELECT"] = "select";
    InputType["MULTISELECT"] = "multiselect";
    InputType["MULTISELECT_SEARCHABLE"] = "multiselect_searchable";
    InputType["DATE"] = "date";
    InputType["TIME"] = "time";
    InputType["TEXT_AREA"] = "textarea";
    InputType["COLOR_PICKER"] = "color";
})(InputType || (InputType = {}));
/**
 * Input component for user text input with various styling options
 */
export const Input = ({ value, placeholder, type = InputType.TEXT, disabled = false, required = false, error = false, errorMessage, onChange, className = '', options = [], showCopyButton = false, typeSettings = {}, onGeneratePassword, name, leftIcon, 'aria-label': ariaLabel, 'aria-describedby': ariaDescribedBy, pattern }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedLabel, setSelectedLabel] = useState('');
    const [selectedValues, setSelectedValues] = useState([]);
    const [selectedLabels, setSelectedLabels] = useState([]);
    const [showPassword, setShowPassword] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [hiddenValueCount, setHiddenValueCount] = useState(0);
    const valuesRef = useRef(null);
    const dropdownRef = useRef(null);
    useEffect(() => {
        const container = valuesRef.current;
        if (!container)
            return;
        const measure = () => {
            const chips = Array.from(container.children);
            const overflow = container.scrollWidth > container.clientWidth;
            const availableWidth = container.clientWidth - (overflow ? 32 : 0);
            const hidden = chips.filter(chip => chip.offsetLeft + chip.offsetWidth > availableWidth).length;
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
        const specialCharPositions = [];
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
            };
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
    const getInputType = (currentType, isPasswordVisible) => {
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
            }
            else {
                setSelectedValues([]);
                setSelectedLabels([]);
            }
        }
    }, [value, options, type]);
    // Set the selected label based on the value for single select or rank selector
    useEffect(() => {
        if ((type === InputType.SELECT) && value && !Array.isArray(value)) {
            const optionsToUse = options;
            if (optionsToUse.length > 0) {
                const option = optionsToUse.find(opt => opt.value === value);
                if (option) {
                    setSelectedLabel(option.label);
                }
            }
        }
    }, [value, options, type]);
    // Handle outside click to close dropdown
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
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
    const handleOptionSelect = (option, event) => {
        // Prevent event propagation for multiselect to keep dropdown open
        if (event && (type === InputType.MULTISELECT || type === InputType.MULTISELECT_SEARCHABLE)) {
            event.stopPropagation();
        }
        if (type === InputType.MULTISELECT || type === InputType.MULTISELECT_SEARCHABLE) {
            // For multiselect, toggle the selected option
            let newSelectedValues;
            let newSelectedLabels;
            if (selectedValues.includes(option.value)) {
                // Remove the option if already selected
                newSelectedValues = selectedValues.filter(val => val !== option.value);
                newSelectedLabels = selectedLabels.filter(label => label !== option.label);
            }
            else {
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
                };
                onChange(syntheticEvent);
            }
            // Clear search query after selection in searchable multiselect
            if (type === InputType.MULTISELECT_SEARCHABLE) {
                setSearchQuery('');
            }
            // Don't close the dropdown for multiselect
        }
        else {
            // For single select, just set the selected option
            setSelectedLabel(option.label);
            setIsOpen(false);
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
                };
                onChange(syntheticEvent);
            }
        }
    };
    if (type === InputType.COLOR_PICKER) {
        return (_jsx(ColorPicker, { value: value || '', placeholder: placeholder, disabled: disabled, required: required, error: error, errorMessage: errorMessage, className: className, name: name, label: ariaLabel, palette: typeSettings.palette, onChange: (color) => {
                const target = { value: color, name };
                onChange?.({
                    target,
                    currentTarget: target
                });
            } }));
    }
    // Render date picker
    if (type === InputType.DATE) {
        return (_jsx("div", { className: styles.container }));
    }
    // Render select, multiselect, or searchable multiselect dropdown
    if (type === InputType.SELECT || type === InputType.MULTISELECT || type === InputType.MULTISELECT_SEARCHABLE) {
        const isMulti = type === InputType.MULTISELECT || type === InputType.MULTISELECT_SEARCHABLE;
        const isSearchable = type === InputType.MULTISELECT_SEARCHABLE;
        // Filter options when searchable
        const filteredOptions = isSearchable
            ? options.filter(o => (o.label?.toLowerCase().includes(searchQuery.toLowerCase())) ||
                (o.value?.toLowerCase().includes(searchQuery.toLowerCase())))
            : options;
        const isTyping = isSearchable && isOpen;
        const handleSelectClick = () => {
            if (disabled)
                return;
            setIsOpen(!isOpen);
            setSearchQuery('');
        };
        return (_jsxs("div", { className: styles.container, ref: dropdownRef, children: [leftIcon && (_jsx("div", { className: styles.leftIcon, children: leftIcon })), _jsxs("div", { className: cn(inputClasses, styles.select, isMulti && styles.selectMultiselect), onClick: handleSelectClick, tabIndex: isMulti && !disabled ? 0 : undefined, role: isMulti ? 'combobox' : undefined, "aria-label": isMulti ? ariaLabel || placeholder : undefined, "aria-expanded": isMulti ? isOpen : undefined, "aria-disabled": isMulti ? disabled : undefined, "aria-invalid": isMulti ? error : undefined, "aria-describedby": isMulti ? ariaDescribedBy : undefined, onKeyDown: (event) => {
                        if (!isMulti || disabled)
                            return;
                        if (event.key === 'Escape')
                            setIsOpen(false);
                        if (event.target !== event.currentTarget)
                            return;
                        if (event.key === 'Enter' || event.key === ' ') {
                            event.preventDefault();
                            handleSelectClick();
                        }
                    }, children: [isTyping ? (_jsx("input", { className: styles.multiselectSearch, type: "text", value: searchQuery, onChange: (event) => setSearchQuery(event.target.value), onClick: (event) => event.stopPropagation(), placeholder: placeholder || 'Пошук...', "aria-label": ariaLabel || placeholder || 'Пошук', disabled: disabled, autoFocus: true })) : isMulti ? (selectedValues.length > 0 ? (_jsxs("div", { className: styles.valuesWrapper, children: [_jsx("div", { className: styles.chipsContainer, ref: valuesRef, children: selectedValues.map((val) => {
                                        const option = options.find(o => o.value === val);
                                        const label = option?.label || val;
                                        return (_jsxs("span", { className: styles.chip, onClick: (event) => event.stopPropagation(), children: [label, _jsx("button", { type: "button", className: styles.chipRemove, disabled: disabled, onClick: (event) => {
                                                        event.stopPropagation();
                                                        if (option)
                                                            handleOptionSelect(option, event);
                                                    }, "aria-label": `Remove ${label}`, title: "Remove", children: _jsx(CloseIcon, { width: "16", height: "16" }) })] }, val));
                                    }) }), hiddenValueCount > 0 && (_jsxs("span", { className: styles.moreValues, children: ["+", hiddenValueCount] }))] })) : (_jsx("span", { className: styles.placeholder, children: placeholder || 'Оберіть значення' }))) : (_jsx("span", { children: selectedLabel || placeholder })), _jsx(ChevronIcon, { width: "20", height: "20", className: cn(styles.selectArrow, isOpen && styles.open) })] }), isOpen && !disabled && (_jsx("div", { className: cn(styles.selectDropdown, isMulti && styles.multiselectDropdown), onClick: (event) => event.stopPropagation(), role: isMulti ? 'listbox' : undefined, "aria-multiselectable": isMulti ? true : undefined, children: filteredOptions.length === 0 ? (_jsx("div", { className: cn(styles.selectOption, styles.noOptions), children: "\u041D\u0456\u0447\u043E\u0433\u043E \u043D\u0435 \u0437\u043D\u0430\u0439\u0434\u0435\u043D\u043E" })) : (filteredOptions.map((option) => {
                        const selected = isMulti
                            ? selectedValues.includes(option.value)
                            : value === option.value;
                        return (_jsxs("div", { className: cn(styles.selectOption, selected && styles.selected), role: isMulti ? 'option' : undefined, "aria-selected": isMulti ? selected : undefined, onClick: (event) => handleOptionSelect(option, event), children: [isMulti && (_jsx("span", { className: styles.multiselectCheckbox, "aria-hidden": "true" })), option.label] }, option.value));
                    })) })), error && errorMessage && (_jsx("div", { className: styles.errorMessage, children: errorMessage }))] }));
    }
    // Render textarea
    if (type === InputType.TEXT_AREA) {
        return (_jsxs("div", { className: styles.container, children: [_jsxs("div", { className: styles.wrapper, children: [leftIcon && (_jsx("div", { className: styles.leftIcon, children: leftIcon })), _jsx("textarea", { className: inputClasses, value: value, placeholder: placeholder, disabled: disabled, required: required, onChange: onChange, name: name }), showCopyButton && value && (_jsx("div", { className: styles.copyButton, onClick: handleCopy, title: "Copy to clipboard", children: _jsx(CopyIcon, { width: 16, height: 16 }) }))] }), error && errorMessage && (_jsx("div", { className: styles.errorMessage, children: errorMessage }))] }));
    }
    // Render standard input
    return (_jsxs("div", { className: styles.container, children: [_jsxs("div", { className: styles.wrapper, children: [leftIcon && (_jsx("div", { className: styles.leftIcon, children: leftIcon })), _jsx("input", { className: inputClasses, type: getInputType(type, showPassword), "aria-label": ariaLabel, "aria-describedby": ariaDescribedBy, "aria-invalid": error || undefined, pattern: pattern, value: value, placeholder: placeholder, disabled: disabled, required: required, onChange: onChange, name: name }), showCopyButton && value && (_jsx("div", { className: styles.copyButton, onClick: handleCopy, title: "Copy to clipboard", children: _jsx(CopyIcon, { width: 16, height: 16 }) })), type === InputType.PASSWORD && (_jsx("div", { className: styles.eyeButton, onClick: () => { setShowPassword(!showPassword); }, title: showPassword ? "Hide password" : "Show password", children: _jsx(EyeIcon, { width: 20, height: 20, active: showPassword }) })), type === InputType.PASSWORD && typeSettings.showGeneratePasswordIcon && (_jsx("div", { className: styles.generatePasswordButton, onClick: generatePassword, title: "Generate password", children: _jsx(GearIcon, { width: 20, height: 20 }) }))] }), error && errorMessage && (_jsx("div", { className: styles.errorMessage, children: errorMessage }))] }));
};
export default Input;
