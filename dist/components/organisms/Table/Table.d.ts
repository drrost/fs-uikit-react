import './Table.module.css';
export interface SorterResult {
    columnKey: string;
    order: 'ascend' | 'descend';
}
export interface TableColumn {
    /**
     * Unique key for the column
     */
    key: string;
    /**
     * Display title for the column
     */
    title: string;
    /**
     * Width of the column (px, %, rem, or "auto")
     */
    width?: string | number;
    /**
     * Horizontal alignment of the column content
     */
    align?: 'left' | 'center' | 'right';
    /**
     * Whether the column is sortable
     */
    sortable?: boolean;
    /**
     * Whether the column is filterable
     */
    filterable?: boolean;
    /**
     * Type of the column
     */
    type?: 'Status';
    /**
     * Custom render function for the cell
     */
    render?: (text: any, record: any, index: number) => any;
}
export type RowActionType = 'edit' | 'delete' | 'check';
export interface RowAction {
    /**
     * Type of the action
     */
    type: RowActionType;
    /**
     * Handler for the action
     */
    onClick: (record: any, index: number) => void;
}
export interface TableProps {
    /**
     * Data to be displayed in the table
     */
    data: any[];
    /**
     * Column configuration
     */
    columns: TableColumn[];
    /**
     * Whether the header should be sticky
     */
    sticky?: boolean;
    /**
     * Cell configuration
     */
    cellConfig?: {
        defaultAlign?: 'left' | 'center' | 'right';
    };
    /**
     * Whether to enable virtualization for large datasets
     */
    enableVirtualization?: boolean;
    /**
     * Whether to enable pagination
     */
    enablePagination?: boolean;
    /**
     * Whether to enable drag and drop for rows
     */
    enableDragAndDrop?: boolean;
    /**
     * Row actions configuration
     */
    rowActions?: RowAction[];
    /**
     * Initial sorters configuration
     */
    initialSorters?: SorterResult[];
    /**
     * Pagination configuration
     */
    paginationConfig?: {
        pageSize: number;
        pageSizeOptions?: number[];
        showSizeChanger?: boolean;
    };
    /**
     * Click handler for table cells
     */
    onClick?: (record: any, index: number, cellInfo?: {
        columnKey: string;
        value: any;
    }) => void;
    /**
     * Sort handler
     */
    onSort?: (sorter: SorterResult[]) => void;
    /**
     * Filter handler
     */
    onFilter?: (filters: Record<string, any>) => void;
    /**
     * Page change handler
     */
    onPageChange?: (page: number, pageSize: number) => void;
    /**
     * Row order change handler
     */
    onRowOrderChange?: (oldIndex: number, newIndex: number) => void;
    /**
     * Additional class name
     */
    className?: string;
}
/**
 * Table component for displaying tabular data with advanced features
 */
export declare const Table: ({ data, columns, sticky, cellConfig, enableVirtualization, enablePagination, enableDragAndDrop, rowActions, initialSorters, paginationConfig, onClick, onSort, onFilter, onPageChange, onRowOrderChange, className, ...props }: TableProps) => import("react/jsx-runtime").JSX.Element;
export default Table;
