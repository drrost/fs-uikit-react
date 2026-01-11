import React, {createContext, ReactNode, useCallback, useState} from 'react';

export enum ModalSize {
  SMALL = 'SMALL',
  BIG = 'BIG',
  FULLSCREEN = 'FULLSCREEN'
}

export interface ModalContextType {
  isOpen: boolean;
  title: string;
  size: ModalSize;
  content: ReactNode | null;
  openModal: (size: ModalSize, title: string, content: ReactNode) => void;
  closeModal: () => void;
}

// Create context with default values
export const ModalContext = createContext<ModalContextType>({
  isOpen: false,
  title: '',
  size: ModalSize.SMALL,
  content: null,
  openModal: () => {},
  closeModal: () => {},
});

interface ModalProviderProps {
  children: ReactNode;
}

export const ModalProvider: React.FC<ModalProviderProps> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [size, setSize] = useState<ModalSize>(ModalSize.SMALL);
  const [content, setContent] = useState<ReactNode | null>(null);

  // Open modal with given parameters
  const openModal = useCallback((size: ModalSize, title: string, content: ReactNode) => {
    setSize(size);
    setTitle(title);
    setContent(content);
    setIsOpen(true);
  }, []);

  // Close modal
  const closeModal = useCallback(() => {
    setIsOpen(false);
    // Clear content after animation would complete
    setTimeout(() => {
      setContent(null);
      setTitle('');
    }, 300);
  }, []);

  return (
    <ModalContext.Provider
      value={{
        isOpen,
        title,
        size,
        content,
        openModal,
        closeModal,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
};
