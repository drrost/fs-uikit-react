import {Label} from '../../../atoms/Label';
import {cn} from '../../../../utils/cn';
import {getColumnStyle} from '../getColumnStyle';
import {TableSortIndicator} from '../TableSortIndicator';
import type {SorterResult, TableColumn} from '../types';
import styles from './TableHeader.module.css';

interface TableHeaderProps {
  columns: TableColumn[];
  defaultAlign?: TableColumn['align'];
  sorters: SorterResult[];
  onSort: (columnKey: string) => void;
}

export function TableHeader({
  columns,
  defaultAlign,
  sorters,
  onSort,
}: TableHeaderProps) {
  return (
    <div className={styles.header}>
      <div className={styles.row}>
        {columns.map(column => {
          const sortable = column.sortable;
          const sorter = sorters.find(item => item.columnKey === column.key);

          return (
            <div
              key={column.key}
              className={cn(
                styles.headerCell,
                sortable && styles.headerCellSortable,
              )}
              style={getColumnStyle(column, defaultAlign)}
              role={sortable ? 'button' : undefined}
              tabIndex={sortable ? 0 : undefined}
              onClick={() => sortable && onSort(column.key)}
              onKeyDown={event => {
                if (!sortable) return;
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  onSort(column.key);
                }
              }}
            >
              <span className={styles.headerCellContent}>
                <Label text={column.title} bold />
              </span>
              {sortable && (
                <TableSortIndicator
                  order={sorter?.order}
                  className={styles.sortIcon}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
