import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useRef } from 'react';
import classes from './ModalPopupV2.module.css';
import { ModalSize } from './ModalContext';
import { useKeyboardShortcut } from "../../../utils/keyboardHooks";
import { Label } from "../../atoms/Label";
import { HeadingSize, LabelType } from "../../atoms/Label/Label";
import CloseIcon from "../../../assets/icons/CloseIcon";
/**
 * ModalPopupV2 component for displaying modal dialogs with header and content
 */
export const ModalPopupV2 = ({ title, content, onClose, size = ModalSize.SMALL, className = '', }) => {
    const modalRef = useRef(null);
    // Get the size class based on the size prop
    const sizeClass = classes[size.toLowerCase()];
    // Close modal when clicking on the backdrop
    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };
    // Close modal when pressing Escape key
    useKeyboardShortcut('Escape', [], onClose);
    return (_jsx("div", { className: classes.backdrop, onClick: handleBackdropClick, children: _jsxs("div", { ref: modalRef, className: `${classes.modal} ${sizeClass} ${className}`, tabIndex: -1, children: [_jsxs("div", { className: classes.header, children: [_jsx(Label, { text: title, type: LabelType.HEADING, headingSize: HeadingSize.M, className: classes.title }), _jsx("div", { className: classes.closeIcon, onClick: onClose, children: _jsx(CloseIcon, {}) })] }), _jsx("div", { className: classes.content, children: content })] }) }));
};
export default ModalPopupV2;
