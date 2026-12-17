import { useState, type ComponentType } from "react";
import { Button } from "../../atoms/Button";
import {
  TransparentButtonVariant,
  type TransparentButtonProps,
} from "../../atoms/TransparentButton/TransparentButton";
import CanIcon from "../../../assets/icons/CanIcon";
import EditIcon from "../../../assets/icons/EditIcon";
import ChevronIcon from "../../../assets/icons/ChevronIcon";
import { EmptyState } from "../../molecules/EmptyState/EmptyState";
import { NoResultsFound } from "../../molecules/NoResultsFound";
import { Search } from "../../molecules/Search";
import { Table, type TableProps } from "../Table";
import {DeleteDialog, type DeleteDialogProps} from './DeleteDialog';
import type {CreateDialogComponentProps} from './CreateDialog';
import styles from "./CrudTable.module.css";

export type RowActionType = 'edit' | 'delete' | 'check';

export interface PredefinedCrudRowAction<Row> {
  type: RowActionType;
  onClick: (record: Row, index: number) => void;
}

export interface CustomCrudRowAction<Row>
  extends Omit<TransparentButtonProps, 'onClick'> {
  type?: never;
  key: string;
  onClick: (record: Row, index: number) => void;
}

export type CrudRowAction<Row> =
  | PredefinedCrudRowAction<Row>
  | CustomCrudRowAction<Row>;

const rowActionButtons = {
  edit: {
    variant: TransparentButtonVariant.PRIMARY,
    icon: <EditIcon width="16" height="16" />,
  },
  delete: {
    variant: TransparentButtonVariant.DESTRUCTIVE,
    icon: <CanIcon width="16" height="16" />,
  },
  check: {
    icon: <ChevronIcon width="16" height="16" />,
  },
};

export interface CrudTableProps<Row>
  extends Omit<TableProps, "data" | "rowActions"> {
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

export function CrudTable<Row>({
  data,
  getSearchText,
  searchPlaceholder,
  createLabel,
  emptyText,
  noResultsText = value => `Немає результатів за запитом “${value}”`,
  noResultsDescription = "Спробуйте змінити пошуковий термін.",
  loading = false,
  onCreate,
  createDialog: CreateDialogComponent,
  rowActions,
  deleteDialog: DeleteDialogComponent = DeleteDialog,
  deleteTitle = 'Видалити запис?',
  deleteMessage = 'Ви впевнені, що хочете видалити цей запис?',
  ...tableProps
}: CrudTableProps<Row>) {
  const [query, setQuery] = useState("");
  const [createOpen, setCreateOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<{
    record: Row;
    index: number;
    onConfirm: CrudRowAction<Row>['onClick'];
  } | null>(null);
  const search = query.trim().toLocaleLowerCase();
  const filtered = data.filter(row =>
    getSearchText(row).toLocaleLowerCase().includes(search));
  const tableRowActions = rowActions?.map(action => {
    if ('key' in action) return action;
    const {type, onClick} = action;
    return {
      key: type,
      ...rowActionButtons[type],
      onClick: type === 'delete'
        ? (record: Row, index: number) => {
          setDeleteTarget({record, index, onConfirm: onClick});
        }
        : onClick,
    };
  });

  return (
    <>
      <div className={styles.toolbar}>
        <Search
          className={styles.search}
          value={query}
          onChange={setQuery}
          placeholder={searchPlaceholder}
        />
        <Button
          title={createLabel}
          onClick={() => {
            if (CreateDialogComponent) {
              setCreateOpen(true);
            } else {
              onCreate?.();
            }
          }}
        />
      </div>
      {loading ? (
        <Table
          {...tableProps}
          data={filtered}
          rowActions={tableRowActions}
          loading
        />
      ) : data.length === 0 ? (
        <EmptyState text={emptyText} />
      ) : filtered.length === 0 ? (
        <NoResultsFound
          text={noResultsText(query)}
          description={noResultsDescription}
        />
      ) : (
        <Table
          {...tableProps}
          data={filtered}
          rowActions={tableRowActions}
        />
      )}
      {createOpen && CreateDialogComponent && (
        <CreateDialogComponent onClose={() => setCreateOpen(false)} />
      )}
      {deleteTarget && (
        <DeleteDialogComponent
          title={typeof deleteTitle === 'function'
            ? deleteTitle(deleteTarget.record) : deleteTitle}
          message={typeof deleteMessage === 'function'
            ? deleteMessage(deleteTarget.record) : deleteMessage}
          onConfirm={() => {
            deleteTarget.onConfirm(deleteTarget.record, deleteTarget.index);
            setDeleteTarget(null);
          }}
          onClose={() => setDeleteTarget(null)}
        />
      )}
    </>
  );
}
