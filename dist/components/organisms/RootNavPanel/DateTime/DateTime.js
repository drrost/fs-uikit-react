import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import './DateTime.module.css';
import { Label } from "../../../atoms/Label";
import { HeadingSize, LabelType } from "../../../atoms/Label/Label";
/**
 * DateTime component that displays current time and date
 * and updates automatically every second
 */
export const DateTime = ({ className = '', blink = false }) => {
    const [dateTime, setDateTime] = useState(new Date());
    useEffect(() => {
        // Update time every second
        const timer = setInterval(() => {
            setDateTime(new Date());
        }, 1000);
        // Clean up the interval on component unmount
        return () => { clearInterval(timer); };
    }, []);
    // Format: 'mm:HH dd.MM.YYYY'
    const hours = String(dateTime.getHours()).padStart(2, '0');
    const minutes = String(dateTime.getMinutes()).padStart(2, '0');
    const day = String(dateTime.getDate()).padStart(2, '0');
    const month = String(dateTime.getMonth() + 1).padStart(2, '0');
    const year = dateTime.getFullYear();
    const dateString = `${day}.${month}.${year}`;
    return (_jsx("div", { className: `fs-date-time ${className}`, children: _jsxs("div", { className: "fs-date-time__content", children: [_jsx(Label, { text: hours, type: LabelType.HEADING, headingSize: HeadingSize.S, className: "fs-date-time__hours" }), _jsx(Label, { text: ':', type: LabelType.HEADING, headingSize: HeadingSize.S, className: `fs-date-time__colon${blink ? ' fs-date-time__colon--blink' : ''}` }), _jsx(Label, { text: minutes, type: LabelType.HEADING, headingSize: HeadingSize.S, className: "fs-date-time__minutes" }), _jsx(Label, { text: dateString, type: LabelType.HEADING, headingSize: HeadingSize.S, className: "fs-date-time__date" })] }) }));
};
export default DateTime;
