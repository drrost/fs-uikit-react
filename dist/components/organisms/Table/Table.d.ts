import type { TableProps } from './types';
export type { SorterResult, TableColumn, RowAction, TableProps } from './types';
/**
 * Table component for displaying tabular data with advanced features
 */
export declare const Table: ({ data, columns, loading, cellConfig, pagination, dragAndDrop, rowActions, initialSorters, paginationConfig, onClick, onSort, onFilter, onPageChange, onRowOrderChange, className, ...props }: TableProps) => import("react/jsx-runtime").JSX.Element;
export default Table;
