import { useState } from "react";
import { Button } from "../../atoms/Button";
import {
  TransparentButtonVariant,
} from "../../atoms/TransparentButton/TransparentButton";
import CanIcon from "../../../assets/icons/CanIcon";
import EditIcon from "../../../assets/icons/EditIcon";
import ChevronIcon from "../../../assets/icons/ChevronIcon";
import { EmptyState } from "../../molecules/EmptyState/EmptyState";
import { NoResultsFound } from "../../molecules/NoResultsFound";
import { Search } from "../../molecules/Search";
import { Table, type TableProps } from "../Table";
import styles from "./CrudTable.module.css";

export type RowActionType = 'edit' | 'delete' | 'check';

export interface CrudRowAction<Row> {
  type: RowActionType;
  onClick: (record: Row, index: number) => void;
}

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
  getSearchText: (row: Row) => string;
  searchPlaceholder: string;
  createLabel: string;
  emptyText?: string;
  noResultsText?: (query: string) => string;
  noResultsDescription?: string;
  onCreate: () => void;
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
  rowActions,
  ...tableProps
}: CrudTableProps<Row>) {
  const [query, setQuery] = useState("");
  const search = query.trim().toLocaleLowerCase();
  const filtered = data.filter(row =>
    getSearchText(row).toLocaleLowerCase().includes(search));
  const tableRowActions = rowActions?.map(({type, onClick}) => ({
    key: type,
    ...rowActionButtons[type],
    onClick,
  }));

  return (
    <>
      <div className={styles.toolbar}>
        <Search
          className={styles.search}
          value={query}
          onChange={setQuery}
          placeholder={searchPlaceholder}
        />
        <Button title={createLabel} onClick={onCreate} />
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
    </>
  );
}
