import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect } from 'react';
import './ModalPopup.module.css';
import { Label } from "../../atoms/Label";
import { HeadingSize, LabelType } from "../../atoms/Label/Label";
import CloseIcon from "../../../assets/icons/CloseIcon";
import { Button } from "../../atoms/Button";
import { ButtonVariant } from "../../atoms/Button/Button";
export var ModalSizeV1;
(function (ModalSizeV1) {
    ModalSizeV1["SMALL"] = "SMALL";
    ModalSizeV1["BIG"] = "BIG";
    ModalSizeV1["FULLSCREEN"] = "FULLSCREEN";
})(ModalSizeV1 || (ModalSizeV1 = {}));
/**
 * ModalPopup component for displaying modal dialogs with header, content, and footer
 */
export const ModalPopup = ({ title, children, onClose, size = ModalSizeV1.SMALL, primaryButtonText, onPrimaryButtonClick, primaryButtonDisabled = false, secondaryButtonText, onSecondaryButtonClick, className = '', ...props }) => {
    const baseClass = 'fs-modal-popup';
    const sizeClass = `${baseClass}--${size.toLowerCase()}`;
    const modalClasses = [
        baseClass,
        sizeClass,
        className
    ].filter(Boolean).join(' ');
    // Close modal when clicking on the backdrop
    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };
    // Close modal when pressing Escape key
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        // Add event listener
        document.addEventListener('keydown', handleKeyDown);
        // Clean up
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [onClose]);
    return (_jsx("div", { className: `${baseClass}__backdrop`, onClick: handleBackdropClick, children: _jsxs("div", { className: modalClasses, ...props, children: [_jsxs("div", { className: `${baseClass}__header`, children: [_jsx(Label, { text: title, type: LabelType.HEADING, headingSize: HeadingSize.M, className: `${baseClass}__title` }), _jsx("div", { className: `${baseClass}__close-icon`, onClick: onClose, children: _jsx(CloseIcon, {}) })] }), _jsx("div", { className: `${baseClass}__content`, children: children }), (primaryButtonText || secondaryButtonText) && (_jsxs("div", { className: `${baseClass}__footer`, children: [primaryButtonText && (_jsx(Button, { variant: ButtonVariant.PRIMARY, onClick: onPrimaryButtonClick, disabled: primaryButtonDisabled, title: primaryButtonText })), secondaryButtonText && (_jsx(Button, { variant: ButtonVariant.SECONDARY, onClick: onSecondaryButtonClick, title: secondaryButtonText }))] }))] }) }));
};
export default ModalPopup;
