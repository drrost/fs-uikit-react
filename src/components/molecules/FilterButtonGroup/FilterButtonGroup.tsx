import React from 'react';
import { FilterButton } from '../../atoms/FilterButton';
import { cn } from '../../../utils/cn';
import styles from './FilterButtonGroup.module.css';

export interface FilterButtonOption {
  value: string;
  label: string;
  count?: number;
  disabled?: boolean;
}

export interface FilterButtonGroupProps {
  options: FilterButtonOption[];
  value: string[];
  onChange: (value: string[]) => void;
  disabled?: boolean;
  className?: string;
  'aria-label': string;
}

/** A controlled group of independently selectable filter buttons. */
export const FilterButtonGroup = ({
  options,
  value,
  onChange,
  disabled = false,
  className,
  'aria-label': ariaLabel,
}: FilterButtonGroupProps) => (
  <div className={cn(styles.group, className)} role="group"
    aria-label={ariaLabel}>
    {options.map(option => (
      <FilterButton
        key={option.value}
        label={option.label}
        count={option.count}
        selected={value.includes(option.value)}
        disabled={disabled || option.disabled}
        onChange={selected => onChange(selected
          ? [...value, option.value]
          : value.filter(item => item !== option.value))}
      />
    ))}
  </div>
);

export default FilterButtonGroup;
