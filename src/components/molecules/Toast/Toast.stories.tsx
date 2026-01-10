import {useEffect, useState} from 'react';
import {Toast, ToastProps, ToastType} from './Toast';

export default {
  title: 'Molecules/Toast',
  component: Toast,
  argTypes: {
    type: {
      control: { 
        type: 'select', 
        options: [
          ToastType.SUCCESS,
          ToastType.ERROR,
          ToastType.INFO
        ] 
      },
      defaultValue: ToastType.INFO,
    },
    title: {
      control: 'text',
      defaultValue: 'Toast Title',
    },
    message: {
      control: 'text',
      defaultValue: 'This is a toast message.',
    },
    visible: {
      control: 'boolean',
      defaultValue: true,
    },
    duration: {
      control: 'number',
      defaultValue: 5000,
    },
  },
  // Prevent the toast from being positioned at the bottom of the screen in Storybook
  decorators: [
    (Story) => (
      <div style={{ 
        position: 'relative', 
        height: '200px', 
        padding: '20px',
        overflow: 'visible'
      }}>
        <div style={{ 
          position: 'static', 
          transform: 'none',
          left: 'auto',
          bottom: 'auto'
        }}>
          <Story />
        </div>
      </div>
    ),
  ],
};

// Template for creating stories
const Template = (args: ToastProps) => <Toast {...args} />;

// Success toast
export const Success = Template.bind({});
Success.args = {
  type: ToastType.SUCCESS,
  title: 'Success',
  message: 'Operation completed successfully!',
};

// Error toast
export const Error = Template.bind({});
Error.args = {
  type: ToastType.ERROR,
  title: 'Error',
  message: 'Something went wrong. Please try again.',
};

// Info toast
export const Info = Template.bind({});
Info.args = {
  type: ToastType.INFO,
  title: 'Information',
  message: 'This is an informational message.',
};

// Toast with long message
export const LongMessage = Template.bind({});
LongMessage.args = {
  type: ToastType.INFO,
  title: 'Long Message',
  message: 'This is a toast with a very long message that should cause the toast to expand in height. The toast should adapt to the content while maintaining its width of 360px. This demonstrates how the component handles larger amounts of text.',
};

// Toast with custom duration
export const CustomDuration = () => {
  const [visible, setVisible] = useState(true);
  const [countdown, setCountdown] = useState(10);

  // Reset the toast and countdown
  const resetToast = () => {
    setVisible(true);
    setCountdown(10);
  };

  // Update countdown every second
  useEffect(() => {
    if (visible && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => { clearTimeout(timer); };
    }
  }, [visible, countdown]);

  return (
    <div>
      <div style={{ marginBottom: '20px' }}>
        <button onClick={resetToast} disabled={visible}>
          Show Toast Again
        </button>
        {visible && <p>Toast will close in {countdown} seconds</p>}
      </div>

      {visible && (
        <Toast
          type={ToastType.SUCCESS}
          title="Custom Duration"
          message="This toast will automatically close after 10 seconds."
          duration={10000}
          onClose={() => { setVisible(false); }}
        />
      )}
    </div>
  );
};

// Interactive toast controls
export const Interactive = () => {
  const [visible, setVisible] = useState(false);
  const [toastType, setToastType] = useState<ToastType>(ToastType.SUCCESS);

  const showToast = (type: ToastType) => {
    setToastType(type);
    setVisible(true);
  };

  const getTitle = () => {
    switch (toastType) {
      case ToastType.SUCCESS: return 'Success';
      case ToastType.ERROR: return 'Error';
      case ToastType.INFO: return 'Information';
    }
  };

  const getMessage = () => {
    switch (toastType) {
      case ToastType.SUCCESS: return 'Operation completed successfully!';
      case ToastType.ERROR: return 'Something went wrong. Please try again.';
      case ToastType.INFO: return 'This is an informational message.';
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <button onClick={() => { showToast(ToastType.SUCCESS); }}>
          Show Success Toast
        </button>
        <button onClick={() => { showToast(ToastType.ERROR); }}>
          Show Error Toast
        </button>
        <button onClick={() => { showToast(ToastType.INFO); }}>
          Show Info Toast
        </button>
      </div>

      {visible && (
        <Toast
          type={toastType}
          title={getTitle()}
          message={getMessage()}
          onClose={() => { setVisible(false); }}
        />
      )}
    </div>
  );
};
