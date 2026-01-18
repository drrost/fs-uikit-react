# ModalPopupV2 - Centralized Modal Management System

## Overview

ModalPopupV2 is a centralized system for managing modal dialogs in React applications. It allows opening modals from any component without prop drilling, using React Context API.

## Features

- **Centralized Management**: Open modals from anywhere in the application
- **Type Safety**: Fully typed with TypeScript
- **Accessibility**: Keyboard navigation, focus management
- **Flexible Content**: Any React component can be used as modal content
- **Multiple Sizes**: Support for small, big, and fullscreen modals

## Components

### ModalProvider

Provides the modal context to the application. Should be placed at the root level of your application.

```tsx
import { ModalProvider } from '@/components/organisms/ModalPopupV2';

function App() {
  return (
    <ModalProvider>
      {/* Your application content */}
    </ModalProvider>
  );
}
```

### ModalContainer

Renders the active modal. Should be placed at the root level of your application, inside the ModalProvider.

```tsx
import { ModalProvider, ModalContainer } from '@/components/organisms/ModalPopupV2';

function App() {
  return (
    <ModalProvider>
      {/* Your application content */}
      <ModalContainer />
    </ModalProvider>
  );
}
```

### useModal Hook

Hook for accessing modal functionality from any component.

```tsx
import { useModal, ModalSize } from '@/components/organisms/ModalPopupV2';

function MyComponent() {
  const { openModal, closeModal } = useModal();

  const handleOpenModal = () => {
    openModal(
      ModalSize.SMALL,
      'Modal Title',
      <div>Modal content goes here</div>
    );
  };

  return (
    <button onClick={handleOpenModal}>
      Open Modal
    </button>
  );
}
```

## API

### useModal

Returns an object with the following properties:

- `isOpen`: Boolean indicating if a modal is currently open
- `title`: Current modal title
- `size`: Current modal size
- `content`: Current modal content
- `openModal(size, title, content)`: Function to open a modal
- `closeModal()`: Function to close the current modal

### ModalSize

Enum with the following values:

- `ModalSize.SMALL`: Small modal (490px width)
- `ModalSize.BIG`: Big modal (1006px width)
- `ModalSize.FULLSCREEN`: Fullscreen modal (90vw width, 90vh height)

## Example

See `Example.tsx` for a complete example of how to use the ModalPopupV2 system.
