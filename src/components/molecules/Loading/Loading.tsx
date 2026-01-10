import styles from './Loading.module.css';
import {Label} from "../../atoms/Label";

export interface LoadingProps {
  /**
   * Optional text to display with the loading spinner
   */
  text?: string;
  /**
   * Optional additional className
   */
  className?: string;
}

/**
 * Loading component for displaying loading states
 */
export const Loading = ({
  text,
  className = ''
}: LoadingProps) => {
  const containerClasses = [
    styles.container,
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={containerClasses}>
      <div className={styles.spinner}>
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <circle 
            className={styles.spinnerCircle} 
            cx="12" 
            cy="12" 
            r="10" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
          />
        </svg>
      </div>
      <Label text={text || ''}/>
    </div>
  );
};

export default Loading;
