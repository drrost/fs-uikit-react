import { Label } from '../../atoms/Label';
import styles from './ErrorHappened.module.css';

export interface ErrorHappenedProps {
  /**
   * Optional error message to display
   */
  text?: string;
  /**
   * Optional additional className
   */
  className?: string;
}

/**
 * ErrorHappened component for displaying error states
 */
export const ErrorHappened = ({
  text = 'An error occurred',
  className = ''
}: ErrorHappenedProps) => {
  const containerClasses = [
    styles.container,
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={containerClasses}>
      <div className={styles.errorIcon}>
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <circle 
            cx="12" 
            cy="12" 
            r="10" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
          />
          <line 
            x1="8" 
            y1="8" 
            x2="16" 
            y2="16" 
            stroke="currentColor" 
            strokeWidth="2" 
          />
          <line 
            x1="16" 
            y1="8" 
            x2="8" 
            y2="16" 
            stroke="currentColor" 
            strokeWidth="2" 
          />
        </svg>
      </div>
      <Label text={text}/>
    </div>
  );
};

export default ErrorHappened;
