import React from 'react';
export declare enum ToastType {
    SUCCESS = "SUCCESS",
    ERROR = "ERROR",
    INFO = "INFO"
}
export interface ToastProps {
    /**
     * Toast type
     * @default ToastType.INFO
     */
    type?: ToastType;
    /**
     * Toast title
     */
    title: string;
    /**
     * Toast message
     */
    message: string;
    /**
     * Whether the toast is visible
     * @default true
     */
    visible?: boolean;
    /**
     * Callback when toast is closed
     */
    onClose?: () => void;
    /**
     * Auto-close duration in milliseconds
     * @default 5000
     */
    duration?: number;
    /**
     * Optional additional className
     */
    className?: string;
}
/**
 * Toast component for displaying notifications
 */
export declare const Toast: React.FC<ToastProps>;
export default Toast;
