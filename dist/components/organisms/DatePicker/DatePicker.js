import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import './DatePicker.module.css';
import { Input } from "../../atoms/Input";
import { InputType } from "../../atoms/Input/Input";
/**
 * DatePicker component for selecting dates in dd.MM.YYYY format
 */
export const DatePicker = ({ value, placeholder = 'дд.мм.рррр', disabled = false, required = false, error = false, errorMessage, onChange, className = '', }) => {
    const [inputValue, setInputValue] = useState(value);
    const [isCalendarOpen, setIsCalendarOpen] = useState(false);
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const calendarRef = useRef(null);
    const inputRef = useRef(null);
    // Parse date from string in format dd.MM.YYYY
    const parseDate = (dateString) => {
        if (!dateString)
            return null;
        const parts = dateString.split('.');
        if (parts.length !== 3)
            return null;
        const day = parseInt(parts[0], 10);
        const month = parseInt(parts[1], 10) - 1; // Months are 0-indexed in JS
        const year = parseInt(parts[2], 10);
        if (isNaN(day) || isNaN(month) || isNaN(year))
            return null;
        const date = new Date(year, month, day);
        // Validate that the date is valid
        if (date.getFullYear() !== year ||
            date.getMonth() !== month ||
            date.getDate() !== day) {
            return null;
        }
        return date;
    };
    // Format date to string in format dd.MM.YYYY
    const formatDate = (date) => {
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        return `${day}.${month}.${year}`;
    };
    // Handle input change
    const handleInputChange = (e) => {
        const newValue = e.target.value;
        setInputValue(newValue);
        // Only update parent component if the date is valid or empty
        if (newValue === '' || parseDate(newValue)) {
            onChange(newValue);
        }
    };
    // Handle date selection from calendar
    const handleDateSelect = (date) => {
        const formattedDate = formatDate(date);
        setInputValue(formattedDate);
        onChange(formattedDate);
        setIsCalendarOpen(false);
    };
    // Toggle calendar visibility
    const toggleCalendar = () => {
        if (!disabled) {
            setIsCalendarOpen(!isCalendarOpen);
        }
    };
    // Get days in month
    const getDaysInMonth = (year, month) => {
        return new Date(year, month + 1, 0).getDate();
    };
    // Get day of week (0 = Sunday, 1 = Monday, etc.)
    const getFirstDayOfMonth = (year, month) => {
        return new Date(year, month, 1).getDay();
    };
    // Generate calendar days
    const generateCalendarDays = () => {
        const year = currentMonth.getFullYear();
        const month = currentMonth.getMonth();
        const daysInMonth = getDaysInMonth(year, month);
        const firstDayOfMonth = getFirstDayOfMonth(year, month);
        // Adjust for Monday as first day of week (0 = Monday, 6 = Sunday)
        const firstDayAdjusted = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;
        const days = [];
        // Add empty cells for days before the first day of the month
        for (let i = 0; i < firstDayAdjusted; i++) {
            days.push(_jsx("div", { className: "fs-date-picker__day fs-date-picker__day--empty" }, `empty-${i}`));
        }
        // Add days of the month
        const selectedDate = parseDate(value);
        for (let i = 1; i <= daysInMonth; i++) {
            const date = new Date(year, month, i);
            const isSelected = selectedDate?.getDate() === i &&
                selectedDate.getMonth() === month &&
                selectedDate.getFullYear() === year;
            days.push(_jsx("div", { className: `fs-date-picker__day ${isSelected ? 'fs-date-picker__day--selected' : ''}`, onClick: () => { handleDateSelect(date); }, children: i }, `day-${i}`));
        }
        return days;
    };
    // Handle previous month button click
    const handlePrevMonth = () => {
        setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
    };
    // Handle next month button click
    const handleNextMonth = () => {
        setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
    };
    // Close calendar when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (calendarRef.current &&
                !calendarRef.current.contains(event.target) &&
                inputRef.current &&
                !inputRef.current.contains(event.target)) {
                setIsCalendarOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);
    // Update input value when value prop changes
    useEffect(() => {
        setInputValue(value);
    }, [value]);
    // Set current month to selected date when calendar opens
    useEffect(() => {
        if (isCalendarOpen && value) {
            const date = parseDate(value);
            if (date) {
                setCurrentMonth(new Date(date.getFullYear(), date.getMonth(), 1));
            }
        }
    }, [isCalendarOpen, value]);
    // Format month name
    const formatMonthName = (date) => {
        return date.toLocaleString('uk-UA', { month: 'long' });
    };
    const baseClass = 'fs-date-picker';
    const containerClasses = [
        baseClass,
        disabled ? `${baseClass}--disabled` : '',
        error ? `${baseClass}--error` : '',
        className
    ].filter(Boolean).join(' ');
    return (_jsxs("div", { className: containerClasses, children: [_jsx("div", { className: `${baseClass}__input-container`, ref: inputRef, children: _jsx(Input, { type: InputType.TEXT, value: inputValue, placeholder: placeholder, disabled: disabled, required: required, error: error, errorMessage: errorMessage, onChange: handleInputChange, 
                    // onClick={toggleCalendar}
                    className: `${baseClass}__input` }) }), isCalendarOpen && (_jsxs("div", { className: `${baseClass}__calendar`, ref: calendarRef, children: [_jsxs("div", { className: `${baseClass}__calendar-header`, children: [_jsx("button", { className: `${baseClass}__nav-button`, onClick: handlePrevMonth, children: "<" }), _jsxs("div", { className: `${baseClass}__month-year`, children: [formatMonthName(currentMonth), " ", currentMonth.getFullYear()] }), _jsx("button", { className: `${baseClass}__nav-button`, onClick: handleNextMonth, children: ">" })] }), _jsxs("div", { className: `${baseClass}__weekdays`, children: [_jsx("div", { className: `${baseClass}__weekday`, children: "\u041F\u043D" }), _jsx("div", { className: `${baseClass}__weekday`, children: "\u0412\u0442" }), _jsx("div", { className: `${baseClass}__weekday`, children: "\u0421\u0440" }), _jsx("div", { className: `${baseClass}__weekday`, children: "\u0427\u0442" }), _jsx("div", { className: `${baseClass}__weekday`, children: "\u041F\u0442" }), _jsx("div", { className: `${baseClass}__weekday`, children: "\u0421\u0431" }), _jsx("div", { className: `${baseClass}__weekday`, children: "\u041D\u0434" })] }), _jsx("div", { className: `${baseClass}__days`, children: generateCalendarDays() })] })), error && errorMessage && (_jsx("div", { className: `${baseClass}__error-message`, children: errorMessage }))] }));
};
export default DatePicker;
