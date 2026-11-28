import { type ComponentType } from "react";
import { type TableProps } from "../Table";
import { type DeleteDialogProps } from './DeleteDialog';
import type { CreateDialogComponentProps } from './CreateDialog';
export type RowActionType = 'edit' | 'delete' | 'check';
export interface CrudRowAction<Row> {
    type: RowActionType;
    onClick: (record: Row, index: number) => void;
}
export interface CrudTableProps<Row> extends Omit<TableProps, "data" | "rowActions"> {
    data: Row[];
    rowActions?: CrudRowAction<Row>[];
    createDialog?: ComponentType<CreateDialogComponentProps>;
    deleteDialog?: ComponentType<DeleteDialogProps>;
    deleteTitle?: string | ((record: Row) => string);
    deleteMessage?: string | ((record: Row) => string);
    getSearchText: (row: Row) => string;
    searchPlaceholder: string;
    createLabel: string;
    emptyText?: string;
    noResultsText?: (query: string) => string;
    noResultsDescription?: string;
    onCreate?: () => void;
}
export declare function CrudTable<Row>({ data, getSearchText, searchPlaceholder, createLabel, emptyText, noResultsText, noResultsDescription, loading, onCreate, createDialog: CreateDialogComponent, rowActions, deleteDialog: DeleteDialogComponent, deleteTitle, deleteMessage, ...tableProps }: CrudTableProps<Row>): import("react/jsx-runtime").JSX.Element;
