import React, {useCallback, useEffect, useRef, useState} from 'react';
import styles from './Table.module.css';
import {Label} from "../../atoms/Label";
import {
  TransparentButton,
  type TransparentButtonProps,
} from "../../atoms/TransparentButton/TransparentButton";
import {StatusTag} from "../../molecules/StatusTag";
import {StatusTagType} from "../../molecules/StatusTag/StatusTag";
import {EmptyState} from "../../molecules/EmptyState/EmptyState";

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

export interface RowAction
  extends Omit<TransparentButtonProps, 'onClick'> {
  /**
   * Unique key for the action
   */
  key: string;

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
   * Whether the table is loading
   */
  loading?: boolean;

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
    columnKey: string,
    value: any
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
export const Table = ({
  data,
  columns,
  loading = false,
  sticky = false,
  cellConfig = {
    defaultAlign: 'left'
  },
  enableVirtualization = false,
  enablePagination = false,
  enableDragAndDrop = false,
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
  className = '',
  ...props
}: TableProps) => {
  const tableRef = useRef<HTMLDivElement>(null);

  // State for pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(paginationConfig.pageSize);

  // State for sorting
  const [sorters, setSorters] = useState<SorterResult[]>(initialSorters);

  // State for filtering
  const [filters, setFilters] = useState<Record<string, any>>({});

  // State for virtualization
  const [visibleRange, setVisibleRange] = useState({start: 0, end: 0});

  // State for row hover
  const [hoveredRowIndex, setHoveredRowIndex] = useState<number | null>(null);

  // Calculate visible data based on pagination and virtualization
  const getVisibleData = useCallback(() => {
    let visibleData = [...data];

    // Apply filters if any
    if (Object.keys(filters).length > 0) {
      // Simple filtering implementation
      visibleData = visibleData.filter(item => {
        return Object.entries(filters).every(([key, value]) => {
          if (!value) return true;
          const itemValue = item[key];
          return String(itemValue).toLowerCase().includes(String(value).toLowerCase());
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

    // Apply pagination if enabled
    if (enablePagination) {
      const start = (currentPage - 1) * pageSize;
      const end = start + pageSize;
      visibleData = visibleData.slice(start, end);
    }

    // Apply virtualization if enabled
    if (enableVirtualization) {
      visibleData = visibleData.slice(visibleRange.start, visibleRange.end);
    }

    return visibleData;
  }, [data, filters, sorters, currentPage, pageSize, enablePagination, enableVirtualization, visibleRange]);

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

  // Handle row drag and drop
  const handleDragStart = (e: React.DragEvent, index: number) => {
    if (!enableDragAndDrop) return;
    e.dataTransfer.setData('text/plain', String(index));
  };

  const handleDragOver = (e: React.DragEvent) => {
    if (!enableDragAndDrop) return;
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, newIndex: number) => {
    if (!enableDragAndDrop) return;
    e.preventDefault();
    const oldIndex = Number(e.dataTransfer.getData('text/plain'));
    if (oldIndex === newIndex) return;

    if (onRowOrderChange) {
      onRowOrderChange(oldIndex, newIndex);
    }
  };

  // Handle cell click
  const handleCellClick = (record: any, rowIndex: number, columnKey: string) => {
    if (onClick) {
      onClick(record, rowIndex, {
        columnKey,
        value: record[columnKey]
      });
    }
  };

  // Update visible range for virtualization
  useEffect(() => {
    if (!enableVirtualization || !tableRef.current) return;

    const updateVisibleRange = () => {
      const tableRect = tableRef.current?.getBoundingClientRect();
      if (!tableRect) return;

      const rowHeight = 44; // As per requirements
      const visibleHeight = tableRect.height;
      const visibleRows = Math.ceil(visibleHeight / rowHeight);

      const scrollTop = tableRef.current?.scrollTop || 0;
      const startIndex = Math.floor(scrollTop / rowHeight);
      const endIndex = startIndex + visibleRows + 5; // Add buffer

      setVisibleRange({
        start: Math.max(0, startIndex),
        end: Math.min(data.length, endIndex)
      });
    };

    updateVisibleRange();

    const handleScroll = () => {
      updateVisibleRange();
    };

    tableRef.current.addEventListener('scroll', handleScroll);
    return () => {
      tableRef.current?.removeEventListener('scroll', handleScroll);
    };
  }, [enableVirtualization, data.length]);

  // Render table header
  const renderHeader = () => {
    const headerClasses = [
      styles.header,
      sticky ? styles.sticky : ''
    ].filter(Boolean).join(' ');

    return (
      <div className={headerClasses}>
        <div className={styles.row}>
          {columns.map(column => {
            const sortable = column.sortable;
            const currentSorter = sorters.find(s => s.columnKey === column.key);
            const sortOrder = currentSorter?.order;

            const headerCellClasses = [
              styles.headerCell,
              sortable ? styles.headerCellSortable : ''
            ].filter(Boolean).join(' ');

            const cellStyle: React.CSSProperties = {
              width: column.width,
              flex: column.width === undefined || column.width === 'auto'
                ? '1 1 0' : '0 0 auto',
              minWidth: 0,
              textAlign: column.align || cellConfig.defaultAlign,
              justifyContent: column.align === 'right' ? 'flex-end' : column.align === 'center' ? 'center' : 'flex-start'
            };

            return (
              <div
                key={column.key}
                className={headerCellClasses}
                style={cellStyle}
                role={sortable ? 'button' : undefined}
                tabIndex={sortable ? 0 : undefined}
                onClick={() => sortable && handleSort(column.key)}
                onKeyDown={event => {
                  if (!sortable) return;
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    handleSort(column.key);
                  }
                }}
              >
                <span className={styles.headerCellContent}>
                  <Label text={column.title} bold />
                </span>
                {sortable && (
                  <svg
                    className={styles.sortIcon}
                    width="20"
                    height="36"
                    viewBox="0 0 20 36"
                    aria-hidden="true"
                  >
                    <path
                      className={sortOrder === 'ascend'
                        ? styles.sortActive : undefined}
                      transform="translate(5 10)"
                      d="M0 5L5 0L10 5L0 5Z"
                    />
                    <path
                      className={sortOrder === 'descend'
                        ? styles.sortActive : undefined}
                      transform="translate(5 22)"
                      d="M0 0L5 5L10 0L0 0Z"
                    />
                  </svg>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // Render row actions
  const renderRowActions = (record: any, rowIndex: number) => {
    if (!rowActions?.length || hoveredRowIndex !== rowIndex) return null;

    return (
      <div className={styles.rowActions}>
        {rowActions.map(({key, onClick, ...buttonProps}) => (
          <TransparentButton
            key={key}
            {...buttonProps}
            onClick={(event?: React.MouseEvent) => {
              event?.stopPropagation();
              onClick(record, rowIndex);
            }}
          />
        ))}
      </div>
    );
  };

  // Render table body
  const renderBody = () => {
    const visibleData = getVisibleData();

    if (visibleData.length === 0) {
      return <EmptyState />;
    }

    return (
      <div className={styles.body}>
        {visibleData.map((record, rowIndex) => {
          const rowClasses = [
            styles.row,
            enableDragAndDrop ? styles.rowDraggable : '',
            hoveredRowIndex === rowIndex ? styles.rowHovered : ''
          ].filter(Boolean).join(' ');

          return (
            <div
              key={rowIndex}
              className={rowClasses}
              draggable={enableDragAndDrop}
              onDragStart={e => { handleDragStart(e, rowIndex); }}
              onDragOver={handleDragOver}
              onDrop={e => { handleDrop(e, rowIndex); }}
              onMouseEnter={() => { setHoveredRowIndex(rowIndex); }}
              onMouseLeave={() => { setHoveredRowIndex(null); }}
            >
              {columns.map(column => {
                const cellClasses = [
                  styles.cell
                ].filter(Boolean).join(' ');

                const cellStyle: React.CSSProperties = {
                  width: column.width,
                  flex: column.width === undefined || column.width === 'auto'
                    ? '1 1 0' : '0 0 auto',
                  minWidth: 0,
                  textAlign: column.align || cellConfig.defaultAlign,
                  justifyContent: column.align === 'right' ? 'flex-end' : column.align === 'center' ? 'center' : 'flex-start'
                };

                // Get the cell value
                const value = record[column.key];

                // Use custom render function if provided
                const renderFunction = (column as any).render;
                const displayValue = renderFunction ? renderFunction(value, record, rowIndex) : value;

                return (
                  <div
                    key={column.key}
                    className={cellClasses}
                    style={cellStyle}
                    onClick={() => { handleCellClick(record, rowIndex, column.key); }}
                  >
                    {column.type === 'Status' ? (
                      (() => {
                        return <StatusTag
                          text={String(displayValue.text)}
                          type={displayValue.type || StatusTagType.GRAY}
                        />
                      })()
                    ) : (
                      <Label text={displayValue} truncate={true}/>
                    )}
                  </div>
                );
              })}
              {renderRowActions(record, rowIndex)}
            </div>
          );
        })}
      </div>
    );
  };

  // Render pagination
  const renderPagination = () => {
    if (!enablePagination) return null;

    const totalPages = Math.ceil(data.length / pageSize);

    return (
      <div className={styles.pagination}>
        <button
          className={styles.paginationButton}
          disabled={currentPage === 1}
          onClick={() => { handlePageChange(currentPage - 1); }}
        >
          <Label text="Previous"/>
        </button>

        <span className={styles.paginationInfo}>
          <Label text={`Page ${currentPage} of ${totalPages}`}/>
        </span>

        <button
          className={styles.paginationButton}
          disabled={currentPage === totalPages}
          onClick={() => { handlePageChange(currentPage + 1); }}
        >
          <Label text="Next"/>
        </button>

        {paginationConfig.showSizeChanger && (
          <select
            className={styles.paginationSizeChanger}
            value={pageSize}
            onChange={e => { handlePageChange(1, Number(e.target.value)); }}
          >
            {paginationConfig.pageSizeOptions?.map(size => (
              <option key={size} value={size}>
                {size} / page
              </option>
            ))}
          </select>
        )}
      </div>
    );
  };

  const tableClasses = [
    styles.table,
    className
  ].filter(Boolean).join(' ');

  if (loading) {
    return (
      <div
        className={[styles.loading, className].filter(Boolean).join(' ')}
        role="status"
        aria-busy="true"
      >
        <svg
          className={styles.spinner}
          viewBox="0 0 84 84"
          aria-hidden="true"
        >
          <path
            d="M42 2a40 40 0 0 1 40 40"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={tableRef}
      className={tableClasses}
      {...props}
    >
      {renderHeader()}
      {renderBody()}
      {renderPagination()}
    </div>
  );
};

export default Table;
