import type { SorterResult, TableColumn } from '../types';
interface TableHeaderProps {
    columns: TableColumn[];
    defaultAlign?: TableColumn['align'];
    sorters: SorterResult[];
    onSort: (columnKey: string) => void;
}
export declare function TableHeader({ columns, defaultAlign, sorters, onSort, }: TableHeaderProps): import("react/jsx-runtime").JSX.Element;
export {};
