interface TablePaginationProps {
    page: number;
    pageSize: number;
    totalPages: number;
    pageSizeOptions?: number[];
    showSizeChanger?: boolean;
    empty: boolean;
    onPageChange: (page: number, pageSize?: number) => void;
}
export declare function TablePagination({ page, pageSize, totalPages, pageSizeOptions, showSizeChanger, empty, onPageChange, }: TablePaginationProps): import("react/jsx-runtime").JSX.Element;
export {};
