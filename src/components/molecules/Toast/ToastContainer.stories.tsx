import {useRef, useState} from 'react';
import {ToastContainer, ToastContainerRef} from './ToastContainer';
import {ToastType} from "./Toast";

export default {
  title: 'Molecules/ToastContainer',
  component: ToastContainer,
  parameters: {
    // Disable default padding to allow proper positioning
    layout: 'fullscreen',
  },
};

// Basic ToastContainer
export const Basic = () => {
  const toastContainerRef = useRef<ToastContainerRef>(null);
  const [activeToasts, setActiveToasts] = useState<string[]>([]);

  const addToast = (type: ToastType) => {
    if (toastContainerRef.current) {
      const title = type === ToastType.SUCCESS ? 'Success' : 
                    type === ToastType.ERROR ? 'Error' : 'Information';
      
      const message = type === ToastType.SUCCESS ? 'Operation completed successfully!' : 
                      type === ToastType.ERROR ? 'Something went wrong. Please try again.' : 
                      'This is an informational message.';
      
      const id = toastContainerRef.current.addToast({
        type,
        title,
        message,
        duration: 5000,
      });
      
      setActiveToasts(prev => [...prev, id]);
      
      // Remove from active toasts after it's closed
      setTimeout(() => {
        setActiveToasts(prev => prev.filter(toastId => toastId !== id));
      }, 5000);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ marginBottom: '20px' }}>
        <h2>Toast Container Demo</h2>
        <p>Click the buttons below to add toasts to the container.</p>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => { addToast(ToastType.SUCCESS); }}>
            Add Success Toast
          </button>
          <button onClick={() => { addToast(ToastType.ERROR); }}>
            Add Error Toast
          </button>
          <button onClick={() => { addToast(ToastType.INFO); }}>
            Add Info Toast
          </button>
        </div>
        
        {activeToasts.length > 0 && (
          <div style={{ marginTop: '10px' }}>
            <p>Active toasts: {activeToasts.length}</p>
            <button 
              onClick={() => {
                activeToasts.forEach(id => {
                  toastContainerRef.current?.removeToast(id);
                });
                setActiveToasts([]);
              }}
            >
              Clear All Toasts
            </button>
          </div>
        )}
      </div>
      
      {/* Position the ToastContainer at the bottom of the screen */}
      <div style={{ position: 'relative', height: '400px', border: '1px dashed #ccc' }}>
        <p>Application content area</p>
        <ToastContainer ref={toastContainerRef} />
      </div>
    </div>
  );
};

// Multiple Toasts
export const MultipleToasts = () => {
  const toastContainerRef = useRef<ToastContainerRef>(null);
  
  const addMultipleToasts = () => {
    if (toastContainerRef.current) {
      // Add success toast
      toastContainerRef.current.addToast({
        type: ToastType.SUCCESS,
        title: 'Success',
        message: 'Your profile has been updated successfully!',
        duration: 5000,
      });
      
      // Add info toast after a short delay
      setTimeout(() => {
        toastContainerRef.current?.addToast({
          type: ToastType.INFO,
          title: 'New Feature',
          message: 'Check out our new dashboard features!',
          duration: 7000,
        });
      }, 1000);
      
      // Add error toast after another delay
      setTimeout(() => {
        toastContainerRef.current?.addToast({
          type: ToastType.ERROR,
          title: 'Connection Error',
          message: 'Unable to connect to the server. Please check your internet connection.',
          duration: 9000,
        });
      }, 2000);
    }
  };
  
  return (
    <div style={{ padding: '20px' }}>
      <div style={{ marginBottom: '20px' }}>
        <h2>Multiple Toasts Demo</h2>
        <p>Click the button below to add multiple toasts with different durations.</p>
        <button onClick={addMultipleToasts}>
          Show Multiple Toasts
        </button>
      </div>
      
      <div style={{ position: 'relative', height: '400px', border: '1px dashed #ccc' }}>
        <p>Application content area</p>
        <ToastContainer ref={toastContainerRef} />
      </div>
    </div>
  );
};

// Custom Styling
export const CustomStyling = () => {
  const toastContainerRef = useRef<ToastContainerRef>(null);
  
  const showCustomToast = () => {
    if (toastContainerRef.current) {
      toastContainerRef.current.addToast({
        type: ToastType.SUCCESS,
        title: 'Custom Styled Toast',
        message: 'This toast container has custom styling applied to it.',
        duration: 5000,
      });
    }
  };
  
  return (
    <div style={{ padding: '20px' }}>
      <div style={{ marginBottom: '20px' }}>
        <h2>Custom Styled Toast Container</h2>
        <p>This example shows how to apply custom styling to the ToastContainer.</p>
        <button onClick={showCustomToast}>
          Show Custom Toast
        </button>
      </div>
      
      <div style={{ position: 'relative', height: '400px', border: '1px dashed #ccc' }}>
        <p>Application content area</p>
        <ToastContainer 
          ref={toastContainerRef} 
          className="custom-toast-container"
        />
      </div>
      
      {/* Add custom CSS for demonstration */}
      <style>
        {`
          .custom-toast-container {
            /* Custom positioning */
            bottom: 1rem;
            left: 1rem;
            transform: none;
            
            /* Custom styling */
            max-width: 400px;
            gap: 0.5rem;
          }
          
          .custom-toast-container .fs-toast {
            border-left: 4px solid var(--success-color, #4CAF50);
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
          }
        `}
      </style>
    </div>
  );
};
