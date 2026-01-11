import { ModalPopupProps } from '../ModalPopup/ModalPopup';
import './DeleteConfirmationPopup.module.css';
export type DeleteConfirmationPopupProps = Omit<ModalPopupProps, 'primaryButtonText' | 'secondaryButtonText' | 'onPrimaryButtonClick' | 'onSecondaryButtonClick' | 'children' | 'title'> & {
    name: string;
    /**
     * Confirm button text
     */
    confirmButtonText?: string;
    /**
     * Confirm button click handler
     */
    onConfirmButtonClick?: () => void;
    /**
     * Whether the confirm button is disabled
     * @default false
     */
    confirmButtonDisabled?: boolean;
    /**
     * Cancel button text
     */
    cancelButtonText?: string;
    /**
     * Cancel button click handler
     */
    onCancelButtonClick?: () => void;
};
/**
 * DeleteConfirmationPopup component for displaying confirmation dialogs for
 * delete operations with a destructive left button for confirming the
 * delete action
 */
export declare const DeleteConfirmationPopup: ({ name, onClose, confirmButtonText, onConfirmButtonClick, cancelButtonText, onCancelButtonClick, className, ...props }: DeleteConfirmationPopupProps) => import("react/jsx-runtime").JSX.Element;
export default DeleteConfirmationPopup;
