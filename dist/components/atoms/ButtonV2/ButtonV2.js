import { jsx as _jsx } from "react/jsx-runtime";
import styles from './ButtonV2.module.css';
export const ButtonV2 = ({ variant = 'primary', className = '', children, ...rest }) => {
    const cls = [styles['fs-btn'], styles[`fs-btn--${variant}`], className].filter(Boolean).join(' ');
    return (_jsx("button", { className: cls, ...rest, children: children }));
};
