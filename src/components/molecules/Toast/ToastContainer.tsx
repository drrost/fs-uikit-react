import React, {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useState
} from 'react';
import './ToastContainer.moduel.css';
import Toast, {ToastType} from './Toast';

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
export const ToastContainer = forwardRef<ToastContainerRef, ToastContainerProps>(({
  className = '',
}, ref) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const addToast = useCallback((toast: Omit<ToastItem, 'id'>) => {
    const id = Date.now().toString();
    setToasts(prevToasts => [...prevToasts, { ...toast, id }]);
    return id;
  }, []);

  const removeToast = useCallback((id: string) => {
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

  return (
    <div className={containerClasses}>
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          type={toast.type}
          title={toast.title}
          message={toast.message}
          duration={toast.duration}
          onClose={() => { removeToast(toast.id); }}
        />
      ))}
    </div>
  );
});

// Create a singleton instance for global access
let toastContainerInstance: {
  addToast: (toast: Omit<ToastItem, 'id'>) => string;
  removeToast: (id: string) => void;
} | null = null;

export const useToast = () => {
  if (!toastContainerInstance) {
    throw new Error('ToastContainer not initialized. Make sure it is rendered in your app.');
  }

  return React.useMemo(() => ({
    showToast: (toast: Omit<ToastItem, 'id'>) => toastContainerInstance!.addToast(toast),
    hideToast: (id: string) => { toastContainerInstance!.removeToast(id); },
    showSuccessToast: (title: string, message: string, duration?: number) =>
      toastContainerInstance!.addToast({ type: ToastType.SUCCESS, title, message, duration }),
    showErrorToast: (title: string, message: string, duration?: number) =>
      toastContainerInstance!.addToast({ type: ToastType.ERROR, title, message, duration }),
    showInfoToast: (title: string, message: string, duration?: number) =>
      toastContainerInstance!.addToast({ type: ToastType.INFO, title, message, duration }),
  }), []);
};

export const ToastContainerProvider: React.FC<React.PropsWithChildren<object>> = ({ children }) => {
  const toastContainerRef = React.useRef<ToastContainerRef>(null);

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

  return (
    <>
      {children}
      <ToastContainer ref={toastContainerRef} />
    </>
  );
};

export default ToastContainer;
