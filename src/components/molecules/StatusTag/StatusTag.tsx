import styles from './StatusTag.module.css';
import {Label} from "../../atoms/Label";
import {ParagraphSize} from "../../atoms/Label/Label";

export enum StatusTagType {
  GREEN = 'GREEN',
  BLACK = 'BLACK',
  ORANGE = 'ORANGE',
  BLUE = 'BLUE',
  GRAY = 'GRAY',
  RED = 'RED'
}

export interface StatusTagProps {
  /**
   * Text content of the status tag
   */
  text: string;
  /**
   * Type of the status tag which determines its color
   * @default StatusTagType.GRAY
   */
  type?: StatusTagType;
  /**
   * Optional additional className
   */
  className?: string;
}

/**
 * StatusTag component for displaying status with different colors
 */
export const StatusTag = ({
  text,
  type = StatusTagType.GRAY,
  className = ''
}: StatusTagProps) => {
  const containerClasses = [
    styles.statusTag,
    styles[type.toLowerCase()],
    className
  ].filter(Boolean).join(' ');

  // Determine label class based on type
  const labelClass = type === StatusTagType.GRAY ? styles.grayText : styles.whiteText;

  return (
    <div className={containerClasses}>
      <Label
        text={text}
        className={`${styles.label} ${labelClass}`}
        paragraphSize={ParagraphSize.SIZE_12}
        bold
      />
    </div>
  );
};

export default StatusTag;
