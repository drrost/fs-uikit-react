import styles from './EmptyState.module.css';
import {Label} from "../../atoms/Label";

export interface EmptyStateProps {
  /**
   * Text to display in the empty state
   */
  text?: string;
  /**
   * Optional additional className
   */
  className?: string;
}

/**
 * EmptyState component for displaying when no data is available
 */
export const EmptyState = ({
  text = 'Немає доступних даних',
  className = ''
}: EmptyStateProps) => {
  const containerClasses = [
    styles.container,
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={containerClasses}>
      <div className={styles.icon}>
        <svg width="96" height="96" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M48 8.22858L96 26.5143L48 44.8L0 26.5143L48 8.22858Z" fill="#D9D9D9"/>
          <path fill-rule="evenodd" clip-rule="evenodd" d="M48 8.22858L0 26.5143L48 44.8V8.22858Z" fill="#CCCCCC"/>
          <path d="M48 36.5714L96 54.8571L48 73.1428L0 54.8571L48 36.5714Z" fill="#EEEEEE"/>
          <path d="M0 26.5143L48 44.8V91.4286L0 72.2286V26.5143Z" fill="#EEEEEE"/>
          <path d="M95.5428 26.5143L47.5429 44.8V91.4286L95.5428 72.2286V26.5143Z" fill="#CCCCCC"/>
          <path d="M60.8 20.3199C60.8 19.1212 62.0048 18.2971 63.122 18.7315L76.1706 23.806C76.8257 24.0608 77.2572 24.6915 77.2572 25.3944C77.2572 26.5931 76.0525 27.4172 74.9353 26.9827L61.8866 21.9082C61.2315 21.6535 60.8 21.0227 60.8 20.3199Z" fill="#A8A8A8"/>
        </svg>
      </div>
      <Label text={text}/>
    </div>
  );
};

export default EmptyState;
