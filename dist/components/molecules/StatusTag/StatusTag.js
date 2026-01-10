import { jsx as _jsx } from "react/jsx-runtime";
import styles from './StatusTag.module.css';
import { Label } from "../../atoms/Label";
import { ParagraphSize } from "../../atoms/Label/Label";
export var StatusTagType;
(function (StatusTagType) {
    StatusTagType["GREEN"] = "GREEN";
    StatusTagType["BLACK"] = "BLACK";
    StatusTagType["ORANGE"] = "ORANGE";
    StatusTagType["BLUE"] = "BLUE";
    StatusTagType["GRAY"] = "GRAY";
    StatusTagType["RED"] = "RED";
})(StatusTagType || (StatusTagType = {}));
/**
 * StatusTag component for displaying status with different colors
 */
export const StatusTag = ({ text, type = StatusTagType.GRAY, className = '' }) => {
    const containerClasses = [
        styles.statusTag,
        styles[type.toLowerCase()],
        className
    ].filter(Boolean).join(' ');
    // Determine label class based on type
    const labelClass = type === StatusTagType.GRAY ? styles.grayText : styles.whiteText;
    return (_jsx("div", { className: containerClasses, children: _jsx(Label, { text: text, className: `${styles.label} ${labelClass}`, paragraphSize: ParagraphSize.SIZE_12, bold: true }) }));
};
export default StatusTag;
