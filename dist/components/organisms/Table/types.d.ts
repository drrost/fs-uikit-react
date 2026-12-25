import type { TransparentButtonProps } from '../../atoms/TransparentButton/TransparentButton';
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
export interface RowAction extends Omit<TransparentButtonProps, 'onClick'> {
    /**
     * Unique key for the action
     */
    key: string;
    /**
     * Handler for the action
     */
    onClick: (record: any, index: number) => void;
}
export type RowDropPosition = 'before' | 'inside' | 'after';
export interface RowDrop<Row = any> {
    source: Row;
    target: Row;
    /** Zero-based indices on the current visible page. */
    sourceIndex: number;
    targetIndex: number;
    position: RowDropPosition;
}
export interface TableProps {
    /**
     * Data to be displayed in the table
     */
    data: any[];
    /**
     * Whether the table is loading
     */
    loading?: boolean;
    /**
     * Column configuration
     */
    columns: TableColumn[];
    /**
     * Cell configuration
     */
    cellConfig?: {
        defaultAlign?: 'left' | 'center' | 'right';
    };
    /**
     * Whether to enable pagination
     */
    pagination?: boolean;
    /**
     * Whether to enable drag and drop for rows
     */
    dragAndDrop?: boolean;
    /** Enables three drop zones and takes precedence over onRowOrderChange. */
    onRowDrop?: (drop: RowDrop) => void;
    /** Checked on hover and again on drop. */
    canDropRow?: (drop: RowDrop) => boolean;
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
