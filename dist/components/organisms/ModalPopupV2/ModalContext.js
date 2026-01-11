import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useCallback, useState } from 'react';
export var ModalSize;
(function (ModalSize) {
    ModalSize["SMALL"] = "SMALL";
    ModalSize["BIG"] = "BIG";
    ModalSize["FULLSCREEN"] = "FULLSCREEN";
})(ModalSize || (ModalSize = {}));
// Create context with default values
export const ModalContext = createContext({
    isOpen: false,
    title: '',
    size: ModalSize.SMALL,
    content: null,
    openModal: () => { },
    closeModal: () => { },
});
export const ModalProvider = ({ children }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [title, setTitle] = useState('');
    const [size, setSize] = useState(ModalSize.SMALL);
    const [content, setContent] = useState(null);
    // Open modal with given parameters
    const openModal = useCallback((size, title, content) => {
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
    return (_jsx(ModalContext.Provider, { value: {
            isOpen,
            title,
            size,
            content,
            openModal,
            closeModal,
        }, children: children }));
};
