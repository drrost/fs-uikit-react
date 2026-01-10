# Toast Component

A Toast component for displaying notifications with different types: SUCCESS, ERROR, and INFO.

## Features

- Three types of toasts: SUCCESS, ERROR, and INFO
- Fixed width of 360px and minimum height of 104px (expandable with text)
- Color bar on the left side with system color based on type
- Icon based on type with system color
- Text block with title and message
- Close button in the top right corner
- Auto-disappear after 5 seconds (configurable)
- Smooth animations for appearance and disappearance
- Container for managing multiple toasts
- Hook for easy usage throughout the application

## Usage

### Basic Usage

```tsx
import { Toast, ToastType } from '../components/molecules/Toast';

const MyComponent = () => {
  return (
    <Toast
      type={ToastType.SUCCESS}
      title="Success"
      message="Operation completed successfully!"
    />
  );
};
```

### Using the ToastContainer and useToast Hook

First, wrap your application with the ToastContainerProvider:

```tsx
import { ToastContainerProvider } from '../components/molecules/Toast';

const App = () => {
  return (
    <ToastContainerProvider>
      <YourApp />
    </ToastContainerProvider>
  );
};
```

Then, use the useToast hook in any component:

```tsx
import { useToast } from '../components/molecules/Toast';

const MyComponent = () => {
  const { showSuccessToast, showErrorToast, showInfoToast } = useToast();

  const handleSuccess = () => {
    showSuccessToast('Success', 'Operation completed successfully!');
  };

  const handleError = () => {
    showErrorToast('Error', 'Something went wrong!');
  };

  const handleInfo = () => {
    showInfoToast('Info', 'This is an informational message.');
  };

  return (
    <div>
      <button onClick={handleSuccess}>Show Success Toast</button>
      <button onClick={handleError}>Show Error Toast</button>
      <button onClick={handleInfo}>Show Info Toast</button>
    </div>
  );
};
```

### Custom Duration

You can customize the duration (in milliseconds) after which the toast will automatically disappear:

```tsx
showSuccessToast('Success', 'This toast will disappear after 10 seconds', 10000);
```

## Props

### Toast Component Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| type | ToastType | ToastType.INFO | The type of toast (SUCCESS, ERROR, INFO) |
| title | string | - | The title of the toast |
| message | string | - | The message of the toast |
| visible | boolean | true | Whether the toast is visible |
| onClose | () => void | - | Callback when toast is closed |
| duration | number | 5000 | Auto-close duration in milliseconds |
| className | string | '' | Optional additional className |

### ToastContainer Component Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| className | string | '' | Optional additional className |

## Styling

The Toast component uses CSS variables for theming. You can override these variables in your application's CSS:

```css
:root {
  --success-color: #4CAF50;
  --error-color: #F44336;
  --info-color: #2196F3;
  --default-stroke: #757575;
}
```
