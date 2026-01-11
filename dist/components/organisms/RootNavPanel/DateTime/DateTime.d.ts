import './DateTime.module.css';
export interface DateTimeProps {
    /**
     * Optional additional className
     */
    className?: string;
    /**
     * Whether the colon between hours and minutes should blink
     * @default false
     */
    blink?: boolean;
}
/**
 * DateTime component that displays current time and date
 * and updates automatically every second
 */
export declare const DateTime: ({ className, blink }: DateTimeProps) => import("react/jsx-runtime").JSX.Element;
export default DateTime;
