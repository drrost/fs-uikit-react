import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Label } from '../../../atoms/Label';
import { TransparentButton } from '../../../atoms/TransparentButton';
import { StatusTag, StatusTagType } from '../../../molecules/StatusTag/StatusTag';
import { cn } from '../../../../utils/cn';
import { getColumnStyle } from '../getColumnStyle';
import styles from './TableRow.module.css';
export function TableRow({ record, rowIndex, columns, defaultAlign, rowActions, dragProps, onClick, }) {
    const [hovered, setHovered] = useState(false);
    return (_jsxs("div", { className: cn(styles.row, dragProps && styles.rowDraggable, hovered && styles.rowHovered), ...dragProps, onMouseEnter: () => setHovered(true), onMouseLeave: () => setHovered(false), children: [columns.map(column => {
                const value = record[column.key];
                const displayValue = column.render
                    ? column.render(value, record, rowIndex) : value;
                return (_jsx("div", { className: styles.cell, style: getColumnStyle(column, defaultAlign), onClick: () => onClick?.(record, rowIndex, {
                        columnKey: column.key,
                        value,
                    }), children: column.type === 'Status' ? (_jsx(StatusTag, { text: String(displayValue.text), type: displayValue.type || StatusTagType.GRAY })) : (_jsx(Label, { text: displayValue, truncate: true })) }, column.key));
            }), hovered && !!rowActions?.length && (_jsx("div", { className: styles.rowActions, children: rowActions.map(({ key, onClick: onActionClick, ...buttonProps }) => (_jsx(TransparentButton, { ...buttonProps, onClick: (event) => {
                        event?.stopPropagation();
                        onActionClick(record, rowIndex);
                    } }, key))) }))] }));
}
