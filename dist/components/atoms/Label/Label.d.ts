export declare enum TextAlign {
    LEFT = "LEFT",
    CENTER = "CENTER",
    RIGHT = "RIGHT"
}
export declare enum LabelType {
    HEADING = "HEADING",
    PARAGRAPH = "PARAGRAPH"
}
export declare enum HeadingSize {
    L = "L",
    M = "M",
    S = "S"
}
export declare enum ParagraphSize {
    SIZE_36 = "36",
    SIZE_28 = "28",
    SIZE_20 = "20",
    SIZE_18 = "18",
    SIZE_16 = "16",
    SIZE_12 = "12",
    SIZE_8 = "8"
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
export declare const Label: ({ text, type, headingSize, paragraphSize, bold, underlined, italic, align, truncate, className }: LabelProps) => import("react/jsx-runtime").JSX.Element;
export default Label;
