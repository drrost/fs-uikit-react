import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import ModalPopup, { ModalSizeV1 } from '../ModalPopup/ModalPopup';
import './DeleteConfirmationPopup.module.css';
import { Button } from "../../atoms/Button";
import { ButtonVariant } from "../../atoms/Button/Button";
/**
 * DeleteConfirmationPopup component for displaying confirmation dialogs for
 * delete operations with a destructive left button for confirming the
 * delete action
 */
export const DeleteConfirmationPopup = ({ name, onClose, confirmButtonText = 'Видалити', onConfirmButtonClick, cancelButtonText = 'Відмінити', onCancelButtonClick, className = '', ...props }) => {
    // Custom footer with a destructive left button
    const customFooter = (_jsxs("div", { className: "fs-delete-confirmation-popup__footer", children: [confirmButtonText && (_jsx(Button, { variant: ButtonVariant.DESTRUCTIVE, onClick: onConfirmButtonClick, title: confirmButtonText })), cancelButtonText && (_jsx(Button, { variant: ButtonVariant.SECONDARY, onClick: onCancelButtonClick || onClose, title: cancelButtonText }))] }));
    return (_jsxs(ModalPopup, { title: 'Видалити ' + name + '?', onClose: onClose, size: ModalSizeV1.SMALL, className: `fs-delete-confirmation-popup ${className}`, ...props, children: [_jsx("div", { className: "fs-delete-confirmation-popup__content", children: 'Ви впевнені, що хочете видалити ' + name + '?' }), customFooter] }));
};
export default DeleteConfirmationPopup;
