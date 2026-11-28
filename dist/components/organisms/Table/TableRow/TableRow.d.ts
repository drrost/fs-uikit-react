import type { TableColumn, TableProps } from '../types';
interface TableRowProps extends Pick<TableProps, 'columns' | 'rowActions' | 'dragAndDrop' | 'onRowOrderChange' | 'onClick'> {
    record: any;
    rowIndex: number;
    defaultAlign?: TableColumn['align'];
}
export declare function TableRow({ record, rowIndex, columns, defaultAlign, rowActions, dragAndDrop, onRowOrderChange, onClick, }: TableRowProps): import("react/jsx-runtime").JSX.Element;
export {};
