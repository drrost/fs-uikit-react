import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import styles from './ModalPopup.module.css';
import { Label } from "../../atoms/Label";
import { HeadingSize, LabelType } from "../../atoms/Label/Label";
import CloseIcon from "../../../assets/icons/CloseIcon";
import FullscreenIcon from "../../../assets/icons/FullscreenIcon";
import RestoreIcon from "../../../assets/icons/RestoreIcon";
import { Button } from "../../atoms/Button";
import { ButtonVariant } from "../../atoms/Button/Button";
export var ModalSizeV1;
(function (ModalSizeV1) {
    ModalSizeV1["SMALL"] = "SMALL";
    ModalSizeV1["BIG"] = "BIG";
    ModalSizeV1["FULLSCREEN"] = "FULLSCREEN";
})(ModalSizeV1 || (ModalSizeV1 = {}));
/**
 * Modal dialog with header, content, footer and optional fullscreen toggle.
 */
export const ModalPopup = ({ title, children, onClose, size = ModalSizeV1.SMALL, expandable = false, expandLabel = 'Expand to fullscreen', restoreLabel = 'Restore size', primaryButtonText, onPrimaryButtonClick, primaryButtonDisabled = false, submitOnEnter = true, secondaryButtonText, onSecondaryButtonClick, className = '', ...props }) => {
    const [expanded, setExpanded] = useState(false);
    const canExpand = expandable && size !== ModalSizeV1.FULLSCREEN;
    const isExpanded = canExpand && expanded;
    const toggleLabel = isExpanded ? restoreLabel : expandLabel;
    const sizeClass = size === ModalSizeV1.SMALL
        ? styles.small
        : size === ModalSizeV1.BIG
            ? styles.big
            : styles.fullscreen;
    const modalClasses = [
        styles.modal,
        isExpanded ? styles.expanded : sizeClass,
        className
    ].filter(Boolean).join(' ');
    // Close modal when clicking on the backdrop
    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };
    const handleSubmitKeyDown = (event) => {
        if (event.key !== 'Enter' || !submitOnEnter ||
            primaryButtonDisabled || !primaryButtonText ||
            !onPrimaryButtonClick || event.defaultPrevented ||
            event.repeat || event.nativeEvent.isComposing ||
            event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
            return;
        }
        const target = event.target;
        if (!(target instanceof HTMLElement) || target.isContentEditable ||
            target.closest('textarea, select, button, a[href], [role="combobox"]')) {
            return;
        }
        event.preventDefault();
        onPrimaryButtonClick();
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
    return (_jsx("div", { className: styles.backdrop, onClick: handleBackdropClick, children: _jsxs("div", { className: modalClasses, ...props, onKeyDown: handleSubmitKeyDown, children: [_jsxs("div", { className: styles.header, children: [_jsx(Label, { text: title, type: LabelType.HEADING, headingSize: HeadingSize.M, className: styles.title }), canExpand && (_jsx("button", { type: "button", className: styles.resizeButton, "aria-label": toggleLabel, "aria-pressed": isExpanded, title: toggleLabel, onClick: event => {
                                setExpanded(value => !value);
                                event.currentTarget.blur();
                            }, children: isExpanded
                                ? _jsx(RestoreIcon, { width: 18, height: 18 })
                                : _jsx(FullscreenIcon, { width: 18, height: 18 }) })), _jsx("div", { className: styles.closeIcon, onClick: onClose, children: _jsx(CloseIcon, {}) })] }), _jsx("div", { className: styles.content, children: children }), (primaryButtonText || secondaryButtonText) && (_jsxs("div", { className: styles.footer, children: [primaryButtonText && (_jsx(Button, { variant: ButtonVariant.PRIMARY, onClick: onPrimaryButtonClick, disabled: primaryButtonDisabled, title: primaryButtonText })), secondaryButtonText && (_jsx(Button, { variant: ButtonVariant.SECONDARY, onClick: onSecondaryButtonClick, title: secondaryButtonText }))] }))] }) }));
};
export default ModalPopup;
