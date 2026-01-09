import styles from './Label.module.css';

export enum TextAlign {
  LEFT = 'LEFT',
  CENTER = 'CENTER',
  RIGHT = 'RIGHT'
}

export enum LabelType {
  HEADING = 'HEADING',
  PARAGRAPH = 'PARAGRAPH'
}

export enum HeadingSize {
  L = 'L',
  M = 'M',
  S = 'S'
}

export enum ParagraphSize {
  SIZE_36 = '36',
  SIZE_28 = '28',
  SIZE_20 = '20',
  SIZE_18 = '18',
  SIZE_16 = '16',
  SIZE_12 = '12'
}

export interface LabelProps {
  /**
   * Label text content
   */
  text: string;
  /**
   * Label type (Heading or Paragraph)
   * @default LabelType.PARAGRAPH
   */
  type?: LabelType;
  /**
   * Heading size (only applicable when type is HEADING)
   */
  headingSize?: HeadingSize;
  /**
   * Paragraph size (only applicable when type is PARAGRAPH)
   */
  paragraphSize?: ParagraphSize;
  /**
   * Whether the text should be bold
   */
  bold?: boolean;
  /**
   * Whether the text should be underlined
   */
  underlined?: boolean;
  /**
   * Whether the text should be italic
   */
  italic?: boolean;
  /**
   * Text alignment
   */
  align?: TextAlign;
  /**
   * Whether the text should be truncated with ellipsis if it overflows
   */
  truncate?: boolean;
  /**
   * ClassName
   */
  className?: string;
}

/**
 * Label component for displaying text with various styling options
 */
export const Label = ({
  text,
  type = LabelType.PARAGRAPH,
  headingSize = HeadingSize.M,
  paragraphSize = ParagraphSize.SIZE_16,
  bold = false,
  underlined = false,
  italic = false,
  align = TextAlign.LEFT,
  truncate = false,
  className = ''
}: LabelProps) => {
  // Determine the size class based on the type
  let sizeClass = '';
  if (type === LabelType.HEADING) {
    sizeClass = styles[`heading${headingSize}`];
  } else if (type === LabelType.PARAGRAPH) {
    sizeClass = styles[`paragraph${paragraphSize}`];
  }

  const typeClass = type ? styles[type.toLowerCase()] : '';
  // If the type is HEADING, always apply a bold class regardless of bold property
  const boldClass = (type === LabelType.HEADING || bold) ? styles.bold : '';
  const underlinedClass = underlined ? styles.underlined : '';
  const italicClass = italic ? styles.italic : '';
  const alignClass = styles[`align${align}`];
  const truncateClass = truncate ? styles.truncate : '';

  const labelClasses = [
    styles.label,
    typeClass,
    sizeClass,
    boldClass,
    underlinedClass,
    italicClass,
    alignClass,
    truncateClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <div
      className={labelClasses}
    >
      {text}
    </div>
  );
};

export default Label;
