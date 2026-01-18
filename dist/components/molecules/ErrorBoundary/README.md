# ErrorBoundary Component

The ErrorBoundary component is a React error boundary that catches JavaScript errors anywhere in its child component tree and displays a fallback UI instead of crashing the whole application.

## Features

- Catches runtime errors in child components
- Displays a user-friendly error message
- Provides options to retry or navigate to the home page
- Shows technical error details in development mode
- Supports custom fallback UI
- Supports error reporting callbacks

## Usage

### Basic Usage

Wrap any component that might throw an error with the ErrorBoundary:

```tsx
import { ErrorBoundary } from '@/components/molecules/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <YourComponent />
    </ErrorBoundary>
  );
}
```

### With Custom Fallback UI

You can provide a custom fallback UI to be displayed when an error occurs:

```tsx
import { ErrorBoundary } from '@/components/molecules/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary
      fallback={<div>Something went wrong. Please try again later.</div>}
    >
      <YourComponent />
    </ErrorBoundary>
  );
}
```

### With Error Reporting

You can provide a callback to be called when an error is caught:

```tsx
import { ErrorBoundary } from '@/components/molecules/ErrorBoundary';

function App() {
  const handleError = (error, errorInfo) => {
    // Send error to your error reporting service
    console.error('Error caught by ErrorBoundary:', error, errorInfo);
  };

  return (
    <ErrorBoundary onError={handleError}>
      <YourComponent />
    </ErrorBoundary>
  );
}
```

## Strategic Placement

Place ErrorBoundary components strategically in your application:

1. **Root Level**: Catch all errors in the application
2. **Route Level**: Catch errors in specific routes
3. **Feature Level**: Catch errors in specific features
4. **Component Level**: Catch errors in specific components

Example of strategic placement:

```tsx
function App() {
  return (
    <ErrorBoundary>
      <Router>
        <Routes>
          <Route 
            path="/admin" 
            element={
              <ErrorBoundary>
                <AdminDashboard />
              </ErrorBoundary>
            } 
          />
          <Route 
            path="/user" 
            element={
              <ErrorBoundary>
                <UserDashboard />
              </ErrorBoundary>
            } 
          />
        </Routes>
      </Router>
    </ErrorBoundary>
  );
}
```

## Props

| Prop | Type | Description |
|------|------|-------------|
| children | ReactNode | The child components to render |
| fallback | ReactNode | Optional fallback component to render when an error occurs |
| onError | (error: Error, errorInfo: ErrorInfo) => void | Optional callback for when an error is caught |

## Notes

- Error boundaries only catch errors in the components below them in the tree
- Error boundaries do not catch errors in event handlers, asynchronous code, or server-side rendering
- Error boundaries do not catch errors thrown in the error boundary itself
