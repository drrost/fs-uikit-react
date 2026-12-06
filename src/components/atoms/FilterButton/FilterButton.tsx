import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './FilterButton.module.css';

export interface FilterButtonProps {
  label: string;
  count?: number;
  selected?: boolean;
  disabled?: boolean;
  onChange?: (selected: boolean) => void;
  className?: string;
}

/** A filter toggle with an optional result count. */
export const FilterButton = ({
  label,
  count,
  selected = false,
  disabled = false,
  onChange,
  className,
}: FilterButtonProps) => (
  <button
    type="button"
    className={cn(styles.button, selected && styles.selected, className)}
    aria-pressed={selected}
    disabled={disabled}
    onClick={disabled ? undefined : () => onChange?.(!selected)}
  >
    <span className={styles.label} data-label={label}>
      <span className={styles.labelText}>{label}</span>
    </span>
    {count !== undefined && <span>({count})</span>}
  </button>
);

export default FilterButton;
