import React from 'react';
import type { TableColumn, TableProps } from '../types';
interface TableRowProps extends Pick<TableProps, 'columns' | 'rowActions' | 'onClick'> {
    dragProps?: React.HTMLAttributes<HTMLDivElement>;
    record: any;
    rowIndex: number;
    defaultAlign?: TableColumn['align'];
}
export declare function TableRow({ record, rowIndex, columns, defaultAlign, rowActions, dragProps, onClick, }: TableRowProps): import("react/jsx-runtime").JSX.Element;
export {};
