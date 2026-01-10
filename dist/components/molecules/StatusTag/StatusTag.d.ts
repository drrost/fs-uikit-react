export declare enum StatusTagType {
    GREEN = "GREEN",
    BLACK = "BLACK",
    ORANGE = "ORANGE",
    BLUE = "BLUE",
    GRAY = "GRAY",
    RED = "RED"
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
export declare const StatusTag: ({ text, type, className }: StatusTagProps) => import("react/jsx-runtime").JSX.Element;
export default StatusTag;
