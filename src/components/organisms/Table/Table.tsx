import {useEffect, useMemo, useState} from 'react';
import {EmptyState} from '../../molecules/EmptyState/EmptyState';
import SpinnerIcon from '../../../assets/icons/SpinnerIcon';
import {cn} from '../../../utils/cn';
import {TableHeader} from './TableHeader';
import {createRowDrag} from './rowDrag';
import {TableRow} from './TableRow';
import {TablePagination} from './TablePagination';
import type {SorterResult, TableProps} from './types';
import styles from './Table.module.css';

export type {
  SorterResult, TableColumn, RowAction, TableProps, RowDrop, RowDropPosition,
} from './types';

/**
 * Table component for displaying tabular data with advanced features
 */
export const Table = ({
  data,
  columns,
  loading = false,
  cellConfig = {
    defaultAlign: 'left'
  },
  pagination = false,
  dragAndDrop = false,
  rowActions,
  initialSorters = [],
  paginationConfig = {
    pageSize: 10,
    pageSizeOptions: [10, 20, 50, 100],
    showSizeChanger: false
  },
  onClick,
  onSort,
  onFilter,
  onPageChange,
  onRowOrderChange,
  onRowDrop,
  canDropRow,
  className = '',
  ...props
}: TableProps) => {
  // State for pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(paginationConfig.pageSize);

  // State for sorting
  const [sorters, setSorters] = useState<SorterResult[]>(initialSorters);

  // State for filtering
  const [filters, setFilters] = useState<Record<string, any>>({});

  // Filter and sort before calculating pagination
  const processedData = useMemo(() => {
    let visibleData = [...data];

    // Apply filters if any
    if (Object.keys(filters).length > 0) {
      // Simple filtering implementation
      visibleData = visibleData.filter(item => {
        return Object.entries(filters).every(([key, value]) => {
          if (!value) return true;
          const itemValue = item[key];
          return String(itemValue).toLowerCase()
            .includes(String(value).toLowerCase());
        });
      });
    }

    // Apply sorting if any
    if (sorters.length > 0) {
      // Simple sorting implementation
      visibleData.sort((a, b) => {
        for (const sorter of sorters) {
          const {columnKey, order} = sorter;
          const aValue = a[columnKey];
          const bValue = b[columnKey];

          if (aValue === bValue) continue;

          const comparison = aValue > bValue ? 1 : -1;
          return order === 'ascend' ? comparison : -comparison;
        }
        return 0;
      });
    }

    return visibleData;
  }, [data, filters, sorters]);

  const totalPages = Math.max(1, Math.ceil(processedData.length / pageSize));
  const page = Math.min(currentPage, totalPages);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  // Apply pagination to the processed data
  const getVisibleData = () => {
    let visibleData = processedData;

    // Apply pagination if enabled
    if (pagination) {
      const start = (page - 1) * pageSize;
      const end = start + pageSize;
      visibleData = visibleData.slice(start, end);
    }

    return visibleData;
  };

  // Handle sorting
  const handleSort = (columnKey: string) => {
    const column = columns.find(col => col.key === columnKey);
    if (!column?.sortable) return;

    const currentSorter = sorters.find(s => s.columnKey === columnKey);
    let newSorters: SorterResult[];

    if (!currentSorter) {
      // Add new sorter
      newSorters = [...sorters, {columnKey, order: 'ascend'}];
    } else if (currentSorter.order === 'ascend') {
      // Change to descend
      newSorters = sorters.map(s =>
        s.columnKey === columnKey ? {...s, order: 'descend'} : s
      );
    } else {
      // Remove sorter
      newSorters = sorters.filter(s => s.columnKey !== columnKey);
    }

    setSorters(newSorters);
    if (onSort) {
      onSort(newSorters.length === 1 ? [newSorters[0]] : newSorters);
    }
  };

  // Handle pagination
  const handlePageChange = (page: number, size: number = pageSize) => {
    setCurrentPage(page);
    if (size !== pageSize) {
      setPageSize(size);
    }
    if (onPageChange) {
      onPageChange(page, size);
    }
  };

  // Handle filtering
  const handleFilter = (columnKey: string, value: any) => {
    const newFilters = {...filters, [columnKey]: value};
    setFilters(newFilters);
    if (onFilter) {
      onFilter(newFilters);
    }
  };

  const visibleData = getVisibleData();
  const drag = useMemo(
    () => dragAndDrop && !loading ? createRowDrag() : undefined,
    [dragAndDrop, loading, processedData, page, pageSize, pagination],
  );

  useEffect(() => drag?.finish, [drag]);

  const tableClasses = cn(
    styles.table,
    className,
  );

  if (loading) {
    return (
      <div
        className={cn(styles.loading, className)}
        role="status"
        aria-busy="true"
      >
        <SpinnerIcon className={styles.spinner} />
      </div>
    );
  }

  return (
    <div
      className={tableClasses}
      {...props}
    >
      <div className={styles.content}>
        <TableHeader
          columns={columns}
          defaultAlign={cellConfig.defaultAlign}
          sorters={sorters}
          onSort={handleSort}
        />
        {visibleData.length === 0 ? (
          <EmptyState />
        ) : (
          <div className={styles.body}>
            {visibleData.map((record, rowIndex) => (
              <TableRow
                key={rowIndex}
                record={record}
                rowIndex={rowIndex}
                columns={columns}
                defaultAlign={cellConfig.defaultAlign}
                rowActions={rowActions}
                dragProps={drag?.rowDrag(record, rowIndex, {
                  onRowOrderChange, onRowDrop, canDropRow,
                })}
                onClick={onClick}
              />
            ))}
          </div>
        )}
      </div>
      {pagination && (
        <TablePagination
          page={page}
          pageSize={pageSize}
          totalPages={totalPages}
          pageSizeOptions={paginationConfig.pageSizeOptions}
          showSizeChanger={paginationConfig.showSizeChanger}
          empty={processedData.length === 0}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
};

export default Table;
