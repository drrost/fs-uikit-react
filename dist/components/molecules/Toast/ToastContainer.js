import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import React, { forwardRef, useCallback, useImperativeHandle, useState } from 'react';
import './ToastContainer.module.css';
import Toast, { ToastType } from './Toast';
/**
 * ToastContainer component for managing multiple toasts
 */
export const ToastContainer = forwardRef(({ className = '', }, ref) => {
    const [toasts, setToasts] = useState([]);
    const addToast = useCallback((toast) => {
        const id = Date.now().toString();
        setToasts(prevToasts => [...prevToasts, { ...toast, id }]);
        return id;
    }, []);
    const removeToast = useCallback((id) => {
        setToasts(prevToasts => prevToasts.filter(toast => toast.id !== id));
    }, []);
    // Expose methods to parent component
    useImperativeHandle(ref, () => ({
        addToast,
        removeToast
    }));
    const baseClass = 'fs-toast-container';
    const containerClasses = [
        baseClass,
        className
    ].filter(Boolean).join(' ');
    return (_jsx("div", { className: containerClasses, children: toasts.map((toast) => (_jsx(Toast, { type: toast.type, title: toast.title, message: toast.message, duration: toast.duration, onClose: () => { removeToast(toast.id); } }, toast.id))) }));
});
// Create a singleton instance for global access
let toastContainerInstance = null;
export const useToast = () => {
    if (!toastContainerInstance) {
        throw new Error('ToastContainer not initialized. Make sure it is rendered in your app.');
    }
    return React.useMemo(() => ({
        showToast: (toast) => toastContainerInstance.addToast(toast),
        hideToast: (id) => { toastContainerInstance.removeToast(id); },
        showSuccessToast: (title, message, duration) => toastContainerInstance.addToast({ type: ToastType.SUCCESS, title, message, duration }),
        showErrorToast: (title, message, duration) => toastContainerInstance.addToast({ type: ToastType.ERROR, title, message, duration }),
        showInfoToast: (title, message, duration) => toastContainerInstance.addToast({ type: ToastType.INFO, title, message, duration }),
    }), []);
};
export const ToastContainerProvider = ({ children }) => {
    const toastContainerRef = React.useRef(null);
    // Set the global instance when the component mounts
    React.useEffect(() => {
        if (toastContainerRef.current) {
            toastContainerInstance = {
                addToast: toastContainerRef.current.addToast,
                removeToast: toastContainerRef.current.removeToast
            };
        }
        return () => {
            // Clean up when the component unmounts
            toastContainerInstance = null;
        };
    }, []);
    return (_jsxs(_Fragment, { children: [children, _jsx(ToastContainer, { ref: toastContainerRef })] }));
};
export default ToastContainer;
