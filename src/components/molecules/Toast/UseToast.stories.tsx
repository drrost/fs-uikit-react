import {useState} from 'react';
import {ToastContainerProvider, useToast} from './ToastContainer';
import {ToastType} from "./Toast";

export default {
  title: 'Molecules/UseToast',
  parameters: {
    // Disable default padding to allow proper positioning
    layout: 'fullscreen',
  },
};

// Component that uses the useToast hook
const ToastDemo = () => {
  const { 
    showSuccessToast, 
    showErrorToast, 
    showInfoToast,
    showToast,
    hideToast
  } = useToast();
  
  const [lastToastId, setLastToastId] = useState<string | null>(null);
  
  const handleShowSuccess = () => {
    const id = showSuccessToast(
      'Success', 
      'Operation completed successfully!'
    );
    setLastToastId(id);
  };
  
  const handleShowError = () => {
    const id = showErrorToast(
      'Error', 
      'Something went wrong. Please try again.'
    );
    setLastToastId(id);
  };
  
  const handleShowInfo = () => {
    const id = showInfoToast(
      'Information', 
      'This is an informational message.'
    );
    setLastToastId(id);
  };
  
  const handleShowCustom = () => {
    const id = showToast({
      type: ToastType.SUCCESS,
      title: 'Custom Toast',
      message: 'This is a custom toast with a longer duration.',
      duration: 10000,
    });
    setLastToastId(id);
  };
  
  const handleHideToast = () => {
    if (lastToastId) {
      hideToast(lastToastId);
      setLastToastId(null);
    }
  };
  
  return (
    <div style={{ padding: '20px' }}>
      <h2>useToast Hook Demo</h2>
      <p>This demonstrates how to use the useToast hook in your components.</p>
      
      <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
        <button onClick={handleShowSuccess}>
          Show Success Toast
        </button>
        <button onClick={handleShowError}>
          Show Error Toast
        </button>
        <button onClick={handleShowInfo}>
          Show Info Toast
        </button>
      </div>
      
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <button onClick={handleShowCustom}>
          Show Custom Toast (10s)
        </button>
        <button 
          onClick={handleHideToast} 
          disabled={!lastToastId}
        >
          Hide Last Toast
        </button>
      </div>
      
      {lastToastId && (
        <p>Last toast ID: {lastToastId}</p>
      )}
      
      <div style={{ 
        position: 'relative', 
        height: '400px', 
        border: '1px dashed #ccc',
        marginTop: '20px'
      }}>
        <p>Application content area</p>
      </div>
    </div>
  );
};

// Basic usage of the useToast hook
export const Basic = () => {
  return (
    <ToastContainerProvider>
      <ToastDemo />
    </ToastContainerProvider>
  );
};

// Real-world example with a form
export const FormExample = () => {
  const FormWithToasts = () => {
    const { showSuccessToast, showErrorToast, showInfoToast } = useToast();
    const [formData, setFormData] = useState({
      name: '',
      email: '',
      message: ''
    });
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    };
    
    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      
      // Validate form
      if (!formData.name || !formData.email || !formData.message) {
        showErrorToast(
          'Validation Error', 
          'Please fill in all required fields.'
        );
        return;
      }
      
      // Check email format
      if (!/\S+@\S+\.\S+/.test(formData.email)) {
        showErrorToast(
          'Invalid Email', 
          'Please enter a valid email address.'
        );
        return;
      }
      
      // Show success toast
      showSuccessToast(
        'Form Submitted', 
        'Your message has been sent successfully!'
      );
      
      // Show info toast after a delay
      setTimeout(() => {
        showInfoToast(
          'What\'s Next?', 
          'We\'ll respond to your message within 24 hours.'
        );
      }, 2000);
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        message: ''
      });
    };
    
    return (
      <div style={{ padding: '20px' }}>
        <h2>Contact Form Example</h2>
        <p>Fill out the form below to see toast notifications in action.</p>
        
        <form 
          onSubmit={handleSubmit}
          style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '15px',
            maxWidth: '500px',
            marginTop: '20px'
          }}
        >
          <div>
            <label style={{ display: 'block', marginBottom: '5px' }}>
              Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              style={{ 
                width: '100%', 
                padding: '8px',
                borderRadius: '4px',
                border: '1px solid #ccc'
              }}
            />
          </div>
          
          <div>
            <label style={{ display: 'block', marginBottom: '5px' }}>
              Email *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              style={{ 
                width: '100%', 
                padding: '8px',
                borderRadius: '4px',
                border: '1px solid #ccc'
              }}
            />
          </div>
          
          <div>
            <label style={{ display: 'block', marginBottom: '5px' }}>
              Message *
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={5}
              style={{ 
                width: '100%', 
                padding: '8px',
                borderRadius: '4px',
                border: '1px solid #ccc',
                resize: 'vertical'
              }}
            />
          </div>
          
          <button
            type="submit"
            style={{ 
              padding: '10px 15px',
              backgroundColor: '#0066CC',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              alignSelf: 'flex-start',
              marginTop: '10px'
            }}
          >
            Submit
          </button>
        </form>
      </div>
    );
  };
  
  return (
    <ToastContainerProvider>
      <FormWithToasts />
    </ToastContainerProvider>
  );
};
