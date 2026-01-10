import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import styles from './Toast.module.css';
import SuccessIcon from '../../../assets/icons/SuccessIcon';
import ErrorIcon from '../../../assets/icons/ErrorIcon';
import InfoIcon from '../../../assets/icons/InfoIcon';
import CloseIcon from '../../../assets/icons/CloseIcon';
import { Label } from "../../atoms/Label";
import { ParagraphSize } from "../../atoms/Label/Label";
export var ToastType;
(function (ToastType) {
    ToastType["SUCCESS"] = "SUCCESS";
    ToastType["ERROR"] = "ERROR";
    ToastType["INFO"] = "INFO";
})(ToastType || (ToastType = {}));
/**
 * Toast component for displaying notifications
 */
export const Toast = ({ type = ToastType.INFO, title, message, visible = true, onClose, duration = 5000, className = '', }) => {
    const [isVisible, setIsVisible] = useState(visible);
    const [isClosing, setIsClosing] = useState(false);
    useEffect(() => {
        setIsVisible(visible);
    }, [visible]);
    useEffect(() => {
        if (isVisible && duration > 0) {
            const timer = setTimeout(() => {
                handleClose();
            }, duration);
            return () => { clearTimeout(timer); };
        }
    }, [isVisible, duration]);
    const handleClose = () => {
        setIsClosing(true);
        setTimeout(() => {
            setIsVisible(false);
            if (onClose) {
                onClose();
            }
        }, 300); // Match animation duration
    };
    if (!isVisible) {
        return null;
    }
    const typeClass = styles[type.toLowerCase()];
    const closingClass = isClosing ? styles.closing : '';
    const toastClasses = [
        styles.toast,
        typeClass,
        closingClass,
        className
    ].filter(Boolean).join(' ');
    const getIcon = () => {
        switch (type) {
            case ToastType.SUCCESS:
                return _jsx(SuccessIcon, { width: 24, height: 24 });
            case ToastType.ERROR:
                return _jsx(ErrorIcon, { width: 24, height: 24 });
            case ToastType.INFO:
            default:
                return _jsx(InfoIcon, { width: 24, height: 24 });
        }
    };
    return (_jsxs("div", { className: toastClasses, children: [_jsx("div", { className: styles.colorBar }), _jsx("div", { className: styles.icon, children: getIcon() }), _jsxs("div", { className: styles.content, children: [_jsx(Label, { text: title, paragraphSize: ParagraphSize.SIZE_16, bold: true }), _jsx(Label, { text: message, className: styles.message })] }), _jsx("button", { className: styles.close, onClick: handleClose, children: _jsx(CloseIcon, { width: 16, height: 16 }) })] }));
};
export default Toast;
