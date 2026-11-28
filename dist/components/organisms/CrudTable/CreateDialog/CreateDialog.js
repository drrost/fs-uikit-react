import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Button } from '../../../atoms/Button';
import { ButtonVariant } from '../../../atoms/Button/Button';
import { ModalPopup } from '../../ModalPopup/ModalPopup';
import styles from './CreateDialog.module.css';
export function CreateDialog({ title, children, onConfirm, onClose, confirmDisabled = false, confirmLoading = false, }) {
    return (_jsxs(ModalPopup, { title: title, onClose: onClose, children: [children, _jsxs("div", { className: styles.actions, children: [_jsx(Button, { title: "\u0421\u0442\u0432\u043E\u0440\u0438\u0442\u0438", onClick: onConfirm, disabled: confirmDisabled, loading: confirmLoading }), _jsx(Button, { variant: ButtonVariant.SECONDARY, title: "\u0421\u043A\u0430\u0441\u0443\u0432\u0430\u0442\u0438", onClick: onClose })] })] }));
}
