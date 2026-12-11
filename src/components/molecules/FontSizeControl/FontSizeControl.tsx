import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './FontSizeControl.module.css';

export interface FontSizeControlProps {
  /** Current font size in pixels. */
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  className?: string;
  'aria-label'?: string;
  decreaseLabel?: string;
  increaseLabel?: string;
}

/** Books-style text size buttons using the UI kit theme. */
export const FontSizeControl = ({
  value,
  onChange,
  min = 12,
  max = 48,
  step = 2,
  disabled = false,
  className,
  'aria-label': ariaLabel = 'Font size',
  decreaseLabel = 'Decrease font size',
  increaseLabel = 'Increase font size',
}: FontSizeControlProps) => (
  <div className={cn(styles.control, className)} role="group"
    aria-label={ariaLabel}>
    <button type="button" className={cn(styles.button, styles.small)}
      aria-label={decreaseLabel} title={decreaseLabel}
      disabled={disabled || value <= min}
      onClick={() => onChange(Math.max(min, value - step))}>
      <span aria-hidden="true">A</span>
    </button>
    <button type="button" className={cn(styles.button, styles.large)}
      aria-label={increaseLabel} title={increaseLabel}
      disabled={disabled || value >= max}
      onClick={() => onChange(Math.min(max, value + step))}>
      <span aria-hidden="true">A</span>
    </button>
  </div>
);

export default FontSizeControl;
