import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import styles from './FormItem.module.css';
import { Label } from "../../atoms/Label";
import { ParagraphSize } from "../../atoms/Label/Label";
import { Input } from "../../atoms/Input";
import { InputType } from "../../atoms/Input/Input";
/**
 * FormItem component combining Label and Input for form fields
 */
export const FormItem = ({ label, value, placeholder, type = InputType.TEXT, disabled = false, required = false, error = false, errorMessage, onChange, className = '', options = [], typeSettings = {}, onGeneratePassword }) => {
    const containerClasses = [
        styles.formItem,
        disabled ? styles.disabled : '',
        error ? styles.error : '',
        className
    ].filter(Boolean).join(' ');
    return (_jsxs("div", { className: containerClasses, children: [_jsxs("div", { className: styles.label, children: [_jsx(Label, { text: label, paragraphSize: ParagraphSize.SIZE_12 }), required &&
                        _jsx(Label, { text: '*', className: styles.required, paragraphSize: ParagraphSize.SIZE_12 })] }), _jsx(Input, { value: value, placeholder: placeholder, type: type, disabled: disabled, required: required, error: error, errorMessage: errorMessage, onChange: onChange, options: options, typeSettings: typeSettings, onGeneratePassword: onGeneratePassword })] }));
};
export default FormItem;
