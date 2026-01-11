import { useContext } from 'react';
import { ModalContext } from './ModalContext';
/**
 * Hook for accessing modal functionality from anywhere in the application
 * @returns Modal context with methods to open and close modals
 */
export const useModal = () => {
    const context = useContext(ModalContext);
    if (context === undefined) {
        throw new Error('useModal must be used within a ModalProvider');
    }
    return context;
};
export default useModal;
