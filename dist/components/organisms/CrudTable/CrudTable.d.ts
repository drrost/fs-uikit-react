import { type TableProps } from "../Table";
export interface CrudTableProps<Row> extends Omit<TableProps, "data"> {
    data: Row[];
    getSearchText: (row: Row) => string;
    searchPlaceholder: string;
    createLabel: string;
    emptyText?: string;
    noResultsText?: (query: string) => string;
    noResultsDescription?: string;
    loading?: boolean;
    onCreate: () => void;
}
export declare function CrudTable<Row>({ data, getSearchText, searchPlaceholder, createLabel, emptyText, noResultsText, noResultsDescription, loading, onCreate, ...tableProps }: CrudTableProps<Row>): import("react/jsx-runtime").JSX.Element;
