import React from 'react';
import { cn } from '../../../utils/cn';
import styles from '../FontSizeControl/FontSizeControl.module.css';

export interface LineHeightControlProps {
  /** Unitless line height relative to the font size. */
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

function LinesIcon({ expanded }: { expanded: boolean }) {
  const positions = expanded ? [4, 10, 16] : [7, 10, 13];
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none"
      stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
      aria-hidden="true" focusable="false">
      {positions.map(y => <path key={y} d={`M3 ${y}h14`} />)}
    </svg>
  );
}

/** Decrease and increase line spacing with compact paired buttons. */
export const LineHeightControl = ({
  value,
  onChange,
  min = 1,
  max = 3,
  step = 0.1,
  disabled = false,
  className,
  'aria-label': ariaLabel = 'Line spacing',
  decreaseLabel = 'Decrease line spacing',
  increaseLabel = 'Increase line spacing',
}: LineHeightControlProps) => {
  function change(delta: number) {
    const next = Number((value + delta).toFixed(3));
    onChange(Math.min(max, Math.max(min, next)));
  }

  return (
    <div className={cn(styles.control, className)} role="group"
      aria-label={ariaLabel}>
      <button type="button" className={styles.button}
        aria-label={decreaseLabel} title={decreaseLabel}
        disabled={disabled || value <= min}
        onClick={() => change(-step)}>
        <LinesIcon expanded={false} />
      </button>
      <button type="button" className={styles.button}
        aria-label={increaseLabel} title={increaseLabel}
        disabled={disabled || value >= max}
        onClick={() => change(step)}>
        <LinesIcon expanded />
      </button>
    </div>
  );
};

export default LineHeightControl;
