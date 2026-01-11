import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect } from 'react';
import styles from './ModalPopup.module.css';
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
    const sizeClass = size === ModalSizeV1.SMALL
        ? styles.small
        : size === ModalSizeV1.BIG
            ? styles.big
            : styles.fullscreen;
    const modalClasses = [
        styles.modal,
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
    return (_jsx("div", { className: styles.backdrop, onClick: handleBackdropClick, children: _jsxs("div", { className: modalClasses, ...props, children: [_jsxs("div", { className: styles.header, children: [_jsx(Label, { text: title, type: LabelType.HEADING, headingSize: HeadingSize.M, className: styles.title }), _jsx("div", { className: styles.closeIcon, onClick: onClose, children: _jsx(CloseIcon, {}) })] }), _jsx("div", { className: styles.content, children: children }), (primaryButtonText || secondaryButtonText) && (_jsxs("div", { className: styles.footer, children: [primaryButtonText && (_jsx(Button, { variant: ButtonVariant.PRIMARY, onClick: onPrimaryButtonClick, disabled: primaryButtonDisabled, title: primaryButtonText })), secondaryButtonText && (_jsx(Button, { variant: ButtonVariant.SECONDARY, onClick: onSecondaryButtonClick, title: secondaryButtonText }))] }))] }) }));
};
export default ModalPopup;
