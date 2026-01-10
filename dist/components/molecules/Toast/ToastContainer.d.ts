import React from 'react';
import './ToastContainer.module.css';
import { ToastType } from './Toast';
export interface ToastItem {
    id: string;
    type: ToastType;
    title: string;
    message: string;
    duration?: number;
}
export interface ToastContainerProps {
    /**
     * Optional additional className
     */
    className?: string;
}
export interface ToastContainerRef {
    addToast: (toast: Omit<ToastItem, 'id'>) => string;
    removeToast: (id: string) => void;
}
/**
 * ToastContainer component for managing multiple toasts
 */
export declare const ToastContainer: React.ForwardRefExoticComponent<ToastContainerProps & React.RefAttributes<ToastContainerRef>>;
export declare const useToast: () => {
    showToast: (toast: Omit<ToastItem, "id">) => string;
    hideToast: (id: string) => void;
    showSuccessToast: (title: string, message: string, duration?: number) => string;
    showErrorToast: (title: string, message: string, duration?: number) => string;
    showInfoToast: (title: string, message: string, duration?: number) => string;
};
export declare const ToastContainerProvider: React.FC<React.PropsWithChildren<object>>;
export default ToastContainer;
