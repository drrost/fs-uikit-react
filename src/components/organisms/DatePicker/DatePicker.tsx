import React, {useEffect, useRef, useState} from 'react';
import './DatePicker.module.css';
import {Input} from "../../atoms/Input";
import {InputType} from "../../atoms/Input/Input";

export interface DatePickerProps {
  /**
   * Selected date value in dd.MM.YYYY format
   */
  value: string;
  /**
   * Placeholder text
   */
  placeholder?: string;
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
  onChange: (value: string) => void;
  /**
   * Optional additional className
   */
  className?: string;
}

/**
 * DatePicker component for selecting dates in dd.MM.YYYY format
 */
export const DatePicker = ({
  value,
  placeholder = 'дд.мм.рррр',
  disabled = false,
  required = false,
  error = false,
  errorMessage,
  onChange,
  className = '',
}: DatePickerProps) => {

  const [inputValue, setInputValue] = useState(value);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());
  const calendarRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLDivElement>(null);

  // Parse date from string in format dd.MM.YYYY
  const parseDate = (dateString: string): Date | null => {
    if (!dateString) return null;

    const parts = dateString.split('.');
    if (parts.length !== 3) return null;

    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1; // Months are 0-indexed in JS
    const year = parseInt(parts[2], 10);

    if (isNaN(day) || isNaN(month) || isNaN(year)) return null;

    const date = new Date(year, month, day);

    // Validate that the date is valid
    if (
      date.getFullYear() !== year ||
      date.getMonth() !== month ||
      date.getDate() !== day
    ) {
      return null;
    }

    return date;
  };

  // Format date to string in format dd.MM.YYYY
  const formatDate = (date: Date): string => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
  };

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);

    // Only update parent component if the date is valid or empty
    if (newValue === '' || parseDate(newValue)) {
      onChange(newValue);
    }
  };

  // Handle date selection from calendar
  const handleDateSelect = (date: Date) => {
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
  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  // Get day of week (0 = Sunday, 1 = Monday, etc.)
  const getFirstDayOfMonth = (year: number, month: number) => {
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
      days.push(<div key={`empty-${i}`} className="fs-date-picker__day fs-date-picker__day--empty"></div>);
    }

    // Add days of the month
    const selectedDate = parseDate(value);

    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(year, month, i);
      const isSelected = selectedDate?.getDate() === i && 
                         selectedDate.getMonth() === month && 
                         selectedDate.getFullYear() === year;

      days.push(
        <div 
          key={`day-${i}`} 
          className={`fs-date-picker__day ${isSelected ? 'fs-date-picker__day--selected' : ''}`}
          onClick={() => { handleDateSelect(date); }}
        >
          {i}
        </div>
      );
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
    const handleClickOutside = (event: MouseEvent) => {
      if (
        calendarRef.current && 
        !calendarRef.current.contains(event.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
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
  const formatMonthName = (date: Date) => {
    return date.toLocaleString('uk-UA', { month: 'long' });
  };

  const baseClass = 'fs-date-picker';
  const containerClasses = [
    baseClass,
    disabled ? `${baseClass}--disabled` : '',
    error ? `${baseClass}--error` : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={containerClasses}>
      <div className={`${baseClass}__input-container`} ref={inputRef}>
        <Input
          type={InputType.TEXT}
          value={inputValue}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          error={error}
          errorMessage={errorMessage}
          onChange={handleInputChange}
          // onClick={toggleCalendar}
          className={`${baseClass}__input`}
        />
      </div>

      {isCalendarOpen && (
        <div className={`${baseClass}__calendar`} ref={calendarRef}>
          <div className={`${baseClass}__calendar-header`}>
            <button 
              className={`${baseClass}__nav-button`}
              onClick={handlePrevMonth}
            >
              &lt;
            </button>
            <div className={`${baseClass}__month-year`}>
              {formatMonthName(currentMonth)} {currentMonth.getFullYear()}
            </div>
            <button 
              className={`${baseClass}__nav-button`}
              onClick={handleNextMonth}
            >
              &gt;
            </button>
          </div>

          <div className={`${baseClass}__weekdays`}>
            <div className={`${baseClass}__weekday`}>Пн</div>
            <div className={`${baseClass}__weekday`}>Вт</div>
            <div className={`${baseClass}__weekday`}>Ср</div>
            <div className={`${baseClass}__weekday`}>Чт</div>
            <div className={`${baseClass}__weekday`}>Пт</div>
            <div className={`${baseClass}__weekday`}>Сб</div>
            <div className={`${baseClass}__weekday`}>Нд</div>
          </div>

          <div className={`${baseClass}__days`}>
            {generateCalendarDays()}
          </div>
        </div>
      )}

      {error && errorMessage && (
        <div className={`${baseClass}__error-message`}>
          {errorMessage}
        </div>
      )}
    </div>
  );
};

export default DatePicker;
