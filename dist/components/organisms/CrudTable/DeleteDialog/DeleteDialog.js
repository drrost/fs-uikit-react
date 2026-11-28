import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Button } from '../../../atoms/Button';
import { ButtonVariant } from '../../../atoms/Button/Button';
import { Label } from '../../../atoms/Label';
import { ModalPopup } from '../../ModalPopup/ModalPopup';
import styles from './DeleteDialog.module.css';
export function DeleteDialog({ title, message, onConfirm, onClose, }) {
    return (_jsxs(ModalPopup, { title: title, onClose: onClose, children: [_jsx(Label, { className: styles.message, text: message }), _jsxs("div", { className: styles.actions, children: [_jsx(Button, { variant: ButtonVariant.DESTRUCTIVE, title: "\u0412\u0438\u0434\u0430\u043B\u0438\u0442\u0438", onClick: onConfirm }), _jsx(Button, { variant: ButtonVariant.SECONDARY, title: "\u0421\u043A\u0430\u0441\u0443\u0432\u0430\u0442\u0438", onClick: onClose })] })] }));
}
