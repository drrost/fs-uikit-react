import { jsx as _jsx } from "react/jsx-runtime";
import styles from './Label.module.css';
export var TextAlign;
(function (TextAlign) {
    TextAlign["LEFT"] = "LEFT";
    TextAlign["CENTER"] = "CENTER";
    TextAlign["RIGHT"] = "RIGHT";
})(TextAlign || (TextAlign = {}));
export var LabelType;
(function (LabelType) {
    LabelType["HEADING"] = "HEADING";
    LabelType["PARAGRAPH"] = "PARAGRAPH";
})(LabelType || (LabelType = {}));
export var HeadingSize;
(function (HeadingSize) {
    HeadingSize["L"] = "L";
    HeadingSize["M"] = "M";
    HeadingSize["S"] = "S";
})(HeadingSize || (HeadingSize = {}));
export var ParagraphSize;
(function (ParagraphSize) {
    ParagraphSize["SIZE_36"] = "36";
    ParagraphSize["SIZE_28"] = "28";
    ParagraphSize["SIZE_20"] = "20";
    ParagraphSize["SIZE_18"] = "18";
    ParagraphSize["SIZE_16"] = "16";
    ParagraphSize["SIZE_12"] = "12";
})(ParagraphSize || (ParagraphSize = {}));
/**
 * Label component for displaying text with various styling options
 */
export const Label = ({ text, type = LabelType.PARAGRAPH, headingSize = HeadingSize.M, paragraphSize = ParagraphSize.SIZE_16, bold = false, underlined = false, italic = false, align = TextAlign.LEFT, truncate = false, className = '' }) => {
    // Determine the size class based on the type
    let sizeClass = '';
    if (type === LabelType.HEADING) {
        sizeClass = styles[`heading${headingSize}`];
    }
    else if (type === LabelType.PARAGRAPH) {
        sizeClass = styles[`paragraph${paragraphSize}`];
    }
    const typeClass = type ? styles[type.toLowerCase()] : '';
    // If the type is HEADING, always apply a bold class regardless of bold property
    const boldClass = (type === LabelType.HEADING || bold) ? styles.bold : '';
    const underlinedClass = underlined ? styles.underlined : '';
    const italicClass = italic ? styles.italic : '';
    const alignClass = styles[`align${align}`];
    const truncateClass = truncate ? styles.truncate : '';
    const labelClasses = [
        styles.label,
        typeClass,
        sizeClass,
        boldClass,
        underlinedClass,
        italicClass,
        alignClass,
        truncateClass,
        className
    ].filter(Boolean).join(' ');
    return (_jsx("div", { className: labelClasses, children: text }));
};
export default Label;
